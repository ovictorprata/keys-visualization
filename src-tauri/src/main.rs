// Sem janela de console no Windows em release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod i18n;
mod input;
mod overlay;
mod settings;
mod tray;

use std::sync::{
    atomic::{AtomicBool, Ordering},
    Mutex,
};
use tauri::{menu::MenuItem, AppHandle, Emitter, Manager, WindowEvent, Wry};

pub struct TrayItems {
    pub open: MenuItem<Wry>,
    pub pause: MenuItem<Wry>,
    pub quit: MenuItem<Wry>,
}

#[derive(Default)]
pub struct AppState {
    paused: AtomicBool,
    language: Mutex<String>,
    tray: Mutex<Option<TrayItems>>,
}

/// Atualiza os textos do menu da bandeja conforme o idioma e o estado de pausa
pub fn refresh_tray(app: &AppHandle) {
    let state = app.state::<AppState>();
    let text = i18n::tray_text(&state.language.lock().unwrap());
    let paused = state.paused.load(Ordering::Relaxed);
    let tray = state.tray.lock().unwrap();
    if let Some(items) = tray.as_ref() {
        let _ = items.open.set_text(text.settings);
        let _ = items.pause.set_text(if paused { text.resume } else { text.pause });
        let _ = items.quit.set_text(text.quit);
    }
}

pub fn is_paused(app: &AppHandle) -> bool {
    app.state::<AppState>().paused.load(Ordering::Relaxed)
}

pub fn apply_paused(app: &AppHandle, paused: bool) {
    app.state::<AppState>().paused.store(paused, Ordering::Relaxed);
    refresh_tray(app);
    let _ = app.emit("paused-changed", paused);
}

pub fn show_settings(app: &AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_focus();
    }
}

#[tauri::command]
fn set_paused(app: AppHandle, paused: bool) {
    apply_paused(&app, paused);
}

#[tauri::command]
fn get_paused(app: AppHandle) -> bool {
    is_paused(&app)
}

#[tauri::command]
fn set_ui_language(app: AppHandle, lang: String) {
    *app.state::<AppState>().language.lock().unwrap() = lang;
    refresh_tray(&app);
}

fn main() {
    tauri::Builder::default()
        // Abrir o app de novo só traz a janela de configurações para a frente
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            show_settings(app);
        }))
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            Some(vec!["--hidden"]),
        ))
        .manage(AppState::default())
        .manage(settings::SettingsStore::default())
        .invoke_handler(tauri::generate_handler![
            settings::get_settings,
            settings::update_settings,
            settings::replace_settings,
            overlay::list_monitors,
            overlay::set_overlay_edit,
            set_paused,
            get_paused,
            set_ui_language,
        ])
        .setup(|app| {
            let handle = app.handle().clone();
            settings::init(&handle)?;

            if let Some(overlay) = app.get_webview_window("overlay") {
                overlay::place(&handle);
                let _ = overlay.set_ignore_cursor_events(true);
                let _ = overlay.show();
            }

            tray::create(&handle)?;
            input::start(handle.clone());

            // Ao iniciar com o sistema, fica só na bandeja
            if !std::env::args().any(|a| a == "--hidden") {
                show_settings(&handle);
            }
            Ok(())
        })
        .on_window_event(|window, event| {
            // Fechar as configurações só esconde a janela; o app segue na bandeja
            if window.label() == "settings" {
                if let WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    let _ = window.hide();
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o Keys Visualization");
}
