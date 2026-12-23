Optional Three.js GLTFLoader model drop-in.

1. Place a binary glTF file (e.g. `kronic.glb`) in this folder.
2. Set `"model": "/models/kronic.glb"` in `manifest.json`.

The portal fetches `/models/manifest.json` (no 404s when no model is configured),
loads the configured `.glb` with GLTFLoader, auto-scales and centers it to ~2.5
world units, and keeps the blue/red orbital rings plus RoomEnvironment studio
lighting. When `model` is null, the built-in faceted BGTI "Kronos Core" renders.
