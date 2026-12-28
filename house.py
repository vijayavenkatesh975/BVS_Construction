"""Generate the same oblique projection at every stage, in drawing order."""
from pathlib import Path
from random import Random
out=Path('public')
out.mkdir(exist_ok=True)
ink='#273944'
rust='#ad6036'
white='#fffdf3'
def pt(x,y,z):
 tilt=[.85,.65,.56,.54,.52,.33,.40,.42,.62,.58,.45,.48,.4,.34,.3,.46][stage-1]
 angle=[.55,.69,.74,.7,.7,.58,.52,.57,.75,.74,.80,.75,.45,.52,.59,.74][stage-1]
 return f'{370+(x-185)-(y-110)*angle:.1f},{(300 if stage<6 else 350)+(x-185)*tilt*.55+(y-110)*tilt-z:.1f}'
def poly(points,c,stroke='#39474b',w=.65):
 a.append(f'<polygon points="{" ".join(pt(*p) for p in points)}" fill="{c}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round"/>')
def box(x,y,z,b,d,h,c='#eee9db',side='#b4afa2',top=white):
 X,Y,Z=x+b,y+d,z+h
 poly([(X,y,z),(X,Y,z),(X,Y,Z),(X,y,Z)],side)
 poly([(x,Y,z),(X,Y,z),(X,Y,Z),(x,Y,Z)],c)
 poly([(x,y,Z),(x,Y,Z),(X,Y,Z),(X,y,Z)],top)
def line(p,q,c=ink,w=1):
 poly([p,q],c,c,w)
def glass(x,w,z,h):
 box(x,222,z,w,3,h,ink,ink)
 for i in range(3):
  u=x+4+i*(w-5)/3
  box(u,225,z+4,(w-13)/3,1,h-8,'url(#glass)',ink)
  line((u+3,227,z+6),(u+3,227,z+h-6),'#c3cdc7',1)
 box(x-3,222,z-3,w+6,9,4)
def plant(x,y,h):
 r=Random(x)
 X,Y=map(float,pt(x,y,0).split(','))
 a.append(f'<path d="M{X} {Y}l3 -{h}" stroke="#594737" stroke-width="4"/>')
 for i in range(150):
  u,v=r.uniform(-.25,.25),r.uniform(-.34,.34)
  if (u/.25)**2+(v/.34)**2>1:continue
  a.append(f'<ellipse cx="{X+h*u:.1f}" cy="{Y-h*(.78+v):.1f}" rx="{h*.071}" ry="{h*.057}" fill="{r.choice(["#4c6050","#79855d","#a2a273","#384f43"])}" opacity=".87"/>')
for stage,s in enumerate([2,3,4,4,5,6,7,9,10,11,11,12,13,14,16,17],1):
 a=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -45 780 665"><defs><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#152a34"/><stop offset=".52" stop-color="#607780"/><stop offset=".53" stop-color="#455e68"/><stop offset="1" stop-color="#203440"/></linearGradient></defs>']
 for x in range(-50,451,50):line((x,-75,0),(x,370,0),'#948c79',.55)
 for y in range(-50,351,50):line((-85,y,0),(500,y,0),'#948c79',.55)
 box(-34,-26,-54,460,325,54,'#b39675','#94795c','#ded4bc' if s<17 else '#a7ac83')
 for z in [-41,-32,-13]:line((-34,299,z),(426,299,z),'#85684d',.6)
 for i in range(30):
  x=-24+i*14
  line((x,299,-51),(x+9,299,-42),'#977452',.7)
 if s==17:plant(-22,215,152)
 grid=[(x,y) for y in (0,200) for x in (0,159,352)]
 if stage==1:
  for x,y in grid:box(x,y,0,3,3,23,rust)
  for y in [0,200]:line((0,y,13),(352,y,13),rust,2)
  for x in [0,159,352]:line((x,0,13),(x,200,13),rust,2)
 if 2<=s<=4:
  for x,y in grid:
   box(x-20,y-20,0,57,57,0,'#84684d','#745139','#674931')
   for k in range(5,26,5):line((x-20+k,y+37,0),(x-20+k,y-20+k,0),'#936f4d',1)
   if s>=3:
    box(x-16,y-16,-32,50,50,6)
    box(x-12,y-12,-26,42,42,20,'#999690')
    for k in range(-9,30,6):
     line((x+k,y-11,-5),(x+k,y+30,-5),rust,2)
     line((x-11,y+k,-5),(x+30,y+k,-5),rust,2)
    for i in [2,15]:
     for j in [2,15]:line((x+i,y+j,-5),(x+i,y+j,42),ink,2)
    if s==4:box(x,y,-5,18,18,33)
 if s>=5:
  for z in range(0,24,6):box(0,0,z,370,220,6,'#c29b70','#af865c','#bb9265')
 if stage==4:
  for z in (0,7,14):
   box(0,204,z,370,16,7,rust)
   box(352,0,z,18,204,7,rust,rust)
 if s==4:
  for y in [0,200]:box(0,y,15,370,20,15)
  for x in [0,159,352]:box(x,0,15,18,220,15)
 if s>=5:box(-5,-5,24,380,231,9,'#d6d0c2','#837e74','#ede7da' if s>5 else '#cba47c')
 if 6<=s<14:
  for x,y in grid:
   if s==6 and y and x<350:
    for i in [2,15]:
     for j in [2,15]:line((x+i,y+j,33),(x+i,y+j,203),ink,2)
    for k in range(40,203,12):box(x,y,k,18,18,1,rust)
    if x:box(x-2,y-2,33,22,22,114,'#be8952')
   else:box(x,y,33,18,18,156)
 if 7<=s<=12:
  for j in range(6 if s==7 else 16 if s==8 else 19):
   z=33+j*8
   for y in range(0,200,24):
    if 6<=j<15 and y in (48,72,144,168):continue
    box(358,y,z,12,23,7.7,rust,'#985e43')
   for l,r in [(18,159),(177,352)]:
    for x in range(l,r,20):
     if (l==18 and 58<=x<119 or l==177 and 197<=x<318 and j>=6) and j<15:continue
     box(x,206,z,min(20,r-x),14,7.7,'#be704a' if (x+j)%3 else '#ce815d')
  if s>=8:box(0,204,153,370,18,9)
 if s>=14:
  box(0,0,33,370,220,155,'#ede6d6' if s<16 else white,'#b0aca1')
  for y in [42,132]:
   poly([(370,y,78),(370,y+51,78),(370,y+51,157),(370,y,157)],'url(#glass)')
   for k in range(y,y+51,10):line((370,k,78),(370,k,157),ink,2)
  box(29,220,33,117,2,151,'#95603e')
  for x in range(32,146,5):line((x,223,33),(x,223,184),'#59391f',1.6)
  box(58,223,33,62,3,121,ink)
  if s>=15:
   glass(197,121,78,79)
   box(64,226,34,50,2,114,'#b07143')
   line((104,229,73),(104,229,101),white,3)
   for i in range(4):box(18+i*3,224,8*i,137-i*6,68-i*14,8)
  else:box(197,220,78,121,3,79,ink)
  if s>=16:
   box(175,220,63,171,24,11,ink)
   box(175,220,74,10,24,98,ink)
   box(336,220,74,10,24,98,ink)
   box(175,220,172,171,24,10,ink)
   for x in range(301,336,6):box(x,238,74,3,4,98,rust)
   box(0,220,33,14,48,151)
   box(0,220,177,160,48,12)
 if s==10:
  for x in range(20,370,44):box(x,229,30,5,5,157,rust)
  box(-9,-9,185,388,245,6,rust,rust,'#dbac75')
  for x in range(0,375,11):line((x,0,194),(x,234,194))
  for y in range(0,235,11):line((0,y,194),(370,y,194))
 if s>=11:box(-11,-12,185,392,248,14,white,'#b5b1a7','#bdb9ad')
 if s>=12:
  for y in [-5,223]:box(-5,y,199,380,8,24)
  for x in [-5,367]:box(x,3,199,8,220,24)
 if s==13:
  for x,c in [(73,'#bb4718'),(245,'#00689a')]:
   for p,q in [((x,214,32),(x,214,176)),((x,214,176),(x+68,214,176)),((x+68,214,176),(x+68,214,100))]:line(p,q,c,5)
   box(x+62,211,92,12,7,13,c)
 if stage>=11:
  for i in range(16):box(373,210-i*14,0,44,14,12*(i+1),"#d5d0c4","#aba799")
  line((417,224,47),(417,0,239),ink,3)
  for i in range(0,16,3):line((417,224-i*14,12*i),(417,224-i*14,47+12*i),ink,2)
 if s==17:
  for x in [184,216,254,294,340,388]:plant(x,269,30+x%24)
  plant(348,268,65)
  for y in [242,274]:plant(-12,y,48)
 if s==17:
  import re
  wire=re.sub('fill="[^\"]*"','fill="none"', ''.join(a))
  (out/'blueprint.svg').write_text(wire+'</svg>')
 (out/f'house{stage}.svg').write_text(''.join(a)+'</svg>')

