# Amanda, your early career BFF

Vite + React site with a serverless Amanda Bot (`api/chat.js`). No Base44 needed.

## 部署步骤（GitHub → Vercel）

1. **传到 GitHub**：新建一个 repo，把这个文件夹里的所有文件上传（`node_modules` 和 `dist` 不用传）。
2. **导入 Vercel**：vercel.com → Add New → Project → 选这个 repo。Framework 会自动识别为 Vite，直接 Deploy。
3. **设置环境变量**（Vercel → Project → Settings → Environment Variables），设完点 Redeploy：
   - Amanda Bot 用的 AI key，三选一（没设的话机器人只会回一句兜底话）：
     - `GEMINI_API_KEY`——免费，在 aistudio.google.com 申请（免费版的对话会被 Google 用来改进产品）
     - `ANTHROPIC_API_KEY` 或 `OPENAI_API_KEY`——付费
   - `VITE_STRIPE_FIRST_CHAT_LINK`——$80 首次 30 分钟的 Stripe Payment Link
   - `VITE_STRIPE_FOLLOW_UP_LINK`——$200 后续 60 分钟的 Stripe Payment Link
4. **（可选）数据统计**：Vercel → Analytics → Enable，就能看到访问量和点击购买的次数。
5. **（可选）自己的域名**：Vercel → Settings → Domains。

## 插图

8 张插图在 `public/images/`（透明背景 PNG）。想换图就用同名文件替换。

## 本地预览

```bash
npm install
npm run dev
```

（本地 `npm run dev` 不会运行 `/api/chat`；要测机器人请用 `npx vercel dev`。）

## 改内容在哪里

- 价格、Stripe 链接：`src/lib/amandaConfig.js`
- 机器人知道的信息和说话风格：`api/_prompt.js`
- 开场动画文字：`src/lib/amandaIntro.js`
- 语录：`src/lib/amandaQuotes.js`
- 插图：`public/images/`
