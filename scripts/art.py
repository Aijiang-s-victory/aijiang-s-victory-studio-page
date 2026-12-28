"""Use the local image_gen skill with illustration briefs for this site."""
import sys
from pathlib import Path
from urllib.error import HTTPError

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'skills/image_gen/scripts'))
import generate_images as generator

generator.KINDS.update({
    "mascot": "原创二次元手游人物立绘素材。只画指定的一幅作品。",
    "wordmark": "日式休闲游戏手绘美术字标设计。只画一组独立字标。",
    "scenery": "精心手绘的日系二次元游戏场景背景原画。",
})
generator.CONSTRAINT = "不要真人照片、水印、签名、边框或多余文字。"
if __name__ == '__main__':
    try:
        generator.main()
    except HTTPError as error:
        sys.exit(f'HTTP {error.code} {error.reason}')
    except (OSError, generator.Problem) as error:
        sys.exit(str(error))
