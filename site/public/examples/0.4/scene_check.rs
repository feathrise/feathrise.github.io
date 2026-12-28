//! Run from examples/minimal_project. Optional argument: a saved scene ID.
use feathrise_runtime::{ProjectContext, validate_saved_scene, validate_saved_startup_with_check};

fn main() -> Result<(), String> {
    let root = std::env::current_dir().map_err(|err| err.to_string())?;
    let project = ProjectContext::load(&root, env!("CARGO_PKG_NAME"))?;
    println!("Asset root: {}", project.asset_root().display());

    match std::env::args().nth(1) {
        Some(id) => {
            validate_saved_scene(&project, &id)?;
            println!("Scene OK: {id}");
        }
        None => {
            validate_saved_startup_with_check(&project, || Ok(()))?;
            println!("Startup OK (an empty catalog is valid)");
        }
    }
    Ok(())
}
