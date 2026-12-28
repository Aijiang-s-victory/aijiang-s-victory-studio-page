from pathlib import Path
from PIL import Image, ImageOps
from PIL.Image import Resampling
out = Path("public/art")
out.mkdir(exist_ok=True, parents=True)
def export(name, src, width, quality=90):
    img = Image.open(src)
    if img.mode == "RGBA":
        alpha = img.getchannel('A').point(lambda x: 0 if x < 20 else x)
        img.putalpha(alpha)
        img = img.crop(alpha.getbbox())
    img.thumbnail((width,width*2), Resampling.LANCZOS)
    img.save(out/(name+".webp"), method=6,quality=quality)
    print(name,img.size)
    return img

def art(name,width,quality=90,suffix=''):
    return export(name+suffix, 'art/originals/'+name+'.png',width,quality)
ai = art('ai',1320,92)
art('ai',680,90,'-sm')
logo = art('victory',1120,95)
sky = art('sky',2400,89)
art('sky',1240,86,'-sm')
art('picnic',1200)
art('studio',1360)
export("game-title","docs/logo-title.png",960,94)
avatar=export("avatar","docs/logo.png",184,94)
avatar.thumbnail((96,96), Resampling.LANCZOS)
avatar.save('public/favicon.png')
card=ImageOps.fit(sky,(1200,630),method=Resampling.LANCZOS)
ai.thumbnail((610,600),Resampling.LANCZOS)
logo.thumbnail((574,280),Resampling.LANCZOS)
card.paste(ai,(632,30),ai)
card.paste(logo,(54,220),logo)
card.save("public/share.jpg",quality=91)
