//! Ícone na bandeja do sistema: abrir configurações, pausar e sair.

use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    AppHandle, Manager,
};

pub fn create(app: &AppHandle) -> tauri::Result<()> {
    // Textos em inglês até a interface informar o idioma (set_ui_language)
    let text = crate::i18n::tray_text("en");
    let open = MenuItem::with_id(app, "open", text.settings, true, None::<&str>)?;
    let pause = MenuItem::with_id(app, "pause", text.pause, true, None::<&str>)?;
    let quit = MenuItem::with_id(app, "quit", text.quit, true, None::<&str>)?;
    let separator = PredefinedMenuItem::separator(app)?;
    let menu = Menu::with_items(app, &[&open, &pause, &separator, &quit])?;

    *app.state::<crate::AppState>().tray.lock().unwrap() = Some(crate::TrayItems { open, pause, quit });

    let mut builder = TrayIconBuilder::with_id("main")
        .tooltip("Keys Visualization")
        .menu(&menu)
        .show_menu_on_left_click(false)
        .on_menu_event(|app, event| match event.id.as_ref() {
            "open" => crate::show_settings(app),
            "pause" => crate::apply_paused(app, !crate::is_paused(app)),
            "quit" => app.exit(0),
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                crate::show_settings(tray.app_handle());
            }
        });

    if let Some(icon) = app.default_window_icon() {
        builder = builder.icon(icon.clone());
    }
    builder.build(app)?;
    Ok(())
}
