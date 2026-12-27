import json,sys
sys.path.insert(0,'.local')
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.graphics import renderPDF
from svglib.svglib import svg2rlg
import qrcode,pymupdf
stages=json.loads(Path('src/stages.json').read_text(encoding='utf8'))
navy='#192f40'
bronze='#a0522b'
blue='#197a99'
def rect(x,y,w,h,c='#d4c7b1'):
 a.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" stroke="{navy}" stroke-width="1.6" fill="{c}"/>')
def line(x,y,X,Y,c=navy,w=2):
 a.append(f'<line x1="{x}" y1="{y}" x2="{X}" y2="{Y}" stroke="{c}" stroke-width="{w}"/>')
def note(x,y,t,Y):
 line(x,y,308,Y,bronze,1)
 a.append(f'<circle cx="{x}" cy="{y}" r="3" fill="{bronze}"/><text x="318" y="{Y+5}" font-family="Helvetica" font-size="15" fill="{navy}">{t}</text>')
for i in range(1,18):
 a=['<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">']
 line(20,206,281,206)
 for x in range(20,274,9):line(x,216,x+8,208,navy,.8)
 if i==1:
  for x in [60,234]:rect(x,74,7,132)
  line(42,94,267,94,bronze)
  note(160,94,'Setting-out line',60);note(237,132,'Survey stake',166)
 elif i<=5:
  rect(23,77,48,129);rect(233,77,48,129)
  if i>=3:
   rect(85,189,134,17);rect(94,150,116,39,'#a1b0b6');rect(130,45,44,105)
   for x in [140,164]:line(x,30,x,179,bronze,3)
   line(101,179,204,179,bronze,3)
  if i>=4:rect(47,47,215,32,'#93a8b3')
  if i==5:
   for y in range(80,150,14):rect(72,y,57,14,'#ebcca2');rect(175,y,57,14,'#ebcca2')
  if i==2:note(255,77,'Ground level',44);note(150,206,'Pit base',164)
  elif i==3:note(164,66,'Starter steel',37);note(199,161,'Footing',106);note(191,179,'Steel',154);note(209,199,'PCC bed',207)
  else:note(221,64,'Plinth beam',47);note(194 if i==5 else 154,114,'Fill layers' if i==5 else 'Column neck',130);note(201,171,'Footing',186)
 elif i==6:
  for x in [87,201]:rect(x,76,15,130,'#cb9267')
  for x in [112,137,162,187]:line(x,20,x,206,bronze,4)
  for y in range(34,203,21):rect(105,y,88,4,navy)
  note(187,25,'Vertical bars',25);note(161,58,'Ties',80);note(214,126,'Shuttering',164)
 elif i in [10,11,12]:
  rect(30,126,237,42,'#b7c2c6')
  if i==12:
   rect(39,28,38,98);line(82,67,82,121,blue,5);line(82,121,262,121,blue,5)
   note(59,46,'Parapet',31);note(82,88,'Upturn',78);note(209,121,'Membrane',124);note(234,156,'Roof slab',182)
  else:
   rect(24,168,249,9,'#cd8555')
   for x in [55,231]:rect(x,177,8,29)
   for y in [136,158]:
    line(41,y,256,y,bronze,3)
    for x in range(48,257,18):rect(x,y-3,6,6,navy)
   if i==11:line(31,121,267,121,blue,6);note(91,121,'Curing cover',40)
   note(212,136,'Steel mesh',89);note(254,173,'Shuttering',167)
 elif i==13:
  rect(60,22,169,184,'#ece9df')
  line(71,35,209,35,bronze,4);line(209,35,209,130,bronze,4);rect(202,129,14,18)
  line(82,206,82,91,blue,5);line(82,91,141,91,blue,5)
  note(168,35,'Conduit',28);note(135,91,'Water pipe',79);note(214,140,'Switch box',164)
 elif i in [14,16]:
  for y in range(26,206,30):rect(65,y,106,30,'#d39368')
  rect(171,26,20,180);rect(191,26,7,180,'#fff');rect(198,26,4,180,blue)
  note(128,58,'Masonry',33);note(180,104,'Plaster',88);note(194,143,'Primer',140);note(201,182,'Finish coat',193)
 else:
  rect(36,55,224,151,'#f0eade');rect(58,92,56,114,'#bb8358');rect(146,92,89,68,'#aec6ce')
  for x in [175,205]:line(x,92,x,160)
  rect(139,160,104,6);rect(46,81,198,11)
  if i>=15:rect(25,46,246,11,navy);rect(40,28,214,18);rect(61,97,50,109,'#995531')
  note(223,84,'Lintel',55);note(230,163,'Sill',149);note(118,205,'Floor line',201)
 Path(f'public/detail{i}.svg').write_text(''.join(a)+'</svg>')
pdf='public/BVS.pdf'
c=Canvas(pdf,pagesize=(595,842));c.setTitle('BVS Construction | Residential guide')
def label(y,t,size=14,color=navy,b=False,x=48):
 font='Helvetica-Bold' if b else 'Helvetica'
 c.setFillColor(color);c.setFont(font,size)
 for l in simpleSplit(t,font,size,499):
  c.drawString(x,y,l);y-=size*1.44
 return y
def page(title,k):
 if c.getPageNumber()>1 or getattr(c,'started',False):c.showPage()
 c.started=True
 label(783,'BVS   /   CONSTRUCTION',13,navy,True)
 label(783,'%02d'%c.getPageNumber(),12,bronze,True,525)
 c.setStrokeColor(bronze);c.line(48,763,547,763)
 label(716,k.upper(),11,bronze,True);label(667,title,29,navy,True)
 label(39,'VIRUDHACHALAM    /    TAMIL NADU                                      CONCEPT GUIDE     +91 63840 16953',10)
def diagram(i,y):
 d=svg2rlg(f'public/detail{i}.svg')
 renderPDF.draw(d,c,56,y)
page('BVS Construction','Residential construction   /   Illustrated portfolio')
label(603,'From site survey to handover',21);diagram(17,299)
label(237,'Balu   /   25+ years of experience',18,bronze,True)
label(181,'Concept illustrations for discussion. No completed projects are depicted.')
page('Building with Balu','01   /   Services')
label(596,'Balu brings 25+ years of experience to conversations about your home. Full residential construction is available in Virudhachalam and surrounding areas, Tamil Nadu.')
label(474,'Consultancy',19,bronze,True)
label(435,'Ask about planning, materials, structural-work coordination, supervision and renovation guidance. Confirm scope and availability for your site directly with Balu.')
label(300,'Before work begins',19,bronze,True)
label(263,'This sequence is educational. Site conditions, soils, methods and approved drawings determine the actual order. All dimensions, grades, depths, steel schedules, spacing and structural decisions need project-specific approval from a qualified engineer. These diagrams are not permit drawings.')
page('The construction process','02   /   Field guide')
for j,s in enumerate(stages):label(605-j*31,f'{j+1:02}    /    '+s[0])
for i,(t,d,q,key) in enumerate(stages,1):
 page(t,f'Stage {i:02}   /   17')
 label(602,d);diagram(i,286)
 label(268,'FIG %02d    /    '%i+key+'    /    Schematic only',11,bronze,True)
 label(205,'SITE CHECK',12,bronze,True);label(171,q)
page('Materials & site records','Checklist')
for j,(t,d) in enumerate([('Steel and concrete','Compare delivery records and batch details with approved specifications. Keep test and curing records.'),('Masonry and finishes','Agree samples, confirm storage and inspect incoming units for visible damage.'),('Services and waterproofing','Collect pipe, wiring and terrace test records before concealment. Retain photographs of routes.'),('Handover','Record open items with owners and dates. Confirm final documents, warranties where applicable and keys.')]):
 label(600-j*134,t,17,bronze,True);label(563-j*134,d)
page('Prepare for a consultation','Contact   /   Balu')
label(604,'1   Gather your site location, dimensions, area and any survey or floor plans.')
label(523,'2   Note the home type, rooms, floors, budget, priorities and preferred start date.')
label(440,'3   Share your brief on WhatsApp. Attach plans in the chat. Discuss the scope, site constraints and next steps with Balu.')
code=qrcode.QRCode();code.add_data('https://wa.me/916384016953');code.make();qr=code.get_matrix()
c.setFillColor(navy)
for y,row in enumerate(qr):
 for x,on in enumerate(row):
  if on:c.rect(42+x*4,320-y*4,4,4,stroke=0,fill=1)
label(255,'+91 63840 16953',19,navy,True,222);label(223,'wa.me/916384016953',14,bronze,False,222)
c.save()
doc=pymupdf.open(pdf)
assert len(doc)==22
Path('.test').mkdir(exist_ok=True)
for i,p in enumerate(doc):
 assert all(w[0]>12 and w[2]<585 and w[1]>15 and w[3]<825 for w in p.get_text('words'))
 if 3<=i<20:assert stages[i-3][0] in p.get_text() and len(p.get_drawings())>20
 p.get_pixmap(matrix=pymupdf.Matrix(.8,.8)).save(f'.test/{i}.png')

