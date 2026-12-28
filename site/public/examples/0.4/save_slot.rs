//! SDK root: crates/feathrise_project_rules/examples/save_slot.rs
use feathrise_project_rules::{ProjectVariables, ProjectVariablesSnapshot, Value};
use serde::{Deserialize, Serialize};
use std::{env, error::Error, fs, io::Write, path::PathBuf};

const PROJECT: &str = "guide.gate";
const RULES: &str = r#"{"version":1,"variables":{"gate_open":{"default":false}}}"#;

#[derive(Serialize, Deserialize)]
struct Save {
    format: u32,
    project: String,
    variables: ProjectVariablesSnapshot,
}

fn main() -> Result<(), Box<dyn Error>> {
    let mut args = env::args_os().skip(1);
    let action = args.next().ok_or("expected save or load")?;
    let path = PathBuf::from(args.next().ok_or("expected a slot filename")?);
    let vars = ProjectVariables::from_json(RULES)?;

    if action == "save" {
        vars.set("gate_open", Value::Bool(true))?;
        let slot = Save {
            format: 1,
            project: PROJECT.into(),
            variables: vars.snapshot(),
        };
        // Serialize first. Never overwrite an existing save in this exercise.
        let bytes = serde_json::to_vec_pretty(&slot)?;
        let mut file = fs::File::create_new(&path)?;
        file.write_all(&bytes)?;
        file.sync_all()?;
    } else if action == "load" {
        let slot: Save = serde_json::from_slice(&fs::read(&path)?)?;
        if slot.format != 1 || slot.project != PROJECT {
            return Err("incompatible save".into());
        }
        println!("before={:?}", vars.get("gate_open"));
        vars.restore(slot.variables);
    } else {
        return Err("expected save or load".into());
    }
    println!("gate_open={:?}", vars.get("gate_open"));
    Ok(())
}
