---
title: DeepSeek Harness 插件
description: DeepSeek Harness 用户使用呼波特插件 @whobot/dsh-agent-whobot（呼波特 AI 电话数字员工），以卡片方式完成数字员工的浏览、试打、创建、调优、线索导入与充值。
---

# DeepSeek Harness 插件

DeepSeek Harness 不使用这个 Skill，而是安装呼波特的专用插件 **`@whobot/dsh-agent-whobot`**，插件名为“呼波特 AI 电话数字员工”（英文 WhoBot AI Phone Staff）。插件是呼波特 MCP 服务（默认 `https://mcp.whobot.com/mcp`）的客户端，提供 **WhoBot（呼波特）** 会话预设；业务工具、卡片数据和确认规则由服务端提供，与 WorkBuddy 呼波特连接器一致，不需要安装 `@whobot/cli`。

## 能做什么（0.2.1）

- 账号：查看当前企业、余额和员工概况。
- 市场与员工详情：按行业浏览标杆员工，看介绍视频、试听真实录音。
- 试打：在卡片里用麦克风网页试打，或让员工打到手机（打给他人需对方短信验证码），查看通话结果与小结；呼入员工直接拨打体验号码。
- 个人助理：代你给对方打电话（可按店名和区域查号），在卡片里给个人助理充值并查到账。
- 创建：参考标杆、上传录音或资料、或直接描述业务来生成员工，确认生成费用后跟踪进度，再选择计费方式完成创建。
- 我的员工：查看状态，在卡片里上岗、开工、休息、下岗培训或解雇。
- 调优：按“什么情况下 / 希望怎么做”写要求、补充业务资料、逐句调优，查看版本并撤销。
- 线索：下载模板、检查表格、选择拨打时段后导入，查看线索包进度并暂停或继续。
- 任务进度与客服：查看最近任务，接着创建已生成的员工，取得排障编号联系客服。

模型只负责准备，收费、真实拨打、雇佣、调优、改员工状态、导入线索和充值都要你在卡片里核对并点击确认；试打需要你点击开始并授权麦克风。

## 安装

1. 安装 DeepSeek Harness（插件声明的兼容范围为 `>=0.2.1-rc.2 <0.3.0`，Host Node.js `>=22`）。
2. 打开 Harness 的 **Plugins（插件管理器）**，在安装入口输入：

   ```text
   @whobot/dsh-agent-whobot@latest
   ```

3. 按提示启用，需要时重启 Harness。
4. 新建会话，选择 **WhoBot（呼波特）** 预设。
5. 在账号卡片点击登录，系统浏览器会打开呼波特授权页；用你自己的账号完成验证并授权，回到 Harness 后卡片自动更新。短信验证码只在授权页填写，不要发到聊天里。
6. 核对当前企业，再开始查询和业务操作。

## 和 Skill 的区别

| | Skill（本文档） | DeepSeek Harness 插件 |
|---|---|---|
| 交互 | 对话 + 确认卡 / 选择卡 | 对话 + 可点击的业务卡片 |
| 依赖 | `@whobot/cli`（Skill 引导安装） | 插件自带，连接呼波特 MCP 服务，OAuth 凭证由 Harness 管理 |
| 安装 | `npx skills add …` / 平台市场 | Harness 插件管理器，npm 包 [`@whobot/dsh-agent-whobot`](https://www.npmjs.com/package/@whobot/dsh-agent-whobot) |
| 适用宿主 | Claude Code、Codex、OpenClaw、WorkBuddy、Cursor 等 | 仅 DeepSeek Harness |

两者使用同一个呼波特账号和服务，员工、线索和余额是同一份数据。

## 升级

- 从 0.1.x 升级：登录改为 MCP 授权，升级后需要重新登录一次。话单查询卡、企业切换和员工培训已不再提供；换企业请退出后用目标企业的账号重新登录。
- 从旧的 `dsh-agent-whobot` 包升级：先在管理器中移除旧包再安装新的 `@whobot/dsh-agent-whobot`，避免两个包同时激活同一个 WhoBot 预设。
