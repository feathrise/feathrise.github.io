// Replace the ui region of gate.rs with this code.
#[path = "../assets/gate_panel.rs"]
mod panel;

fn hud(mut commands: Commands) {
    commands.spawn_scene(panel::ui_scene(
        Handle::default(),
        Color::WHITE,
        Color::srgb(0.05, 0.35, 0.28),
    ));
}

fn show_count(entries: Res<Entries>, mut labels: Query<(Ref<panel::UiBind>, &mut Text)>) {
    for (binding, mut text) in &mut labels {
        if binding.0 == "gate.entries" && (binding.is_added() || entries.is_changed()) {
            text.0 = format!("Entries: {}", entries.0);
        }
    }
}
