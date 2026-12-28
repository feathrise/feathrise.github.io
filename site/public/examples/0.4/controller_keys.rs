//! Attach this module to the project that loads the saved character.
use bevy::prelude::*;
use feathrise_runtime::{ScenePlacementInstance, project::embedded::ProjectGameplay};
use feathrise_scene::character_animation::{ControllerInputs, ControllerStatus};

pub fn install(app: &mut App) {
    app.add_systems(Update, control.in_set(ProjectGameplay));
}

fn control(
    keys: Res<ButtonInput<KeyCode>>,
    mut actors: Query<(
        &ScenePlacementInstance,
        &mut ControllerInputs,
        &ControllerStatus,
    )>,
) {
    use KeyCode::{KeyJ, KeyK, KeyL};
    if !keys.any_just_pressed([KeyJ, KeyK, KeyL]) {
        return;
    }

    // Replace both IDs with the unique placement in your scene.
    let mut matches = actors.iter_mut().filter(|(root, _, _)| {
        root.is_active() && root.scene_id().as_str() == "town" && root.id() == "guide"
    });
    let Some((_, mut inputs, status)) = matches.next() else {
        warn!("No active controller for town/guide");
        return;
    };
    if matches.next().is_some() {
        warn!("Ambiguous placement; select one scene instance");
        return;
    }
    if keys.just_pressed(KeyL) {
        info!(
            "ready={} layers={:?} blocker={:?} error={:?}",
            status.ready(),
            status.layers,
            status.request_blocker,
            status.error
        );
    } else if keys.just_pressed(KeyK) {
        inputs.clear_next();
    } else {
        inputs.set_next("walk");
    }
}
