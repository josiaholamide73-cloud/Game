# AETHER: Wild Frontier

A browser-based third-person 3D open-world exploration prototype built with Three.js.

## Play locally

Because the game uses ES modules, serve this folder over HTTP rather than opening `index.html` as a file.

For example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Controls

- **WASD / arrow keys:** move
- **Shift:** move faster
- **Mouse drag:** rotate the camera
- **Space:** jump
- **Mobile:** left joystick to move, drag the world to look, JUMP and SCAN buttons

## Objective

Explore the Greenwild and find all five glowing signal markers. Approach a marker and press **SCAN** (or use the scan button on mobile).

## Hosting on GitHub Pages

1. Open the repository Settings.
2. Open **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select **main** and **/(root)**, then save.
5. Wait for the Pages deployment to finish. The published URL will appear in the Pages section.

## Notes

This is a first playable browser prototype. It uses procedural geometry and real-time lighting, with Three.js loaded from jsDelivr. High-end photorealism requires dedicated character/environment assets, texture maps, animation work, and further performance testing across devices.
