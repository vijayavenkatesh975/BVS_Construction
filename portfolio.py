import json,sys
sys.path.insert(0,'.local')
from pathlib import Path
import qrcode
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
for n,i in enumerate([2,3,4,4,5,6,7,8,10,11,18,12,13,14,16,17],1):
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
  if n==4:
   for y in [85,101,117,133]:rect(178,y,54,16,'#bd8153')
   note(216,119,'Plinth wall',95)
 elif i==18:
  for k in range(10):rect(36+21*k,190-16*k,21,16+16*k)
  line(36,159,244,5)
  note(181,92,'Stair flight',67);note(209,33,'Handrail',29)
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
 Path(f'public/detail{n}.svg').write_text(''.join(a)+'</svg>')

labels={
 "Column neck": "தூண் அடிப்பகுதி",
 "Conduit": "மின் குழாய்",
 "Curing cover": "ஈரப்போர்வை",
 "Fill layers": "மண் அடுக்கு",
 "Finish coat": "மேல்பூச்சு",
 "Floor line": "தரை மட்டம்",
 "Footing": "அடிப்பாதம்",
 "Ground level": "நில மட்டம்",
 "Handrail": "கைப்பிடி",
 "Lintel": "மேல் விட்டம்",
 "Masonry": "சுவர்",
 "Membrane": "நீர்த்தடுப்பு",
 "PCC bed": "PCC படுக்கை",
 "Parapet": "சுற்றுச் சுவர்",
 "Pit base": "குழி அடிப்பகுதி",
 "Plaster": "சுவர் பூச்சு",
 "Plinth beam": "இணைப்பு விட்டம்",
 "Plinth wall": "அடிச்சுவர்",
 "Primer": "அடிப்பூச்சு",
 "Roof slab": "கூரைத் தளம்",
 "Shuttering": "அச்சு",
 "Sill": "சன்னல் அடி",
 "Stair flight": "படிகள்",
 "Starter steel": "தொடக்கக் கம்பி",
 "Steel": "கம்பி",
 "Steel mesh": "கம்பி வலை",
 "Switch box": "சுவிட்ச் பெட்டி",
 "Ties": "கட்டுகள்",
 "Upturn": "மேல் வளைவு",
 "Vertical bars": "நெடுங்கம்பி",
 "Water pipe": "நீர்க் குழாய்"
}
for i in range(1,17):
 svg=Path(f'public/detail{i}.svg').read_text().replace('Helvetica','Nirmala UI, sans-serif').replace('font-size="15"','font-size="12"')
 for key,value in labels.items():svg=svg.replace('>'+key+'<','>'+value+'<')
 Path(f'public/ta{i}.svg').write_text(svg,encoding='utf8')
c=json.loads(Path('src/company.json').read_text(encoding='utf8'))
phone=c['phone'].replace(' ','')
url=c['url']
for name,target in dict(wa='https://wa.me/'+phone[1:],website=url+'/',card=url+'/card/',guide=url+'/BVS.pdf').items():
 qrcode.make(target).save('public/'+name+'.png')
Path('public/BVS.vcf').write_bytes(('\r\n'.join(['BEGIN:VCARD','VERSION:3.0','N:'+c['builder']+';;;;','FN:'+c['builder'],'ORG:'+c['brand'],'TEL;TYPE=CELL:'+phone,'URL:'+url,'END:VCARD',''])).encode())

