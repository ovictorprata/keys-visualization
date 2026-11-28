//! macOS/Linux: captura via rdev (no macOS exige permissão de Acessibilidade).

use super::Raw;
use rdev::{listen, Button, EventType, Key};
use std::sync::mpsc::Sender;

pub fn spawn(out: Sender<Raw>) {
    std::thread::spawn(move || {
        let mut cursor = (0.0, 0.0);
        let result = listen(move |event| {
            let raw = match event.event_type {
                EventType::KeyPress(key) => Some(key_event(key, event.name.clone(), true)),
                EventType::KeyRelease(key) => Some(key_event(key, None, false)),
                EventType::ButtonPress(b) => button(b).map(|button| Raw::Mouse {
                    down: true,
                    button,
                    x: Some(cursor.0),
                    y: Some(cursor.1),
                }),
                EventType::ButtonRelease(b) => button(b).map(|button| Raw::Mouse {
                    down: false,
                    button,
                    x: Some(cursor.0),
                    y: Some(cursor.1),
                }),
                EventType::MouseMove { x, y } => {
                    cursor = (x, y);
                    None
                }
                EventType::Wheel { delta_x, delta_y } => Some(Raw::Wheel {
                    dx: delta_x as f64,
                    dy: delta_y as f64,
                }),
            };
            if let Some(raw) = raw {
                let _ = out.send(raw);
            }
        });
        if let Err(error) = result {
            eprintln!("não foi possível capturar o teclado: {error:?}");
        }
    });
}

fn button(b: Button) -> Option<&'static str> {
    match b {
        Button::Left => Some("left"),
        Button::Right => Some("right"),
        Button::Middle => Some("middle"),
        Button::Unknown(8) => Some("back"),
        Button::Unknown(9) => Some("forward"),
        Button::Unknown(_) => None,
    }
}

fn key_event(key: Key, name: Option<String>, down: bool) -> Raw {
    let debug = format!("{key:?}");
    let id = match key {
        Key::Alt => "AltLeft".into(),
        Key::AltGr => "AltRight".into(),
        Key::Return => "Enter".into(),
        Key::KpReturn => "NumpadEnter".into(),
        Key::UpArrow => "ArrowUp".into(),
        Key::DownArrow => "ArrowDown".into(),
        Key::LeftArrow => "ArrowLeft".into(),
        Key::RightArrow => "ArrowRight".into(),
        Key::KpMinus => "NumpadSubtract".into(),
        Key::KpPlus => "NumpadAdd".into(),
        Key::KpMultiply => "NumpadMultiply".into(),
        Key::KpDivide => "NumpadDivide".into(),
        Key::KpDelete => "NumpadDecimal".into(),
        _ if debug.starts_with("Num") && debug.len() == 4 => format!("Digit{}", &debug[3..]),
        _ if debug.starts_with("Kp") && debug.len() == 3 => format!("Numpad{}", &debug[2..]),
        _ => debug,
    };
    let label = name
        .filter(|n| n.chars().count() == 1 && !n.chars().any(char::is_control))
        .map(|n| n.to_uppercase());
    Raw::Key { down, id, label }
}
