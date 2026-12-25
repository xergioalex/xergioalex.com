"""Small drawing kit for the diagrams of a post: real text, exact positions, both languages.

    from diagram import D, dark
    d = D(dark(hot='#D9A441'), 'Title', 'Description for screen readers')
    d.box(...); d.arrow(...); d.text(...); d.wrap(...)
    d.save('public/images/blog/posts/{slug}/{name}-en')   # writes the WebP

The canvas is 1600x900 and no letter is smaller than 30, so it reads on a phone.
"""
import subprocess
from html import escape
W,H=1600,900
SANS="Inter, 'Noto Sans', 'Liberation Sans', Arial, sans-serif"
MONO="'JetBrains Mono', 'JetBrainsMono Nerd Font', 'Liberation Mono', monospace"
class D:
    def __init__(s,theme,title,desc):
        s.t=theme; s.o=[]; s.title=title; s.desc=desc
        s.ink=theme['ink']; s.hot=theme['hot']; s.cy='#5CC8D7'; s.bg=theme['bg']; s.dim=theme['dim']; s.pan=theme['pan']
        s.text(80,112,title,54,weight=700)
    def text(s,x,y,t,size=32,anchor='start',fill=None,weight=400,mono=False,strike=False):
        assert size>=30,(t,size)
        s.o.append(f'<text x="{x:g}" y="{y:g}" font-size="{size}" text-anchor="{anchor}" fill="{fill or s.ink}" font-weight="{weight}" font-family="{MONO if mono else SANS}"{" text-decoration=\"line-through\"" if strike else ""}>{escape(t)}</text>')
    def wrap(s,x,y,t,w,size=32,lh=1.28,valign='top',**k):
        cw=(0.61 if k.get('mono') else (0.56 if k.get('weight',400)>=600 else 0.525))*size
        lines=[];cur=''
        for word in t.split(' '):
            n=(cur+' '+word).strip()
            if len(n)*cw>w and cur: lines.append(cur);cur=word
            else: cur=n
        lines.append(cur)
        if valign=='mid': y-= (len(lines)-1)*size*lh/2
        if valign=='bot': y-= (len(lines)-1)*size*lh
        for i,l in enumerate(lines): s.text(x,y+i*size*lh,l,size,**k)
        return y+len(lines)*size*lh
    def box(s,x,y,w,h,stroke=None,dash=False,fill=None,r=18,sw=3):
        s.o.append(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r}" fill="{fill or s.pan}" stroke="{stroke or s.dim}" stroke-width="{sw}"{" stroke-dasharray=\"14 10\"" if dash else ""}/>')
    def circ(s,x,y,r,stroke=None,fill='none',sw=4,dash=False):
        s.o.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" stroke="{stroke or s.ink}" stroke-width="{sw}"{" stroke-dasharray=\"10 8\"" if dash else ""}/>')
    def path(s,d,stroke=None,sw=4,dash=False,fill='none'):
        s.o.append(f'<path d="{d}" fill="{fill}" stroke="{stroke or s.ink}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"{" stroke-dasharray=\"4 14\"" if dash else ""}/>')
    def arrow(s,x1,y1,x2,y2,color=None,dash=False,sw=5,head=16):
        import math
        a=math.atan2(y2-y1,x2-x1); c=color or s.ink
        s.path(f'M{x1:g} {y1:g}L{x2-head*.7*math.cos(a):g} {y2-head*.7*math.sin(a):g}',c,sw,dash)
        p=[(x2+head*math.cos(a+d)*(-1),y2+head*math.sin(a+d)*(-1)) for d in(-.5,.5)]
        s.o.append(f'<path d="M{x2:g} {y2:g}L{p[0][0]:.1f} {p[0][1]:.1f}L{p[1][0]:.1f} {p[1][1]:.1f}Z" fill="{c}" stroke="{c}" stroke-width="3" stroke-linejoin="round"/>')
    def cross(s,x,y,r,color=None,sw=10):
        s.path(f'M{x-r:g} {y-r:g}L{x+r:g} {y+r:g}M{x+r:g} {y-r:g}L{x-r:g} {y+r:g}',color or s.hot,sw)
    def person(s,x,y,k=1,c=None):
        s.circ(x,y-34*k,17*k,c); s.path(f'M{x-30*k:g} {y+28*k:g}q0 {-40*k:g} {30*k:g} {-40*k:g}t{30*k:g} {40*k:g}',c)
    def guitar(s,x,y,k=1,c=None,ghost=False):
        c=c or s.hot
        q=lambda d,**a: s.o.append(f'<path d="{d}" transform="translate({x:g} {y:g}) rotate(28) scale({k})" fill="none" stroke="{c}" stroke-width="{5/k:.1f}" stroke-linecap="round" stroke-linejoin="round"{" stroke-dasharray=\"8 9\"" if ghost else ""}/>')
        q('M-9 -8C-34 -12 -36 16 -20 22C-48 32 -42 78 0 78C42 78 48 32 20 22C36 16 34 -12 9 -8M-6 0V-92M6 0V-92M-11 -92H11V-116H-11Z'); q('M-12 32a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M-14 58H14')
    def clock(s,x,y,r=17,c=None):
        s.circ(x,y,r,c or s.hot,sw=4); s.path(f'M{x:g} {y-r*.55:g}V{y:g}H{x+r*.45:g}',c or s.hot,4)
    def disk(s,x,y,w,h,c=None,dash=False):
        e=w*.16; da=' stroke-dasharray="14 10"' if dash else ''
        s.o.append(f'<path d="M{x-w/2:g} {y:g}v{h:g}a{w/2:g} {e:g} 0 0 0 {w:g} 0v{-h:g}" fill="{s.pan}" stroke="{c or s.ink}" stroke-width="4"{da}/><ellipse cx="{x:g}" cy="{y:g}" rx="{w/2:g}" ry="{e:g}" fill="{s.pan}" stroke="{c or s.ink}" stroke-width="4"{da}/>')
    def svg(s):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t d"><title id="t">{escape(s.title)}</title><desc id="d">{escape(s.desc)}</desc>'
          f'<rect class="paper" width="{W}" height="{H}" fill="{s.bg}"/>'+'\n'.join(s.o)+'</svg>\n')

    def save(s, path):
        """Writes the WebP that the post shows. It needs `sharp`, from the root of the repository."""
        code = "const c=[];process.stdin.on('data',d=>c.push(d)).on('end',()=>require('sharp')(Buffer.concat(c)).webp({quality:90}).toFile(process.argv[1]))"
        subprocess.run(['node', '-e', code, path + '.webp'], input=s.svg().encode(), check=True)

def dark(bg='#0B0A0D', ink='#F3E9D8', hot='#E8632F', dim='#6E6458', pan='#17131A'):
    return dict(bg=bg, ink=ink, hot=hot, dim=dim, pan=pan)
