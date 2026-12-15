# MindQuest 上线推进记录

当前阶段：Week 1 上线准备 + 支付测试。每完成一项就勾选，卡住时把问题贴回来继续。

## Day 1：合规与上线基础

- [x] Cookie 同意条可点击、可持久化。
- [x] 页面访问与点击分析改为“同意后才上报”。
- [ ] 确认生产域名（例如 `mindquest.com` 或适合欧美用户的 `.app/.io`）。
- [ ] 确认托管地区（推荐 EU 或 US 区域，例如 Vercel 的 `iad1`/`fra1`，或 Fly.io/Railway 的 EU 节点）。
- [ ] 选择支付渠道：优先 Creem / Paddle / Lemon Squeezy 这类 Merchant of Record，或 Stripe + Tax。
- [ ] 注册支付账号并完成收款主体/Payout 信息。
- [x] 把 privacy/terms/data 的“本地数据库/不上传”文案改成线上部署后的真实数据处理说明。
- [ ] 在英文隐私政策中写明开发者所在地、托管地区、子处理方和联系方式。

## 下一步待办

- [x] 英文文案首轮审计（2026-09-13）：landing、pricing、metadata、企业页、报告措辞、邮件与法务页。
  - 修复 42 处被损坏的 `路` 分隔符（EN/ZH 改为 `·`，JA 改为 `・`）。
  - 去除过度声明："most scientifically validated"、"6 scientific assessments"、"scientific" 等改为 research-based / established frameworks。
  - 企业页：hiring decision 改为 hiring conversation，并补充"不作为招聘决定唯一依据"的免责声明。
  - privacy/terms/data：存储说明改为区分本地运行与托管部署，去掉"绝不上传"的绝对表述。
  - 注册页新增 16 岁以上与条款/隐私同意提示。
  - Cookie 同意条新增拒绝选项，分析事件仅在选择同意后触发。
  - 可选 AI 功能不再统一宣传为 AI Coach（无 API Key 时是规则教练）。
  - 修正参考文献拼写 predictible -> predictable。
- [ ] 英文文案次轮：错误状态、邮件模板全量、报告长文母语审校。
- [ ] 支付全链路测试：订阅、试用、报告解锁、退款、Webhook。
- [ ] 生产部署 + 域名邮箱 SPF/DKIM/DMARC。
- [ ] 建立注册 -> 首项测评 -> 报告 -> 试用 -> 付费漏斗。

## 当前需要你提供的决定

1. 你计划用什么域名？
2. 你打算把线上服务部署在哪个平台/区域？
3. 你倾向 Creem、Paddle、Lemon Squeezy，还是 Stripe + Tax？

这三个答案决定后续所有配置，先回这三个即可。
