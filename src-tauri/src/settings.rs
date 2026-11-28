//! Configurações salvas em JSON na pasta de dados do app.
//! O formato é definido pelo frontend; aqui só mesclamos, salvamos e avisamos as janelas.

use serde_json::{Map, Value};
use std::{fs, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Emitter, Manager, State};

#[derive(Default)]
pub struct SettingsStore {
    value: Mutex<Value>,
    path: Mutex<Option<PathBuf>>,
}

pub fn init(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let dir = app.path().app_config_dir()?;
    fs::create_dir_all(&dir)?;
    let path = dir.join("settings.json");
    let value = fs::read_to_string(&path)
        .ok()
        .and_then(|text| serde_json::from_str::<Value>(&text).ok())
        .filter(Value::is_object)
        .unwrap_or_else(|| Value::Object(Map::new()));

    let store = app.state::<SettingsStore>();
    *store.value.lock().unwrap() = value;
    *store.path.lock().unwrap() = Some(path);
    Ok(())
}

/// Id do monitor escolhido (None = principal)
pub fn monitor(app: &AppHandle) -> Option<String> {
    let store = app.state::<SettingsStore>();
    let value = store.value.lock().unwrap();
    value.get("monitor").and_then(Value::as_str).map(str::to_owned)
}

fn merge(target: &mut Value, patch: Value) {
    match (target, patch) {
        (Value::Object(target), Value::Object(patch)) => {
            for (key, value) in patch {
                merge(target.entry(key).or_insert(Value::Null), value);
            }
        }
        (target, patch) => *target = patch,
    }
}

fn commit(app: &AppHandle, store: &SettingsStore, value: Value) -> Value {
    if let Some(path) = store.path.lock().unwrap().as_ref() {
        if let Ok(text) = serde_json::to_string_pretty(&value) {
            let _ = fs::write(path, text);
        }
    }
    let _ = app.emit("settings-changed", &value);
    crate::overlay::place(app);
    value
}

#[tauri::command]
pub fn get_settings(store: State<SettingsStore>) -> Value {
    store.value.lock().unwrap().clone()
}

#[tauri::command]
pub fn update_settings(app: AppHandle, store: State<SettingsStore>, patch: Value) -> Value {
    let value = {
        let mut current = store.value.lock().unwrap();
        merge(&mut current, patch);
        current.clone()
    };
    commit(&app, &store, value)
}

#[tauri::command]
pub fn replace_settings(app: AppHandle, store: State<SettingsStore>, value: Value) -> Value {
    *store.value.lock().unwrap() = value.clone();
    commit(&app, &store, value)
}
