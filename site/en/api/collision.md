# Detect entry into a sensor

Standing on the pad for ten seconds should add one entry. Leave and return to add a second. Run <a href="/examples/0.4/gate.rs" download>gate.rs</a> using [character controls](./character.md). This section defines the sensor and reads contact events.

## Separate the sensor from its marking

<<< @/public/examples/0.4/gate.rs#collision

`RigidBody::Static` holds the zone in place. `Collider::cuboid(2.0, 1.0, 2.0)` specifies full dimensions. The center sits at height 0.5, so the sensor covers heights zero through one. `Sensor` allows passage. The green marking is visual geometry. Resizing its mesh leaves the sensor unchanged.

The ball has radius 0.35. Along positive X through the center, the pad’s left edge is at `1.75 - 1.0 = 0.75`. When the center of the ball reaches about `0.40`, its surface already touches the boundary. The physics step affects the exact frame on which you see the event.

## Update gameplay from contacts

1. At least one collider needs `CollisionEventsEnabled`. The zone supplies it here.
2. Avian reports initial contact through `CollisionStart`. `MessageReader::read` reads messages this system has yet to process. The order of `collider1` and `collider2` can vary, so check both directions.
3. The player and zone each have one shape. Each matching start increments `Entries`. For an “inside” indicator, also read `CollisionEnd` and track current contacts. Group multiple shapes by their owning player to avoid double counting.

In an editor-authored project, a sensor may be a separate child entity. The [SDK collision layer implementation](https://github.com/feathrise/feathrise_runtime/blob/0.4.0/crates/feathrise_scene/src/collision_layers.rs) uses `CollisionSensorOwner` to point back to the owner. Resolve it before matching player markers in that setup.

## Check boundary cases

| Symptom | What to check |
| --- | --- |
| The pad is visible but never triggers | Look for `gate entries=1` in the terminal. Check height, event flags, layers and whether each marker shares an entity with its shape |
| The player cannot enter | Look for a missing `Sensor` or another solid collider at the same location |
| The count increases while standing still | Check for repeatedly recreated colliders or code treating every overlapping frame as a new entry |
| You need to block movement | Configure blocking under [walls and collision layers](../docs/0.4/interaction.md). A sensor alone allows passage |

Each entry drives [animation](./animation.md), [UI](./ui.md) and [audio](./audio.md). All three consume the same count, keeping the collision logic in one place.
