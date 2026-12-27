"""Refresh media digests and render the English landing page from index.html."""
from hashlib import sha256
from html import escape, unescape
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
MEDIA = re.compile(r'(?<![\w.-])([\w.-]+\.(?:jpg|png|webp|svg))\?v=([a-f0-9]{12})(?!\w)')
checksums = {}

def refresh(match):
    filename = match[1]
    if filename not in checksums:
        checksums[filename] = sha256((ROOT / filename).read_bytes()).hexdigest()[:12]
    return filename + '?v=' + checksums[filename]

def english(page):
    # Preserve the source language for immediate switching in either direction.
    def translate(m):
        return m[1]+' data-zh="'+escape(unescape(m[3]))+'">'+m[2]
    page, count = re.subn(r'( data-en="([^"]+)"[^<>]*)>([^<]*)',translate,page)
    assert count == page.count(' data-en=')
    page = re.sub(r' alt="([^"]*)" data-alt-en="([^"]*)"',r' alt="\2" data-alt-zh="\1" data-alt-en="\2"',page)
    title = re.search(r'<title>([^<]+)</title>',page)[1]
    page = page.replace('<html lang="zh-CN"', '<html lang="en" data-title-zh="'+title+'"')
    page = page.replace('<title>'+title+'</title>','<title>Zhiyu Zhang · Synthetic Biology and Metabolic Engineering | UCAS</title>')
    desc = 'Zhiyu Zhang is a master’s student at the University of Chinese Academy of Sciences. His research focuses on astaxanthin production in E. coli, enzyme assembly and fermentation scale-up.'
    page = re.sub(r'(<meta name="description") content="([^"]*)"',r'\1 data-zh="\2" content="'+desc+'"',page)
    page = re.sub(r'(<meta property="og:description" content=")[^"]*',r'\1'+desc,page)
    page = page.replace('content="Zhiyu Zhang · 张志宇"','content="Zhiyu Zhang · Synthetic Biology and Metabolic Engineering"')
    page = page.replace('content="张志宇 Zhiyu Zhang · 个人主页"','content="Zhiyu Zhang’s profile card with QR code"')
    page = page.replace('https://realzzy1.github.io/"','https://realzzy1.github.io/en/"')
    for code in ('zh-CN','x-default'):
        prefix = 'hreflang="'+code+'" href="https://realzzy1.github.io/'
        page = page.replace(prefix+'en/"',prefix+'"')
    page = page.replace('>realzzy1.github.io</a>', '>realzzy1.github.io/en/</a>')
    page = page.replace('og:locale:alternate" content="en_US','og:locale:alternate" content="zh_CN').replace('og:locale" content="zh_CN','og:locale" content="en_US')
    page = page.replace('/profile.jpg?', '/profile-en.jpg?').replace('/zhiyu-zhang-cn.pdf?', '/zhiyu-zhang-en.pdf?').replace('/zhiyu-zhang.vcf?', '/zhiyu-zhang-en.vcf?')
    page = page.replace('张志宇-科研简历.pdf','Zhiyu-Zhang-CV.pdf').replace('download="Zhiyu-Zhang.jpg"', 'download="Zhiyu-Zhang-EN.jpg"')
    page = page.replace('data-lang="zh" aria-pressed="true"', 'data-lang="zh" aria-pressed="false"').replace('data-lang="en" aria-pressed="false"', 'data-lang="en" aria-pressed="true"')
    page = page.replace('"name":"张志宇","alternateName":"Zhiyu Zhang"', '"name":"Zhiyu Zhang","alternateName":"张志宇"').replace('"name":"中国科学院大学"', '"name":"University of Chinese Academy of Sciences"')
    page = page.replace('alt="虾青素细胞工厂概念图，一株橙红色的大肠杆菌"', 'alt="An orange-red E. coli cell illustrating microbial astaxanthin production"')
    for zh,en in [('菜单','Menu'),('语言 / Language','Language'),('导航','Main navigation'),('暂停动效','Pause animation'),('上一张','Previous image'),('下一张','Next image'),('关闭','Close'),('复制邮箱','Copy email address'),('放大','Zoom in'),('比较指标','Compare measurements')]:
        page = page.replace('aria-label="'+zh+'"','aria-label="'+en+'"')
    page = re.sub('(<div id="measure">)[^<]*',r'\1Astaxanthin titer · mg/L',page)
    return re.sub('(<small id="reading">)[^<]*',r'\1The single-scaffold strain produced 2.13 mg more per liter.',page)

if __name__ == '__main__':
    files = {name:MEDIA.sub(refresh,(ROOT/name).read_text(encoding='utf8')) for name in ['index.html','style.css']}
    files['en.html'] = english(files['index.html']).replace('layout: null\n---','layout: null\npermalink: /en/\n---',1)
    for name, text in files.items():
        p = ROOT / name
        if not p.exists() or p.read_text(encoding='utf8') != text:
            p.parent.mkdir(exist_ok=True)
            p.write_text(text,encoding='utf8')
            print('Updated',name)
    print('Media checked:',len(checksums))
