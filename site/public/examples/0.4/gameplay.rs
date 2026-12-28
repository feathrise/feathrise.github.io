//! 用最小工程的按键修改工程变量，演出由配置触发。
//! Keyboard input for the minimal project. Rules select the cinematic.
use bevy::prelude::*;
use feathrise_runtime::{
    project::embedded::ProjectGameplay,
    project_rules::{ProjectVariables, Value},
};

pub(super) fn install(app: &mut App) {
    app.add_systems(Update, controls.in_set(ProjectGameplay));
}

fn controls(keys: Res<ButtonInput<KeyCode>>, vars: Res<ProjectVariables>) {
    if keys.just_pressed(KeyCode::KeyG) {
        let Some(Value::Bool(enabled)) = vars.get("studio_enabled") else {
            warn!("studio_enabled is missing or not a bool");
            return;
        };
        match vars.set("studio_enabled", Value::Bool(!enabled)) {
            Ok(changed) => info!("studio_enabled={} changed={changed}", !enabled),
            Err(reason) => warn!("studio_enabled: {reason}"),
        }
    }

    if keys.just_pressed(KeyCode::KeyR) {
        // 只发布玩家操作，规则判断是否允许重播。
        vars.event("guide.replay", "studio");
    }

    if keys.just_pressed(KeyCode::KeyI) {
        info!(
            "enabled={:?} watched={:?}",
            vars.get("studio_enabled"),
            vars.get("studio_watched"),
        );
    }
}
