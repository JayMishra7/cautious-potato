# JP-PROP-002 source notes

## v001 procedural geometry
The v001 mesh was generated as original procedural geometry using reusable box, cylinder and frustum primitives. The exported glTF contains seven named meshes in one scene:
- Traffic cone
- Road barricade
- Street dustbin
- Streetlight
- Road divider
- Public bench
- Roadside stall

The export is self-contained: mesh data is embedded in the glTF as a base64 data URI. There are no texture dependencies. Rebuild or split the meshes into individual GLB files if the game needs independent instancing, collision setup or LODs.
