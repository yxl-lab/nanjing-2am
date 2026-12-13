"""Blender 5.3.1 逐镜输出设置。请在单镜头工程里运行。脚本只调整内存里的参数，不自动渲染或覆盖文件。"""
import bpy, json
from pathlib import Path
q={"default": [1920, 5, 2], "13": [1920, 7, 3], "21": [1920, 5, 2], "05": [1920, 5, 2], "09": [1920, 6, 2], "24": [1920, 6, 2], "27": [1920, 7, 3], "32": [1920, 6, 2], "15": [1920, 8, 2], "07": [1920, 8, 2], "30": [1920, 7, 3], "14": [1920, 6, 3], "25": [1920, 6, 3], "02": [1920, 6, 3], "12": [1920, 6, 3], "28": [1920, 6, 3], "26": [1920, 6, 3]}
s=bpy.context.scene
source=Path(bpy.data.filepath)
k=source.stem
if k not in [f"{i:02}" for i in range(1,35)] or s.camera is None:
 raise RuntimeError("请先打开镜头工程目录里编号 01 至 34 的单镜头 .blend 文件。")
w,spp,bounces=q.get(k,q['default'])
r=s.render
r.resolution_x=w
r.resolution_y=816
r.resolution_percentage=100
r.use_sequencer=False
r.use_persistent_data=True
r.fps=24
r.fps_base=1
r.film_transparent=False
r.engine='CYCLES'
c=s.cycles
c.samples=spp
c.use_denoising=True
c.use_adaptive_sampling=False
c.max_bounces=bounces
c.diffuse_bounces=1
c.glossy_bounces=2
c.transmission_bounces=3
c.transparent_max_bounces=6
c.use_light_tree=True
c.sample_clamp_indirect=2.5
c.use_animated_seed=False
c.denoiser='OPENIMAGEDENOISE'
c.denoising_input_passes='RGB_ALBEDO_NORMAL'
c.denoising_prefilter='FAST'
if hasattr(c,'denoising_use_gpu'):c.denoising_use_gpu=True
if hasattr(c,'denoising_quality'):c.denoising_quality='BALANCED'
pref=bpy.context.preferences.addons['cycles'].preferences
c.device='GPU' if pref.compute_device_type!='NONE' else 'CPU'
r.image_settings.media_type='IMAGE'
r.image_settings.file_format='JPEG'
r.image_settings.color_mode='RGB'
r.image_settings.quality=98
r.filepath=f'//../重渲/{k}/f'
r.use_overwrite=False
r.use_placeholder=False
print('已应用渲染参数', k, spp,'采样',r.filepath)
