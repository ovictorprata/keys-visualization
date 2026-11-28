//! Windows: hooks de baixo nível (WH_KEYBOARD_LL e WH_MOUSE_LL).
//!
//! O hook só repassa os dados crus; a conversão roda em outra thread para o
//! callback voltar rápido (o Windows desliga hooks lentos).
//! Não usamos ToUnicodeEx, que quebra acentos (teclas mortas) do ABNT2.

use super::Raw;
use std::sync::{
    mpsc::{self, Sender},
    OnceLock,
};
use windows_sys::Win32::Foundation::{HWND, LPARAM, LRESULT, POINT, RECT, WPARAM};
use windows_sys::Win32::Graphics::Gdi::ScreenToClient;
use windows_sys::Win32::UI::HiDpi::{
    SetThreadDpiAwarenessContext, DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2,
};
use windows_sys::Win32::System::LibraryLoader::GetModuleHandleW;
use windows_sys::Win32::UI::Input::KeyboardAndMouse::{
    GetKeyboardLayout, MapVirtualKeyExW, MAPVK_VK_TO_CHAR,
};
use windows_sys::Win32::UI::WindowsAndMessaging::{
    CallNextHookEx, DispatchMessageW, GetClientRect, GetForegroundWindow, GetMessageW, GetPhysicalCursorPos,
    GetWindowThreadProcessId,
    SetWindowsHookExW, TranslateMessage, UnhookWindowsHookEx, HC_ACTION, KBDLLHOOKSTRUCT,
    LLKHF_EXTENDED, MSG, MSLLHOOKSTRUCT, WH_KEYBOARD_LL, WH_MOUSE_LL, WM_KEYDOWN, WM_KEYUP,
    WM_LBUTTONDOWN, WM_LBUTTONUP, WM_MBUTTONDOWN, WM_MBUTTONUP, WM_MOUSEHWHEEL, WM_MOUSEWHEEL,
    WM_RBUTTONDOWN, WM_RBUTTONUP, WM_SYSKEYDOWN, WM_SYSKEYUP, WM_XBUTTONDOWN, WM_XBUTTONUP,
};

enum Hooked {
    Key { down: bool, vk: u32, scan: u32, extended: bool },
    Mouse { down: bool, button: &'static str, x: i32, y: i32 },
    Wheel { dx: i32, dy: i32 },
}

static HOOK_TX: OnceLock<Sender<Hooked>> = OnceLock::new();

/// Todas as coordenadas desta captura em pixels físicos, como a janela da sobreposição
fn physical_pixels() {
    unsafe {
        SetThreadDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);
    }
}

/// `overlay`: HWND da sobreposição, para converter o clique em coordenadas dela
pub fn spawn(out: Sender<Raw>, overlay: Option<isize>) {
    let (tx, rx) = mpsc::channel::<Hooked>();
    if HOOK_TX.set(tx).is_err() {
        return;
    }

    std::thread::spawn(move || {
        physical_pixels();
        for event in rx {
            if let Some(raw) = convert(event, overlay) {
                if out.send(raw).is_err() {
                    break;
                }
            }
        }
    });

    std::thread::spawn(|| unsafe {
        physical_pixels();
        let module = GetModuleHandleW(std::ptr::null());
        let keyboard = SetWindowsHookExW(WH_KEYBOARD_LL, Some(keyboard_proc), module, 0);
        let mouse = SetWindowsHookExW(WH_MOUSE_LL, Some(mouse_proc), module, 0);

        // Os hooks LL só funcionam enquanto esta thread processa mensagens
        let mut msg: MSG = std::mem::zeroed();
        while GetMessageW(&mut msg, std::ptr::null_mut(), 0, 0) > 0 {
            TranslateMessage(&msg);
            DispatchMessageW(&msg);
        }
        UnhookWindowsHookEx(keyboard);
        UnhookWindowsHookEx(mouse);
    });
}

fn send(event: Hooked) {
    if let Some(tx) = HOOK_TX.get() {
        let _ = tx.send(event);
    }
}

unsafe extern "system" fn keyboard_proc(code: i32, wparam: WPARAM, lparam: LPARAM) -> LRESULT {
    if code == HC_ACTION as i32 {
        let info = &*(lparam as *const KBDLLHOOKSTRUCT);
        let message = wparam as u32;
        let down = message == WM_KEYDOWN || message == WM_SYSKEYDOWN;
        let up = message == WM_KEYUP || message == WM_SYSKEYUP;
        if down || up {
            send(Hooked::Key {
                down,
                vk: info.vkCode,
                scan: info.scanCode,
                extended: info.flags & LLKHF_EXTENDED != 0,
            });
        }
    }
    CallNextHookEx(std::ptr::null_mut(), code, wparam, lparam)
}

unsafe extern "system" fn mouse_proc(code: i32, wparam: WPARAM, lparam: LPARAM) -> LRESULT {
    if code == HC_ACTION as i32 {
        let info = &*(lparam as *const MSLLHOOKSTRUCT);
        // Posição em pixels físicos, independente da escala de tela (125%, 150%...)
        let mut point = POINT { x: info.pt.x, y: info.pt.y };
        GetPhysicalCursorPos(&mut point);
        let (x, y) = (point.x, point.y);
        let high = ((info.mouseData >> 16) & 0xFFFF) as u16;
        let mouse = |down, button| Some(Hooked::Mouse { down, button, x, y });

        let event = match wparam as u32 {
            WM_LBUTTONDOWN => mouse(true, "left"),
            WM_LBUTTONUP => mouse(false, "left"),
            WM_RBUTTONDOWN => mouse(true, "right"),
            WM_RBUTTONUP => mouse(false, "right"),
            WM_MBUTTONDOWN => mouse(true, "middle"),
            WM_MBUTTONUP => mouse(false, "middle"),
            m @ (WM_XBUTTONDOWN | WM_XBUTTONUP) => {
                mouse(m == WM_XBUTTONDOWN, if high == 1 { "back" } else { "forward" })
            }
            WM_MOUSEWHEEL => Some(Hooked::Wheel { dx: 0, dy: high as i16 as i32 }),
            WM_MOUSEHWHEEL => Some(Hooked::Wheel { dx: high as i16 as i32, dy: 0 }),
            _ => None,
        };
        if let Some(event) = event {
            send(event);
        }
    }
    CallNextHookEx(std::ptr::null_mut(), code, wparam, lparam)
}

fn convert(event: Hooked, overlay: Option<isize>) -> Option<Raw> {
    match event {
        Hooked::Key { down, vk, scan, extended } => {
            // No ABNT2, o AltGr manda um Ctrl esquerdo "fantasma" (scan 0x21D) antes do Alt direito
            if vk == 0xA2 && scan == 0x21D {
                return None;
            }
            let (id, label) = key_id(vk, extended);
            Some(Raw::Key { down, id, label })
        }
        Hooked::Mouse { down, button, x, y } => {
            let local = overlay.and_then(|hwnd| client_point(hwnd, x, y));
            Some(Raw::Mouse {
                down,
                button,
                x: local.map(|p| p.0),
                y: local.map(|p| p.1),
            })
        }
        Hooked::Wheel { dx, dy } => Some(Raw::Wheel {
            dx: dx as f64,
            dy: dy as f64,
        }),
    }
}

/// Ponto da tela convertido pelo próprio Windows para dentro da sobreposição (px físicos).
/// None se o clique foi fora dela (outro monitor).
fn client_point(hwnd: isize, x: i32, y: i32) -> Option<(f64, f64)> {
    unsafe {
        let hwnd = hwnd as HWND;
        let mut point = POINT { x, y };
        if ScreenToClient(hwnd, &mut point) == 0 {
            return None;
        }
        let mut rect: RECT = std::mem::zeroed();
        if GetClientRect(hwnd, &mut rect) == 0 {
            return None;
        }
        if point.x < 0 || point.y < 0 || point.x >= rect.right || point.y >= rect.bottom {
            return None;
        }
        Some((point.x as f64, point.y as f64))
    }
}

/// Converte o virtual-key code do Windows no id usado pelo frontend (padrão KeyboardEvent.code).
fn key_id(vk: u32, extended: bool) -> (String, Option<String>) {
    let named = match vk {
        0x08 => "Backspace",
        0x09 => "Tab",
        0x0D if extended => "NumpadEnter",
        0x0D => "Enter",
        0x10 | 0xA0 => "ShiftLeft",
        0xA1 => "ShiftRight",
        0x11 | 0xA2 => "ControlLeft",
        0xA3 => "ControlRight",
        0x12 | 0xA4 => "AltLeft",
        0xA5 => "AltRight",
        0x13 => "Pause",
        0x14 => "CapsLock",
        0x1B => "Escape",
        0x20 => "Space",
        0x21 => "PageUp",
        0x22 => "PageDown",
        0x23 => "End",
        0x24 => "Home",
        0x25 => "ArrowLeft",
        0x26 => "ArrowUp",
        0x27 => "ArrowRight",
        0x28 => "ArrowDown",
        0x2C => "PrintScreen",
        0x2D => "Insert",
        0x2E => "Delete",
        0x5B => "MetaLeft",
        0x5C => "MetaRight",
        0x5D => "ContextMenu",
        0x6A => "NumpadMultiply",
        0x6B => "NumpadAdd",
        0x6D => "NumpadSubtract",
        0x6E => "NumpadDecimal",
        0x6F => "NumpadDivide",
        0x90 => "NumLock",
        0x91 => "ScrollLock",
        0xAD => "AudioVolumeMute",
        0xAE => "AudioVolumeDown",
        0xAF => "AudioVolumeUp",
        0xB0 => "MediaTrackNext",
        0xB1 => "MediaTrackPrevious",
        0xB2 => "MediaStop",
        0xB3 => "MediaPlayPause",
        _ => "",
    };
    if !named.is_empty() {
        return (named.to_owned(), None);
    }
    match vk {
        0x30..=0x39 => (format!("Digit{}", vk - 0x30), None),
        0x41..=0x5A => (format!("Key{}", char::from_u32(vk).unwrap_or('?')), None),
        0x60..=0x69 => (format!("Numpad{}", vk - 0x60), None),
        0x70..=0x87 => (format!("F{}", vk - 0x6F), None),
        // Pontuação e teclas que mudam conforme o layout (Ç, ´, ~ ...)
        _ => (format!("Vk{vk:02X}"), layout_char(vk)),
    }
}

/// Caractere que a tecla produz no layout da janela em foco (sem alterar o estado de acentos).
fn layout_char(vk: u32) -> Option<String> {
    unsafe {
        let thread = GetWindowThreadProcessId(GetForegroundWindow(), std::ptr::null_mut());
        let layout = GetKeyboardLayout(thread);
        // O bit mais alto marca tecla morta (acentos); só queremos o caractere
        let code = MapVirtualKeyExW(vk, MAPVK_VK_TO_CHAR, layout) & 0x7FFF_FFFF;
        char::from_u32(code)
            .filter(|c| *c != '\0' && !c.is_control())
            .map(|c| c.to_uppercase().collect())
    }
}
