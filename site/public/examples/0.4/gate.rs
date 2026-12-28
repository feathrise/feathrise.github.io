//! Feathrise SDK 0.4.0 — examples/minimal_project/examples/gate.rs
//! Add avian3d = { workspace = true } under [dependencies]. Use an empty project.
// #region setup
use avian3d::prelude::*;
use bevy::{
    animation::{AnimatedBy, AnimationTargetId, animated_field},
    audio::Volume,
    prelude::*,
};
use feathrise_runtime::{
    ProjectContext,
    project::{PrimarySceneView, SceneRuntimeObserver, embedded::ProjectGameplay},
};
use std::time::Duration;

fn main() -> Result<(), String> {
    let root = std::env::current_dir().map_err(|err| err.to_string())?;
    let project = ProjectContext::load(&root, env!("CARGO_PKG_NAME"))?;
    feathrise_runtime::run(project, GateDemo)
}

struct GateDemo;

impl Plugin for GateDemo {
    fn build(&self, app: &mut App) {
        app.init_resource::<Entries>()
            .add_systems(
                Startup,
                (stage, spawn_player, spawn_zone, marker, hud, tone),
            )
            .add_systems(FixedUpdate, steer.in_set(ProjectGameplay))
            .add_systems(
                Update,
                (track_entries, (bounce, show_count, chime))
                    .chain()
                    .in_set(ProjectGameplay),
            );
    }
}

fn stage(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    commands.spawn((
        Camera3d::default(),
        PrimarySceneView,
        IsDefaultUiCamera,
        Transform::from_xyz(0.0, 6.5, 9.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));
    commands.spawn((
        DirectionalLight::default(),
        Transform::from_xyz(4.0, 7.0, 3.0).looking_at(Vec3::ZERO, Vec3::Y),
    ));
    commands.spawn((
        Mesh3d(meshes.add(Cuboid::new(11.0, 0.1, 7.0))),
        MeshMaterial3d(materials.add(Color::srgb(0.13, 0.19, 0.24))),
        Transform::from_xyz(0.0, -0.05, 0.0),
    ));
}
// #endregion setup

// #region character
#[derive(Component)]
struct Player;

fn spawn_player(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    commands.spawn((
        Player,
        SceneRuntimeObserver,
        RigidBody::Dynamic,
        GravityScale(0.0),
        Collider::sphere(0.35),
        LinearVelocity::default(),
        Mesh3d(meshes.add(Sphere::new(0.35))),
        MeshMaterial3d(materials.add(Color::srgb(1.0, 0.55, 0.12))),
        Transform::from_xyz(-2.5, 0.35, 0.0),
    ));
}

fn steer(keys: Res<ButtonInput<KeyCode>>, mut velocity: Single<&mut LinearVelocity, With<Player>>) {
    let axis = |a, b| keys.pressed(a) as i8 - keys.pressed(b) as i8;
    let input = Vec3::new(
        axis(KeyCode::KeyD, KeyCode::KeyA) as f32,
        0.0,
        axis(KeyCode::KeyS, KeyCode::KeyW) as f32,
    );
    // The physics step integrates velocity. Keep diagonals at the same speed.
    velocity.0 = input.normalize_or_zero() * 3.0;
}
// #endregion character

// #region collision
#[derive(Component)]
struct Zone;

#[derive(Resource, Default)]
struct Entries(u32);

const ZONE_X: f32 = 1.75;

fn spawn_zone(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
) {
    commands.spawn((
        Zone,
        RigidBody::Static,
        Sensor,
        CollisionEventsEnabled,
        Collider::cuboid(2.0, 1.0, 2.0),
        Transform::from_xyz(ZONE_X, 0.5, 0.0),
    ));
    // The floor marking has no collider of its own.
    commands.spawn((
        Mesh3d(meshes.add(Cuboid::new(2.0, 0.02, 2.0))),
        MeshMaterial3d(materials.add(Color::srgb(0.04, 0.75, 0.59))),
        Transform::from_xyz(ZONE_X, 0.01, 0.0),
    ));
}

fn track_entries(
    mut starts: MessageReader<CollisionStart>,
    players: Query<(), With<Player>>,
    zones: Query<(), With<Zone>>,
    mut entries: ResMut<Entries>,
) {
    for contact in starts.read() {
        let (a, b) = (contact.collider1, contact.collider2);
        if (players.contains(a) && zones.contains(b)) || (players.contains(b) && zones.contains(a))
        {
            entries.0 = entries.0.saturating_add(1);
            info!("gate entries={}", entries.0);
        }
    }
}
// #endregion collision

// #region animation
#[derive(Component)]
struct Marker(AnimationNodeIndex);

fn marker(
    mut commands: Commands,
    mut meshes: ResMut<Assets<Mesh>>,
    mut materials: ResMut<Assets<StandardMaterial>>,
    mut clips: ResMut<Assets<AnimationClip>>,
    mut graphs: ResMut<Assets<AnimationGraph>>,
) {
    let target = AnimationTargetId::from_name(&Name::new("GateMarker"));
    let at = |y| Vec3::new(ZONE_X, y, 0.0);
    let mut clip = AnimationClip::default();
    let motion = UnevenSampleAutoCurve::new([(0.0, at(1.2)), (0.2, at(2.0)), (0.5, at(1.2))])
        .expect("strictly increasing key times");
    clip.add_curve_to_target(
        target,
        AnimatableCurve::new(animated_field!(Transform::translation), motion),
    );
    let (graph, node) = AnimationGraph::from_clip(clips.add(clip));
    let entity = commands
        .spawn((
            Marker(node),
            target,
            AnimationPlayer::default(),
            AnimationGraphHandle(graphs.add(graph)),
            Mesh3d(meshes.add(Cuboid::new(0.3, 0.3, 0.3))),
            MeshMaterial3d(materials.add(Color::WHITE)),
            Transform::from_translation(at(1.2)),
        ))
        .id();
    commands.entity(entity).insert(AnimatedBy(entity));
}

fn bounce(entries: Res<Entries>, mut markers: Query<(&Marker, &mut AnimationPlayer)>) {
    if entries.is_changed() && entries.0 > 0 {
        for (marker, mut player) in &mut markers {
            player.start(marker.0);
        }
    }
}
// #endregion animation

// #region ui
#[derive(Component)]
struct CounterLabel;

fn hud(mut commands: Commands) {
    commands.spawn((
        CounterLabel,
        Text::new(""),
        TextFont {
            font_size: FontSize::Px(24.0),
            ..default()
        },
        Node {
            position_type: PositionType::Absolute,
            left: px(20.0),
            top: px(20.0),
            ..default()
        },
    ));
}

fn show_count(entries: Res<Entries>, mut text: Single<&mut Text, With<CounterLabel>>) {
    if entries.is_changed() {
        text.0 = format!("WASD  |  Entries: {}", entries.0);
    }
}
// #endregion ui

// #region audio
#[derive(Resource)]
struct GateTone(Handle<Pitch>);

fn tone(mut commands: Commands, mut sounds: ResMut<Assets<Pitch>>) {
    let tone = sounds.add(Pitch::new(660.0, Duration::from_millis(90)));
    commands.insert_resource(GateTone(tone));
}

fn chime(mut commands: Commands, entries: Res<Entries>, sound: Res<GateTone>) {
    if entries.is_changed() && entries.0 > 0 {
        commands.spawn((
            AudioPlayer(sound.0.clone()),
            PlaybackSettings::DESPAWN.with_volume(Volume::Linear(0.12)),
        ));
    }
}
// #endregion audio
