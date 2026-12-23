---
layout: openapi
title: 个人助理
---

# 个人助理


## 使用场景与调用顺序

个人助理是替用户本人打电话办事的助理，例如订餐助理 `restaurant_booking` 替用户给餐厅打电话订位。它和“体验标杆数字员工”（电话试拨）是两回事：电话由个人助理平台拨出，费用从用户本人的个人助理分钟里扣，不走企业余额。

个人助理按名字使用。名字是 `<对象>_<业务>` 的小写形式，在测试和正式环境里相同。有哪些助理、每个助理有哪些工具、工具有哪些参数，都由个人助理平台维护，服务端每次请求现读，不缓存，所以调用方也不要缓存，更不要把工具名和参数写死。

**适用场景**

- 用户在宿主里说“帮我订个餐厅”这类要替他本人办的事，宿主按各助理负责的话题把事情交给对应的助理。
- 宿主按助理的使用指引向用户收集信息，调用助理的工具发起电话，再用工具查电话结果。

**调用顺序：用助理办事**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">拿到现在能用的助理和各自负责的话题 <code>intents</code>，按用户要办的事选一个；没有对得上的就如实告诉用户暂不支持</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用助理名取使用指引 <code>guide</code> 和工具清单 <code>tools</code>（每个工具的参数、是否要用户确认）</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>guide</code> 向用户介绍、收集工具需要的参数</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">带 <code>params</code> 调用。按返回的 <code>state</code> 走：<code>needs_input</code> 转步骤 5，<code>needs_confirm</code> 转步骤 6，<code>succeeded</code> / <code>in_progress</code> 转步骤 7</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主 + 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>ask.fields</code> 向用户问清缺的参数，连同已有参数再调一次同一个工具</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主 + 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片 <code>confirm</code> 原样展示给用户，用户明确同意后，只带 <code>confirmToken</code> 再调一次同一个工具，这一次才真正执行</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">响应里有 <code>followUp</code> 时，表示结果还要接着查（例如电话正在打）：用 <code>followUp.tool</code> 和 <code>followUp.params</code> 再调 调用个人助理工具，直到响应里不再有 <code>followUp</code></span></div></div></div>
</div>

**调用顺序：余额与充值**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理余额</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">拿到剩余分钟、欠费分钟、单价，以及可选的充值方式 <code>rechargeMethods</code> 和充值档位 <code>packs</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">让用户选充值方式。选 <code>web</code> 时把 <code>rechargeUrl</code> 给用户去网站充值，流程结束；选 <code>wechat</code> / <code>alipay</code> 时再让用户选档位</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建充值订单</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用选定的支付方式和档位下单，拿到付款码图片 <code>qrImageUrl</code> 和收银页 <code>payUrl</code>，展示给用户扫码支付</span></div></div></div>
</div>

**调用方要守住的几条**

- 工具发起的电话，结果通过 `followUp` 指明的工具查询，不是电话试拨模块的 查询通话结果。
- 调用个人助理工具 的 `state` 为 `unknown` 时，表示执行请求已发给个人助理平台但没有拿到明确答复，事情可能已经办了（电话可能已经打出）。不要重试，也不要换个说法重新提交，如实告诉用户结果待确认。
- 不要替用户确认。`confirmToken` 只能执行一次，重复提交不会再执行，而是原样返回第一次的结果。
- 工具返回 `INSUFFICIENT_BALANCE` 时，失败响应的 `data` 里带充值地址和充值方式，按它引导用户充值，充好后由用户决定是否重新发起。


## 接口列表

- [查询个人助理列表](list-assistants.html)
- [查询个人助理详情](get-assistant.html)
- [调用个人助理工具](call-assistant-tool.html)
- [查询个人助理余额](get-assistant-wallet.html)
- [创建充值订单](create-assistant-recharge-order.html)
- [查询充值订单](get-assistant-recharge-order.html)
