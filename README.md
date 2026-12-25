# 领飞特官网 · liftflycar.com

网站使用 Next.js App Router，包含首页、产品、关于、新闻、支持、预订及隐私政策。新闻和支持页由服务端读取 Notion，首页联系表单和预订页通过 EmailJS 发送通知。

## 安装与运行

本次使用 Node.js 24.22.1 和 npm 11.19.1 验证。请在包含 `package.json` 的目录中执行命令。依赖版本由 `package-lock.json` 固定。

| 用途 | 命令 |
| --- | --- |
| 按锁文件全新安装 | `npm ci` |
| 本地开发 | `npm run dev` |
| 检查源码 | `npm run lint` |
| 生产构建 | `npm run build` |
| 在 Node.js 服务器启动构建结果 | `npm start` |

部署到支持 Next.js 的平台时，沿用原站的项目根目录和环境变量。构建阶段需要安装开发依赖。自托管时需保留 Node.js 运行环境，以便按需优化图片及定时刷新 Notion 数据。

## 环境变量

从原部署平台沿用以下同名变量及原值。在本地调试时可放在根目录 `.env.local` 中，不要将配置文件加入仓库或源码包。

| 名称 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | 两个表单使用的邮件服务 |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | 接收预订信息的模板 |
| `NEXT_PUBLIC_EMAILJS_CONFIRM_TEMPLATE_ID` | 可选。设置后向提交人发送确认邮件 |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS 浏览器公钥 |
| `NOTION_API_KEY` | 仅服务端使用的集成密钥 |
| `NOTION_DATABASE_ID` | 新闻数据库 |
| `NOTION_KB_DATABASE_ID` | 支持页知识库 |

EmailJS 公开变量在构建时写入浏览器代码，变更后需重新构建。Notion 变量须在构建和服务运行期间都可用。首页、新闻、支持页配置为每小时重新验证。未配置 Notion 时，生产页面会显示空状态。未配置 EmailJS 必填变量时，表单无法发送。

## 页面与资源

| 位置 | 代码和素材 |
| --- | --- |
| 首屏视频 | `src/components/Hero.tsx` 选择 `public/video/flight-fields-hd.mp4` 或 `flight-fields-portrait.mp4`，封面为 `flight-fields-cover.webp` |
| 首页图文 | `ProductIntro.tsx`、`HomeGallery.tsx`、`ApplicationScenarios.tsx` 和 `public/img/home/` |
| 产品 | `src/app/_pages/ProductPage.tsx`、`src/data/products.ts` 和 `public/img/product/` |
| 关于 | `src/app/_pages/AboutPage.tsx` 和 `public/img/about/`，首屏为 `flight-track.webp` |
| 新闻与支持 | `src/lib/notion.ts`、`src/app/_pages/NewsPage.tsx`、`src/app/_pages/SupportPage.tsx` |
| 联系和预订 | `src/components/Contact.tsx`、`src/app/_pages/PreorderPage.tsx` |
| 字体、图标、翻译 | `public/font/`、`public/social/`、`src/lib/i18n.ts` |

更换媒体时，文件的实际编码应与后缀、引用路径及大小写一致。首页的横竖屏视频按条件选用，替换时需保留两个版本。更新后检查电脑和手机的首屏、图集、语言切换和表单。

## 搜索与中英文路由

原路径提供英文页面，中文版本使用 `/zh` 前缀。两种语言共用 `src/app/_pages/` 下的页面，分别通过 `src/app/(en)/` 和 `src/app/zh/` 输出 HTML。语言切换链接指向当前页面的另一个语言版本。首访原路径时仍会依据本地偏好或地区选择语言。

页面标题、摘要、社交分享卡片和 JSON-LD 位于 `src/lib/seo.tsx`。站点地址、路由清单和中英文对应关系位于 `src/lib/paths.ts`，由 `src/app/robots.ts` 与 `src/app/sitemap.ts` 生成抓取规则和站点地图。新增页面时同时维护两种语言的路由与元数据。网站的正式域名为 `https://www.liftflycar.com`。

首页和产品摘要共用 `src/data/products.ts` 中的飞行指标。修改规格时要同步检查两种语言的可见正文和产品结构化数据。网站未向搜索引擎标注库存、评分或未经确认的币种。

## 打包

`npm ci` 会创建 `node_modules/`，开发和生产构建都会创建 `.next/`。这两个目录只用于本地运行或部署平台构建。提交或手动压缩源码时排除它们，以及 `.env*`、`.vercel/` 和 `*.tsbuildinfo`。`.gitignore` 对手动压缩无效。保留 `package-lock.json`、`src/`、`public/` 和根目录项目配置。
