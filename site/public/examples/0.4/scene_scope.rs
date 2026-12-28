//! In your game plugin's build method call scene_scope::install(app).
use bevy::prelude::*;
use feathrise_runtime::project_rules::ProjectVariables;

pub fn install(app: &mut App) {
    app.add_systems(Update, report_scope);
}

fn report_scope(vars: Res<ProjectVariables>, mut seen: Local<Option<(u64, u64)>>) {
    let revision = vars.session_revision();
    if *seen == Some(revision) {
        return;
    }
    *seen = Some(revision);
    // Read the scope chosen by the runtime. This system never starts a transition.
    info!("scene={:?} session={revision:?}", vars.active_scene());
}
