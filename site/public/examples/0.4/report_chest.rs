// 用此函数替换 SDK 示例 treasure_chest.rs 中的同名函数。
// Replace report_chest in the SDK example's treasure_chest.rs.
fn report_chest(
    event: On<Add<TreasureChest>>,
    roots: Query<(&ScenePlacementInstance, &TreasureChest)>,
) {
    let Ok((root, chest)) = roots.get(event.entity) else {
        return;
    };
    if !root.is_active() {
        return;
    }
    // 这里只显示当前摆放的可领取数，组件挂载不能直接发放奖励。
    let available = if chest.locked { 0 } else { chest.coins };
    info!(
        "id={} label={} coins={} locked={} available={available}",
        root.id(),
        chest.label,
        chest.coins,
        chest.locked,
    );
}
