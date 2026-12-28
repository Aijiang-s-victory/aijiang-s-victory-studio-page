"""Run with fonttools[woff] and Resource Han Rounded CN .ttf files in .work."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

chars = ''.join(file.read_text(encoding='utf-8') for file in
                [Path('index.html'), *Path('src').glob('*.ts')])
for weight in ('Heavy', 'Medium'):
    font=TTFont(f'.work/ResourceHanRoundedCN-{weight}.ttf')
    options=subset.Options()
    options.name_IDs=['*']
    sub=subset.Subsetter(options=options)
    sub.populate(text=chars)
    sub.subset(font)
    font.flavor='woff2'
    font.save('public/rounded-'+weight.lower()+'.woff2')
