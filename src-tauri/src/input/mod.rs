//! Captura global de teclado e mouse, repassada às janelas como evento "input".

use serde::Serialize;
use std::sync::mpsc;
use tauri::{AppHandle, Emitter};

#[cfg(not(windows))]
mod other;
#[cfg(windows)]
mod win;

/// Evento bruto vindo do sistema (coordenadas do mouse em px físicos da tela)
pub enum Raw {
    Key {
        down: bool,
        id: String,
        label: Option<String>,
    },
    Mouse {
        down: bool,
        button: &'static str,
        x: f64,
        y: f64,
    },
    Wheel {
        dx: f64,
        dy: f64,
    },
}

#[derive(Serialize, Clone)]
#[serde(tag = "type", rename_all = "camelCase", rename_all_fields = "camelCase")]
enum InputEvent {
    Key {
        down: bool,
        id: String,
        label: Option<String>,
    },
    Mouse {
        down: bool,
        button: &'static str,
        x: Option<f64>,
        y: Option<f64>,
    },
    Wheel {
        delta_x: f64,
        delta_y: f64,
    },
}

pub fn start(app: AppHandle) {
    let (tx, rx) = mpsc::channel::<Raw>();

    #[cfg(windows)]
    win::spawn(tx);
    #[cfg(not(windows))]
    other::spawn(tx);

    std::thread::spawn(move || {
        for raw in rx {
            if crate::is_paused(&app) {
                continue;
            }
            let event = match raw {
                Raw::Key { down, id, label } => InputEvent::Key { down, id, label },
                Raw::Mouse { down, button, x, y } => {
                    let local = crate::overlay::to_local(&app, x, y);
                    InputEvent::Mouse {
                        down,
                        button,
                        x: local.map(|p| p.0),
                        y: local.map(|p| p.1),
                    }
                }
                Raw::Wheel { dx, dy } => InputEvent::Wheel {
                    delta_x: dx,
                    delta_y: dy,
                },
            };
            let _ = app.emit("input", event);
        }
    });
}
