# 爱酱大胜利游戏工作室

单页中文官网，使用 Vite、TypeScript、HTML / CSS。所有网页资源随站点托管，不需要数据库、外部字体服务或 API 密钥。

## 开发和部署

建议使用 Node.js 24 和 npm。在包含 package.json 的目录运行以下命令。

```sh
npm ci
npm run dev
```

用 `npm run build` 做类型检查并构建到 `dist/`。运行 `npm run preview` 在本地检查构建结果。

Vercel 可以从 Git 导入项目，根目录选包含 package.json 的目录。项目预设选 Vite，构建命令用 `npm run build`，输出目录为 `dist`。无需环境变量。

也可将精简源码包解压后在该目录使用 CLI。首次运行需登录并选择目标账号和项目。

```sh
npx vercel login
npx vercel
npx vercel --prod
```

第二条命令生成预览站点，确认预览后用第三条发布。首次绑定正式域名后，可将 index.html 的 og:image 设为正式域名下 /share.jpg 的完整 HTTPS 地址，方便不同平台抓取分享卡片。

## 内容维护

- index.html 包含工作室介绍、游戏文案、开发状态与分享摘要。游戏资料来自 docs。游戏目前标注为开发中。
- src/main.ts 负责导航、移动菜单与默认关闭的音效。src/style.css 负责响应式布局与减少动态效果偏好。
- public/art/ 包含实际发布的压缩图。资源圆体 CN 来自 [Resource Han Rounded v0.990](https://github.com/CyanoHao/Resource-Han-Rounded/releases/tag/v0.990)，授权见 public/OFL.txt。网站只打包使用到的字形，新增文字可用系统字体回退。

## 本地美术工作流

下列内容仅在原始工作区使用，精简源码包已包含成品图和字体。日常开发和部署无需运行这些脚本。

- docs/logo.png 为角色参考，docs/logo-title.png 为游戏标志，docs/logo-mikan-bowl.png 为橘子参考。
- art/plan.json 与 art/extra.json 保存生图提示词。scripts/art.py 引用本地 skills/image_gen，将默认的示意图提示改成游戏美术提示。保留本地工具的渠道配置，未修改原技能文件。密钥只留在本机。
- 使用 Python 和 Pillow。顺序运行以下命令，先执行预检。去掉 --dry-run 会实际请求生图服务并产生费用，已有同名文件会跳过。第二批需要第一批的 ai.png。

```sh
python -X utf8 scripts/art.py --plan art/plan.json --out art/originals --dry-run
python -X utf8 scripts/art.py --plan art/extra.json --out art/originals --dry-run
```

- 审图后运行 `python scripts/prepare.py` 生成 WebP、图标和分享图。该步骤覆盖对应的网站素材。
- 要重新提取字形，将 ResourceHanRoundedCN-Heavy.ttf 和 ResourceHanRoundedCN-Medium.ttf 放入 .work/，安装 fonttools 和 brotli 后运行 `python scripts/font.py`。
