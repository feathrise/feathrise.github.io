fn chime(mut commands: Commands, entries: Res<Entries>, assets: Res<AssetServer>) {
    if entries.is_changed() && entries.0 > 0 {
        let clip = assets.load("audio/entry.ogg");
        commands.spawn((AudioPlayer::new(clip), PlaybackSettings::DESPAWN));
    }
}
