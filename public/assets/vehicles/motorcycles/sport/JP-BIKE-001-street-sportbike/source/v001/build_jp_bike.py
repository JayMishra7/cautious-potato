"""JP RIDER JP-BIKE-001 v001 procedural starter sportbike.
Run with: python build_jp_bike.py
Requires: trimesh, numpy
Coordinate system: Z up, +Y forward. Units: metres.
Original fictional design; no manufacturer branding or logos.
"""
import trimesh
import numpy as np
from pathlib import Path

ASSET_DIR = Path(__file__).resolve().parents[2]
OUT = ASSET_DIR / "exports" / "v001"
OUT.mkdir(parents=True, exist_ok=True)
scene = trimesh.Scene()
MAT = {
    "body": [190, 28, 34, 255], "dark": [24, 29, 35, 255],
    "metal": [115, 125, 135, 255], "rubber": [15, 17, 20, 255],
    "seat": [28, 28, 31, 255], "light": [220, 235, 245, 255],
    "gold": [185, 145, 65, 255], "glass": [55, 90, 112, 210],
}

def add(mesh, name, color):
    if isinstance(color, str):
        color = MAT[color]
    mesh.visual.face_colors = np.tile(np.array(color, dtype=np.uint8), (len(mesh.faces), 1))
    scene.add_geometry(mesh, node_name=name, geom_name=name)

def box(name, extents, pos, color, angles=None):
    mesh = trimesh.creation.box(extents=extents)
    if angles is not None:
        mesh.apply_transform(trimesh.transformations.euler_matrix(*angles, axes="sxyz"))
    mesh.apply_translation(pos)
    add(mesh, name, color)

def ellipsoid(name, radii, pos, color):
    mesh = trimesh.creation.icosphere(subdivisions=1, radius=1)
    mesh.apply_scale(radii)
    mesh.apply_translation(pos)
    add(mesh, name, color)

def rod(name, a, b, radius, color, sections=10):
    a, b = np.array(a, float), np.array(b, float)
    vec = b - a
    mesh = trimesh.creation.cylinder(radius=radius, height=np.linalg.norm(vec), sections=sections)
    mesh.apply_transform(trimesh.geometry.align_vectors([0, 0, 1], vec))
    mesh.apply_translation((a + b) / 2)
    add(mesh, name, color)

def wheel(name, y):
    tyre = trimesh.creation.torus(major_radius=0.285, minor_radius=0.055,
                                  major_sections=20, minor_sections=6)
    tyre.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2, [0, 1, 0]))
    tyre.apply_translation([0, y, 0.36])
    add(tyre, name + "_tyre", "rubber")
    for radius, color, suffix in [(0.215, "metal", "rim"), (0.07, "gold", "hub")]:
        part = trimesh.creation.cylinder(radius=radius, height=0.105, sections=16)
        part.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2, [0, 1, 0]))
        part.apply_translation([0, y, 0.36])
        add(part, name + "_" + suffix, color)
    for i in range(8):
        angle = 2*np.pi*i/8
        p1 = [0, y+0.065*np.sin(angle), 0.36+0.065*np.cos(angle)]
        p2 = [0, y+0.205*np.sin(angle), 0.36+0.205*np.cos(angle)]
        rod(name + f"_spoke_{i}", p1, p2, 0.009, "metal", 8)

wheel("rear_wheel", -0.93)
wheel("front_wheel", 1.02)
rod("main_frame_left", [-.12,-.55,.58], [-.12,.38,.78], .045, "metal")
rod("main_frame_right", [.12,-.55,.58], [.12,.38,.78], .045, "metal")
rod("swingarm_left", [-.12,-.93,.36], [-.12,-.28,.58], .045, "dark")
rod("swingarm_right", [.12,-.93,.36], [.12,-.28,.58], .045, "dark")
ellipsoid("engine_block", [.29,.34,.25], [0,-.18,.57], "metal")
box("lower_engine_case", [.48,.34,.14], [0,-.19,.40], "dark")
ellipsoid("fuel_tank", [.31,.43,.25], [0,.17,.98], "body")
ellipsoid("tank_top_panel", [.24,.30,.07], [0,.19,1.19], "dark")
box("rider_seat", [.40,.62,.12], [0,-.48,.91], "seat")
box("tail_fairing", [.38,.40,.20], [0,-.78,1.02], "body", angles=(.12,0,0))
ellipsoid("front_fairing", [.37,.36,.31], [0,.68,.91], "body")
ellipsoid("left_side_fairing", [.11,.40,.24], [-.31,.42,.70], "body")
ellipsoid("right_side_fairing", [.11,.40,.24], [.31,.42,.70], "body")
ellipsoid("windscreen", [.23,.055,.20], [0,.86,1.18], "glass")
box("headlamp", [.22,.055,.105], [0,.985,.94], "light")
for x in [-.17,.17]:
    rod("front_fork_"+str(x), [x,.98,.39], [x*.8,.62,.98], .035, "metal")
rod("handlebar", [-.38,.70,1.12], [.38,.70,1.12], .025, "dark")
for x in [-.40,.40]:
    rod("grip_"+str(x), [x,.70,1.12], [x*1.08,.70,1.12], .045, "rubber")
for x in [-.30,.30]:
    rod("mirror_stem_"+str(x), [x,.69,1.12], [x*1.2,.83,1.35], .012, "metal")
    ellipsoid("mirror_"+str(x), [.09,.035,.055], [x*1.2,.83,1.36], "dark")
rod("exhaust_can", [.20,-.68,.55], [.23,-.98,.62], .065, "metal")
ellipsoid("tail_light", [.12,.035,.055], [0,-.99,1.02], "body")
for x in [-.25,.25]:
    box("footpeg_"+str(x), [.12,.20,.045], [x,-.30,.49], "dark")
for x in [-.365,.365]:
    box("side_accent_"+str(x), [.018,.22,.035], [x,.43,.68], "gold")

scene.metadata.update({
    "asset_id": "JP-BIKE-001", "asset_name": "JP Street Sportbike",
    "version": "v001", "units": "metres", "up_axis": "Z", "forward_axis": "+Y",
    "design": "Original fictional sportbike; balanced mobile-web blockout"
})
scene.export(OUT / "JP-BIKE-001_street-sportbike_v001.glb")
print("Exported JP-BIKE-001_street-sportbike_v001.glb")
