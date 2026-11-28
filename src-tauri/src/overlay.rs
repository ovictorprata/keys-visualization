//! Janela transparente que cobre o monitor escolhido e deixa os cliques passarem.

use serde::Serialize;
use std::sync::Mutex;
use tauri::{AppHandle, Emitter, Manager, Monitor, PhysicalPosition, PhysicalSize};

#[derive(Clone, Copy, PartialEq)]
struct Geometry {
    x: i32,
    y: i32,
    width: u32,
    height: u32,
    scale: f64,
}

static GEOMETRY: Mutex<Option<Geometry>> = Mutex::new(None);

/// Converte coordenadas da tela (px físicos) para px lógicos dentro da sobreposição,
/// usando a posição real da janela (e não a do monitor) para não haver deslocamento.
pub fn to_local(app: &AppHandle, x: f64, y: f64) -> Option<(f64, f64)> {
    let window = app.get_webview_window("overlay")?;
    let origin = window.inner_position().ok()?;
    let size = window.inner_size().ok()?;
    let scale = window.scale_factor().ok()?;
    let (lx, ly) = (x - origin.x as f64, y - origin.y as f64);
    if lx < 0.0 || ly < 0.0 || lx >= size.width as f64 || ly >= size.height as f64 {
        return None;
    }
    Some((lx / scale, ly / scale))
}

#[derive(Serialize)]
pub struct MonitorInfo {
    id: String,
    name: String,
    width: u32,
    height: u32,
    x: i32,
    y: i32,
    scale: f64,
    primary: bool,
}

fn monitor_id(monitor: &Monitor, index: usize) -> String {
    monitor
        .name()
        .cloned()
        .unwrap_or_else(|| format!("monitor-{index}"))
}

#[tauri::command]
pub fn list_monitors(app: AppHandle) -> Vec<MonitorInfo> {
    let primary = app.primary_monitor().ok().flatten().map(|m| *m.position());
    app.available_monitors()
        .unwrap_or_default()
        .iter()
        .enumerate()
        .map(|(i, m)| MonitorInfo {
            id: monitor_id(m, i),
            name: m.name().cloned().unwrap_or_default(),
            width: m.size().width,
            height: m.size().height,
            x: m.position().x,
            y: m.position().y,
            scale: m.scale_factor(),
            primary: Some(*m.position()) == primary,
        })
        .collect()
}

/// Posiciona a sobreposição sobre o monitor configurado (ou o principal).
pub fn place(app: &AppHandle) {
    let Some(window) = app.get_webview_window("overlay") else {
        return;
    };
    let monitors = app.available_monitors().unwrap_or_default();
    let target = crate::settings::monitor(app)
        .and_then(|id| {
            monitors
                .iter()
                .enumerate()
                .find(|(i, m)| monitor_id(m, *i) == id)
                .map(|(_, m)| m.clone())
        })
        .or_else(|| app.primary_monitor().ok().flatten())
        .or_else(|| monitors.first().cloned());
    let Some(m) = target else {
        return;
    };

    let geometry = Geometry {
        x: m.position().x,
        y: m.position().y,
        width: m.size().width,
        height: m.size().height,
        scale: m.scale_factor(),
    };
    {
        let mut current = GEOMETRY.lock().unwrap();
        if *current == Some(geometry) {
            return;
        }
        *current = Some(geometry);
    }

    // 1 px a menos de altura: assim o Windows não trata a janela como tela cheia
    // (o que esconderia a barra de tarefas). Repetido porque trocar para um monitor
    // com outra escala (DPI) pode redimensionar a janela no meio do caminho.
    for _ in 0..2 {
        let _ = window.set_position(PhysicalPosition::new(geometry.x, geometry.y));
        let _ = window.set_size(PhysicalSize::new(
            geometry.width,
            geometry.height.saturating_sub(1),
        ));
    }
}

/// Liga/desliga o modo de ajuste direto na tela (a sobreposição passa a aceitar o mouse).
#[tauri::command]
pub fn set_overlay_edit(app: AppHandle, active: bool) {
    if let Some(window) = app.get_webview_window("overlay") {
        let _ = window.set_ignore_cursor_events(!active);
        if active {
            let _ = window.show();
            let _ = window.set_focus();
        }
    }
    let _ = app.emit("overlay-edit", active);
    if !active {
        crate::show_settings(&app);
    }
}
