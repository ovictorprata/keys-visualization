fn main() {
    // Garante que um ícone novo seja embutido no .exe mesmo com cache de build
    println!("cargo:rerun-if-changed=icons");
    println!("cargo:rerun-if-changed=tauri.conf.json");
    tauri_build::build()
}
