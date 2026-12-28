//! 无窗口验证演出规则的输入、请求和完成通知。
//! Exercise the rules without a window or a cinematic player.
use feathrise_project_rules::{ProjectVariables, Value};

const RULES: &str = include_str!("../../../examples/minimal_project/assets/project_rules.json");

#[test]
fn play_replay_and_finish() {
    let vars = ProjectVariables::from_json(RULES).unwrap();
    assert_eq!(vars.get("studio_watched"), Some(Value::Bool(false)));

    vars.event("guide.replay", "studio");
    assert!(vars.take_requests("cinematic.play").is_empty());
    assert!(vars.set("studio_enabled", Value::Bool(true)).unwrap());
    assert!(!vars.set("studio_enabled", Value::Bool(true)).unwrap());

    // 测试进程中没有导演，由测试代码接收请求并模拟成功收尾。
    assert_eq!(vars.take_requests("cinematic.play"), ["minimal.studio"]);
    assert_eq!(vars.get("studio_watched"), Some(Value::Bool(false)));
    vars.event("cinematic.finished", "minimal.studio");
    assert_eq!(vars.get("studio_watched"), Some(Value::Bool(true)));

    vars.event("guide.replay", "studio");
    assert_eq!(vars.take_requests("cinematic.play"), ["minimal.studio"]);
}

#[test]
fn reject_invalid_values_and_keep_unconfirmed_requests() {
    let vars = ProjectVariables::from_json(RULES).unwrap();
    assert!(vars.set("studio_enabled", Value::Number(1.0)).is_err());
    assert_eq!(vars.get("studio_enabled"), Some(Value::Bool(false)));

    vars.set("studio_enabled", Value::Bool(true)).unwrap();
    let handled = vars.handle_requests_with_instances("cinematic.play", |_, _| false);
    assert_eq!(handled, 0);
    assert_eq!(vars.take_requests("cinematic.play"), ["minimal.studio"]);
}

#[test]
fn restore_a_choice_without_replaying_it() {
    let vars = ProjectVariables::from_json(RULES).unwrap();
    // 同一次选择有一项无效，其他字段也不能提前生效。
    let invalid = [
        ("studio_enabled".into(), Value::Bool(true)),
        ("studio_watched".into(), Value::Number(1.0)),
    ];
    assert!(vars.set_batch(invalid.into()).is_err());
    assert_eq!(vars.get("studio_enabled"), Some(Value::Bool(false)));
    assert!(vars.take_requests("cinematic.play").is_empty());

    vars.set("studio_enabled", Value::Bool(true)).unwrap();
    assert_eq!(vars.take_requests("cinematic.play"), ["minimal.studio"]);
    vars.event("cinematic.finished", "minimal.studio");
    let saved = vars.snapshot();

    // 新会话从默认值恢复，已完成的演出不会因为开关恢复为 true 而再播一次。
    let resumed = ProjectVariables::from_json(RULES).unwrap();
    resumed.restore(saved);
    assert_eq!(resumed.get("studio_enabled"), Some(Value::Bool(true)));
    assert_eq!(resumed.get("studio_watched"), Some(Value::Bool(true)));
    assert!(resumed.take_requests("cinematic.play").is_empty());
}
