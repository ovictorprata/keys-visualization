//! Textos do menu da bandeja nos idiomas do app (o resto da interface é traduzido no frontend).

pub struct TrayText {
    pub settings: &'static str,
    pub pause: &'static str,
    pub resume: &'static str,
    pub quit: &'static str,
}

const fn text(
    settings: &'static str,
    pause: &'static str,
    resume: &'static str,
    quit: &'static str,
) -> TrayText {
    TrayText { settings, pause, resume, quit }
}

pub fn tray_text(lang: &str) -> TrayText {
    match lang {
        "pt-BR" => text("Configurações", "Pausar", "Retomar", "Sair"),
        "es" => text("Configuración", "Pausar", "Reanudar", "Salir"),
        "fr" => text("Paramètres", "Pause", "Reprendre", "Quitter"),
        "de" => text("Einstellungen", "Pausieren", "Fortsetzen", "Beenden"),
        "it" => text("Impostazioni", "Pausa", "Riprendi", "Esci"),
        "nl" => text("Instellingen", "Pauzeren", "Hervatten", "Afsluiten"),
        "pl" => text("Ustawienia", "Wstrzymaj", "Wznów", "Zakończ"),
        "ru" => text("Настройки", "Пауза", "Продолжить", "Выход"),
        "uk" => text("Налаштування", "Пауза", "Продовжити", "Вийти"),
        "tr" => text("Ayarlar", "Duraklat", "Devam et", "Çıkış"),
        "ja" => text("設定", "一時停止", "再開", "終了"),
        "ko" => text("설정", "일시 정지", "다시 시작", "종료"),
        "zh-CN" => text("设置", "暂停", "继续", "退出"),
        "id" => text("Pengaturan", "Jeda", "Lanjutkan", "Keluar"),
        _ => text("Settings", "Pause", "Resume", "Quit"),
    }
}
