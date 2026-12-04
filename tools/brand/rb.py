# The RB mark as SVG, traced from the brand logo (200x200 space, circle centre ~100,100).
STEM=[(46,31),(46,131),(61,116),(61,50)]
BODY=[(48.4,28.5),(63.2,47.9),(89.8,48),(94.2,56.6),(90.2,67),(63.9,67.2),(63.2,85.4),(89.6,87.1),(94.8,94.9),(94.9,176.6),(147.2,176.9),(158.8,148.1),(151.9,130.5),(158.8,111),(147.8,83),(108.8,82.5),(112.6,103.4),(138.1,103.6),(142.1,110.9),(138.4,120),(110.2,120),(109.9,90.8),(101.6,76.2),(110.1,55.4),(98.8,28.9)]
HOLE=[(110,139.2),(138.1,139.2),(142,147.9),(138.2,156),(110,156)]
def P(pts): return 'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+' Z'
def svg(size, color, ring=True, bg=None, mark_scale=1.0, ring_w=3.2):
    s=mark_scale
    g=f'<g transform="translate(100 100) scale({s}) translate(-102 -102.7)"><path fill="{color}" fill-rule="evenodd" d="{P(STEM)} {P(BODY)} {P(HOLE)}"/></g>'
    r=f'<circle cx="100" cy="100" r="{93*s:.1f}" fill="none" stroke="{color}" stroke-width="{ring_w*s:.2f}"/>' if ring else ''
    b=f'<rect width="200" height="200" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 200 200">{b}{r}{g}</svg>'
if __name__=='__main__':
    open('test.svg','w').write(svg(600,'#1E90D2',bg='#131A26',mark_scale=0.72))
