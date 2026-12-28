"""『행렬 기하학』 표지 장면. 색유리 격자를 통과한 햇빛이 바닥에 평행사변형 격자를 만든다.

Blender --background --factory-startup --python books/matrix-geometry/cover_scene.py -- <출력.png> [샘플 수] [배율%]
"""
import math
import random
import sys

import bpy
from mathutils import Vector

out, *rest = sys.argv[sys.argv.index('--') + 1:]
samples = int(rest[0]) if rest else 90
scale = int(rest[1]) if len(rest) > 1 else 100
random.seed(21)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def material(name, build):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    n.clear()
    o = n.new('ShaderNodeOutputMaterial')
    l.new(build(n, l), o.inputs['Surface'])
    return m


def rgb(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return (*[x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c], 1)


def principled(color, rough, bump=0, metal=0):
    def build(n, l):
        p = n.new('ShaderNodeBsdfPrincipled')
        p.inputs['Base Color'].default_value = rgb(color)
        p.inputs['Roughness'].default_value = rough
        p.inputs['Metallic'].default_value = metal
        if bump:
            t = n.new('ShaderNodeTexNoise')
            t.inputs['Scale'].default_value = 5
            t.inputs['Detail'].default_value = 12
            g = n.new('ShaderNodeTexCoord')
            b = n.new('ShaderNodeBump')
            b.inputs['Strength'].default_value = bump
            b.inputs['Distance'].default_value = .05
            l.new(g.outputs['Object'], t.inputs['Vector'])
            l.new(t.outputs['Fac'], b.inputs['Height'])
            l.new(b.outputs['Normal'], p.inputs['Normal'])
        return p.outputs[0]
    return build


def glass(color):
    # 색이 있는 투명 재질이라 바닥에 같은 색의 빛이 떨어진다
    def build(n, l):
        t, g, m = n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeBsdfGlossy'), n.new('ShaderNodeMixShader')
        geo, noise = n.new('ShaderNodeNewGeometry'), n.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value = 1.6
        noise.inputs['Detail'].default_value = 6
        noise.inputs['Distortion'].default_value = 1.4
        ramp = n.new('ShaderNodeValToRGB')
        base = rgb(color)
        lo, hi = ramp.color_ramp.elements
        lo.position, hi.position = .3, .72
        lo.color = (*[c * .72 for c in base[:3]], 1)
        hi.color = (*[min(1, c * 1.15 + .01) for c in base[:3]], 1)
        bump = n.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value = .25
        l.new(geo.outputs['Position'], noise.inputs['Vector'])
        l.new(noise.outputs['Fac'], ramp.inputs[0])
        l.new(ramp.outputs[0], t.inputs[0])
        l.new(noise.outputs['Fac'], bump.inputs['Height'])
        l.new(bump.outputs[0], g.inputs['Normal'])
        g.inputs['Roughness'].default_value = .12
        m.inputs[0].default_value = .05
        l.new(t.outputs[0], m.inputs[1])
        l.new(g.outputs[0], m.inputs[2])
        return m.outputs[0]
    return build


def plaster(color, rough, scale, strength):
    # 얼룩과 요철이 있는 미장면
    def build(n, l):
        p = principled(color, rough)(n, l).node
        geo = n.new('ShaderNodeNewGeometry')
        big, fine = n.new('ShaderNodeTexNoise'), n.new('ShaderNodeTexNoise')
        big.inputs['Scale'].default_value, big.inputs['Detail'].default_value = scale, 10
        fine.inputs['Scale'].default_value, fine.inputs['Detail'].default_value = 14, 10
        ramp = n.new('ShaderNodeValToRGB')
        base = rgb(color)
        lo, hi = ramp.color_ramp.elements
        lo.position, hi.position = .3, .7
        lo.color = (*[c * .74 for c in base[:3]], 1)
        hi.color = base
        rr = n.new('ShaderNodeMapRange')
        rr.inputs['To Min'].default_value, rr.inputs['To Max'].default_value = rough - .1, rough + .12
        bump = n.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value, bump.inputs['Distance'].default_value = strength, .03
        for t in (big, fine):
            l.new(geo.outputs['Position'], t.inputs['Vector'])
        l.new(big.outputs['Fac'], ramp.inputs[0])
        l.new(ramp.outputs[0], p.inputs['Base Color'])
        l.new(big.outputs['Fac'], rr.inputs[0])
        l.new(rr.outputs[0], p.inputs['Roughness'])
        l.new(fine.outputs['Fac'], bump.inputs['Height'])
        l.new(bump.outputs[0], p.inputs['Normal'])
        return p.outputs[0]
    return build


def box(center, size, mat, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=center)
    o = bpy.context.object
    o.scale = size
    o.data.materials.append(mat)
    if bevel:
        bpy.ops.object.transform_apply(scale=True)
        b = o.modifiers.new('b', 'BEVEL')
        b.width, b.segments = bevel, 3
    return o


# 격자: 한 칸 1, 여섯 칸씩
N, BAR = 6, .06
SILL = .9       # 창턱 높이
PALETTE = {(0, 0): '#1f5fd0', (1, 0): '#f5a300', (0, 1): '#0c9a80', (1, 1): '#e23a1c'}
panes = {c: material(c, glass(c)) for c in PALETTE.values()}
frame = material('frame', principled('#1b1a19', .4, metal=.6))
for i in range(N):
    for j in range(N):
        u, v = (i + .5) / N, (j + .5) / N
        w = [(u if a else 1 - u) ** 1.3 * (v if b else 1 - v) ** 1.3 for a, b in PALETTE]
        color = random.choices(list(PALETTE.values()), w)[0]
        bpy.ops.mesh.primitive_plane_add(size=1, location=(i - N / 2 + .5, 0, SILL + j + .5), rotation=(math.pi / 2, 0, 0))
        bpy.context.object.data.materials.append(panes[color])
for k in range(N + 1):
    box((k - N / 2, 0, SILL + N / 2), (BAR, .1, N + BAR), frame, .008)
    box((0, 0, SILL + k), (N + BAR, .1, BAR), frame, .008)

bpy.ops.mesh.primitive_plane_add(size=80, location=(0, -39.9, 0))
bpy.context.object.data.materials.append(material('floor', plaster('#cfc6b8', .27, .5, .1)))
wall, T, H = material('wall', plaster('#c9c4c0', .8, .3, 1)), .14, SILL + N
box((-N / 2 - 20, 0, 15), (40, T, 30), wall)
box((N / 2 + 20, 0, 15), (40, T, 30), wall)
box((0, 0, SILL / 2), (N, T, SILL), wall)
box((0, 0, H + 12), (N, T, 24), wall)

def crystal(n, l):
    # 투명한 유리. 그림자 광선은 그대로 통과시켜 바닥의 색빛이 끊기지 않는다
    g, t, m, path = (n.new('ShaderNode' + k) for k in ('BsdfGlass', 'BsdfTransparent', 'MixShader', 'LightPath'))
    g.inputs['Roughness'].default_value, g.inputs['IOR'].default_value = 0, 1.5
    t.inputs[0].default_value = (.82, .82, .82, 1)
    l.new(path.outputs['Is Shadow Ray'], m.inputs[0])
    l.new(g.outputs[0], m.inputs[1])
    l.new(t.outputs[0], m.inputs[2])
    return m.outputs[0]


# 바닥에 놓은 유리구. 뒤쪽 창의 격자가 구 안에서 뒤집히고 휘어 보인다
bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=1.3, location=(.8, -7.3, 1.3))
bpy.ops.object.shade_smooth()
bpy.context.object.data.materials.append(material('sphere', crystal))


# 벽의 작도선. 창의 격자를 벽으로 잇고 창을 둘러싸는 원을 그린다. 창에서 멀어지면 사라진다
def chalk(reach, strength):
    def build(n, l):
        geo, dist = n.new('ShaderNodeNewGeometry'), n.new('ShaderNodeVectorMath')
        dist.operation = 'DISTANCE'
        dist.inputs[1].default_value = (0, 0, SILL + N / 2)
        fade = n.new('ShaderNodeMapRange')
        fade.interpolation_type = 'SMOOTHSTEP'
        fade.inputs['From Min'].default_value, fade.inputs['From Max'].default_value = 3, reach
        fade.inputs['To Min'].default_value, fade.inputs['To Max'].default_value = strength, 0
        em, tr, mix = n.new('ShaderNodeEmission'), n.new('ShaderNodeBsdfTransparent'), n.new('ShaderNodeMixShader')
        em.inputs[0].default_value = rgb('#f3e6d2')
        em.inputs[1].default_value = .5
        l.new(geo.outputs['Position'], dist.inputs[0])
        l.new(dist.outputs['Value'], fade.inputs[0])
        l.new(fade.outputs[0], mix.inputs[0])
        l.new(tr.outputs[0], mix.inputs[1])
        l.new(em.outputs[0], mix.inputs[2])
        return mix.outputs[0]
    return build


line, ring = material('line', chalk(7.5, .55)), material('ring', chalk(60, .7))
FRONT, HALF, LONG = -T / 2 - .004, N / 2, 6
for k in range(N + 1):
    c = k - HALF
    for sign in (-1, 1):
        far = HALF + LONG / 2
        box((sign * far, FRONT, SILL + k), (LONG, .002, .018), line)
        if sign > 0:
            box((c, FRONT, SILL + HALF + far), (.018, .002, LONG), line)
        else:
            box((c, FRONT, SILL / 2), (.018, .002, SILL), line)
bpy.ops.mesh.primitive_torus_add(major_segments=256, minor_segments=8, major_radius=HALF * math.sqrt(2), minor_radius=.014,
                                 location=(0, FRONT, SILL + HALF), rotation=(math.pi / 2, 0, 0))
bpy.context.object.data.materials.append(ring)

# 해는 격자 뒤 오른쪽에 있다
sun = bpy.data.lights.new('sun', 'SUN')
sun.energy, sun.angle, sun.color = 34, math.radians(.35), (1, .9, .76)
so = bpy.data.objects.new('sun', sun)
scene.collection.objects.link(so)
direction = Vector((-.36, -1, -.78))
so.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()

# 하늘은 창 너머에만 있다. 창 앞쪽에서는 희미한 푸른빛만 들어온다
world = bpy.data.worlds.new('w')
scene.world = world
world.use_nodes = True
n, l = world.node_tree.nodes, world.node_tree.links
tc, sep, ramp = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeValToRGB')
l.new(tc.outputs['Generated'], sep.inputs[0])
l.new(sep.outputs['Y'], ramp.inputs[0])
lo, hi = ramp.color_ramp.elements
lo.position, lo.color = 0, (.012, .020, .046, 1)
hi.position, hi.color = .05, (1, .93, .82, 1)
l.new(ramp.outputs[0], n['Background'].inputs[0])
n['Background'].inputs[1].default_value = 2.2

cam = bpy.data.cameras.new('cam')
co = bpy.data.objects.new('cam', cam)
scene.collection.objects.link(co)
co.location = (-3.2, -22, 6.6)
co.rotation_euler = (Vector((-1.1, 0, 2.3)) - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.sensor_fit, cam.sensor_width, cam.lens = 'HORIZONTAL', 36, 60
cam.shift_x, cam.shift_y = -.04, .12
scene.camera = co

scene.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
try:
    prefs.compute_device_type = 'METAL'
    prefs.get_devices()
    for d in prefs.devices:
        d.use = True
    scene.cycles.device = 'GPU'
except Exception as ex:
    print('CPU', ex)
scene.cycles.samples = samples
scene.cycles.use_denoising = True
scene.cycles.transparent_max_bounces = 16
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Punchy'
scene.render.resolution_x, scene.render.resolution_y = 1054, 1492
scene.render.resolution_percentage = scale
scene.render.filepath = out
bpy.ops.render.render(write_still=True)
