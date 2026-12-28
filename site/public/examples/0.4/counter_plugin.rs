//! Replace examples/native_plugin/src/lib.rs. Keep its Cargo.toml and build.rs.
use feathrise_plugin_api::{Action, NativeTool, Request, SessionConfig, Snapshot};

const ID: &str = "example.counter";

pub struct CounterTool {
    count: u64,
    revision: u64,
}

impl NativeTool for CounterTool {
    fn create(config: SessionConfig) -> Result<Self, String> {
        if config.plugin_id != ID {
            return Err("unexpected plugin ID".into());
        }
        Ok(Self {
            count: 0,
            revision: 0,
        })
    }

    fn request(&mut self, request: Request) -> Snapshot {
        if let Request::Action { action, .. } = request {
            let next = match action.as_str() {
                "increment" => self.count.saturating_add(1),
                "reset" => 0,
                _ => self.count,
            };
            if next != self.count {
                self.count = next;
                // A reset changes the view even though the count returns to zero.
                self.revision = self.revision.saturating_add(1);
            }
        }
        Snapshot {
            plugin_id: ID.into(),
            tool: "计数示例".into(),
            revision: self.revision,
            status: format!("Count: {}", self.count),
            actions: vec![
                Action {
                    id: "increment".into(),
                    label: "+1".into(),
                    enabled: true,
                },
                Action {
                    id: "reset".into(),
                    label: "Reset".into(),
                    enabled: self.count > 0,
                },
            ],
            ..Default::default()
        }
    }
}

feathrise_plugin_api::export_plugin!(CounterTool, embedded);

#[cfg(test)]
mod tests {
    use super::*;

    fn session() -> CounterTool {
        CounterTool::create(SessionConfig {
            plugin_id: ID.into(),
            project_id: "guide".into(),
            project_root: String::new(),
            asset_root: String::new(),
        })
        .unwrap()
    }

    fn action(id: &str) -> Request {
        Request::Action {
            document: 0,
            action: id.into(),
            value: String::new(),
        }
    }

    #[test]
    fn reset_changes_revision_but_only_once() {
        let mut tool = session();
        assert!(!tool.request(Request::Open).actions[1].enabled);
        assert_eq!(tool.request(action("increment")).revision, 1);
        let reset = tool.request(action("reset"));
        assert_eq!(reset.status, "Count: 0");
        assert_eq!(reset.revision, 2);
        assert_eq!(tool.request(action("reset")).revision, 2);
    }

    #[test]
    fn sessions_do_not_share_a_counter() {
        let mut first = session();
        first.request(action("increment"));
        assert_eq!(session().request(Request::Open).revision, 0);
        assert_eq!(first.request(Request::Open).status, "Count: 1");
    }
}
