# AI-Enhanced Professional — Personal Homepage

一个"AI 实践能力展示型"个人主页，适合普通职场人、自由职业者、学生、运营、产品、市场、销售、教师、咨询顾问等人士使用。

**核心目标：** 让访问者快速看出：你不仅了解 AI 概念，更能在工作、学习、创作和解决问题中真正运用 AI。

## 预览

![Preview](https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80)

## 页面结构

| # | 模块 | 说明 |
|---|------|------|
| 1 | Hero 首屏 | AI Workbench 视觉组件 + 个人定位 + CTA |
| 2 | About 关于我 | 个人背景、AI 实践方向 |
| 3 | AI Literacy | 7 项 AI 素养能力展示 |
| 4 | Practice Cases | 6 个真实感 AI 实践案例 |
| 5 | AI Workflow | 7 步 AI 工作流可视化 |
| 6 | Tools | 6 类常用 AI 工具 |
| 7 | Outputs | 8 类可展示的 AI 产出 |
| 8 | Collaboration | 6 项合作价值 |
| 9 | Contact | 联系方式 |

## 技术栈

- **纯静态网页**：HTML + CSS + JavaScript，零依赖
- **响应式设计**：支持桌面端、平板、手机
- **现代 CSS**：Grid、Flexbox、CSS Custom Properties、Intersection Observer
- **字体**：Inter (Google Fonts) + system-ui 降级
- **图片**：Unsplash (可商用)

## 快速开始

### 本地预览

直接在浏览器中打开 `index.html` 即可。

或使用任意本地服务器：

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code Live Server 插件
```

打开 http://localhost:8000 查看效果。

### 替换个人信息

1. **`index.html`** — 搜索替换以下占位内容：
   - `Your Name` → 你的姓名
   - `Your City` → 你的城市
   - `hello@example.com` → 你的邮箱
   - `your_wechat_id` → 你的微信
   - `yourname` (LinkedIn) → 你的 LinkedIn ID
   - `your_xiaohongshu` → 你的小红书 ID

2. **案例内容** — 替换 `<!-- Case 1 -->` 到 `<!-- Case 6 -->` 中的案例为你自己的真实案例

3. **案例图片** — 替换 `case-card__image` 的 `background-image` URL 为你自己的图片

4. **`index.html` `<title>`** — 替换为你的名字

### 自定义颜色

编辑 `css/style.css` 中的 CSS 变量（`:root` 块）：

```css
--primary: #2563EB;       /* 主色 */
--accent-cyan: #06B6D4;   /* 青色强调 */
--accent-green: #10B981;  /* 绿色强调 */
--accent-purple: #7C3AED; /* 紫色强调 */
```

## 部署到 GitHub Pages

### 方法一：通过 GitHub 网页

1. 在 GitHub 创建新仓库，命名为 `username.github.io`（或任意名称）
2. 上传所有文件到仓库根目录
3. 进入仓库 **Settings → Pages**
4. **Source** 选择 `Deploy from a branch`
5. **Branch** 选择 `main`（或 `master`），文件夹选择 `/ (root)`
6. 点击 **Save**
7. 等待 1-2 分钟，页面会显示访问 URL：
   - 仓库名为 `username.github.io`：访问 `https://username.github.io`
   - 其他名称：访问 `https://username.github.io/仓库名`

### 方法二：通过 Git 命令行

```bash
# 进入项目目录
cd ai-personal-homepage

# 初始化 Git
git init
git add .
git commit -m "Initial commit: AI personal homepage"

# 创建 GitHub 仓库后，关联远程
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main

# 启用 GitHub Pages
# Settings → Pages → Source: Deploy from branch → Branch: main → Save
```

### 方法三：使用 gh CLI

```bash
cd ai-personal-homepage
git init
git add .
git commit -m "Initial commit: AI personal homepage"

# 创建仓库并推送
gh repo create YOUR_REPO --public --source=. --remote=origin --push

# 启用 GitHub Pages
gh api repos/YOUR_USERNAME/YOUR_REPO/pages \
  -X POST \
  -f "source[branch]=main" \
  -f "source[path]=/"
```

## 文件结构

```
ai-personal-homepage/
├── index.html          # 主页面（所有内容）
├── css/
│   └── style.css       # 完整样式表
├── js/
│   └── main.js         # 交互脚本
└── README.md           # 本文件
```

## 浏览器支持

- Chrome / Edge 90+
- Firefox 90+
- Safari 15+
- 移动端 Chrome / Safari

## 图片版权说明

- 案例图片来自 [Unsplash](https://unsplash.com)，可免费商用（无需署名）
- 图标使用系统 emoji
- 字体 Inter 使用 SIL Open Font License

## License

MIT — 可自由使用、修改和分发。
