# -*- coding: utf-8 -*-
# 从 ui/logo3.png（项目总 LOGO）派生 PWA 图标（暖纸底 #997f6c）
from PIL import Image
import os

ROOT = r'F:\ai\zhuoyou'
SRC = os.path.join(ROOT, 'ui', 'logo3.png')
OUT = os.path.join(ROOT, 'pwa', 'icons')
os.makedirs(OUT, exist_ok=True)
BG = (0x99, 0x7F, 0x6C, 255)
# 内容占比（实测主体像素占画布面积）：普通档约 0.97，只留 1～3px 安全边；
# maskable 档约 0.88（含 799×809 宽高比），落在 0.86～0.90 安全区内，主体不被裁切
NORMAL_RATIO = 0.99
MASKABLE_RATIO = 0.945

def make(size, icon_ratio, name):
    canvas = Image.new('RGBA', (size, size), BG)
    ic = Image.open(SRC).convert('RGBA')
    # 裁到内容包围盒后居中，保比例缩放
    bbox = ic.getbbox()
    ic = ic.crop(bbox)
    target = int(round(size * icon_ratio))
    scale = target / max(ic.size)
    w, h = int(round(ic.width * scale)), int(round(ic.height * scale))
    ic = ic.resize((w, h), Image.LANCZOS)
    canvas.alpha_composite(ic, ((size - w) // 2, (size - h) // 2))
    out = os.path.join(OUT, name)
    canvas.convert('RGB').save(out, 'PNG', optimize=True)
    print(name, size, icon_ratio, os.path.getsize(out))

make(180, NORMAL_RATIO, 'apple-touch-icon-180.png')
make(192, NORMAL_RATIO, 'icon-192.png')
make(512, NORMAL_RATIO, 'icon-512.png')
make(512, MASKABLE_RATIO, 'icon-maskable-512.png')
