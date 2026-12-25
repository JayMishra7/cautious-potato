# Kalesh Rider 3D

A dependency-free WebGL delivery runner set on an Indian street. Dodge traffic,
collect hot orders, build combo tips, and race 1,200 m without crashing.

Play on mobile or desktop: <https://JayMishra7.github.io/cautious-potato/>

### Controls

- **Desktop:** `←` / `→` or `A` / `D` to steer, `↑` / `W` to boost, and `H` to honk.
- **Mobile:** use the on-screen buttons or swipe left/right to steer and swipe up
  or hold to boost.
- Collect glowing orders for tips; close calls also reward tips and increase the
  combo multiplier.

Best distance and tips are saved in the browser. Sound starts after tapping
**RACE START** and can be muted from the HUD.

### Run locally

```bash
npm start
```

Open <http://localhost:3000>. The static game files are served from `public/`;
all asset URLs are relative so the site also works under GitHub Pages'
`/cautious-potato/` subpath. Pushes to `main` deploy `public/` through the
GitHub Pages workflow.
