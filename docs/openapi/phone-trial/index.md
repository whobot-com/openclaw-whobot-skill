---
layout: openapi
title: 电话试拨
---

# 电话试拨


## 使用场景与调用顺序

让数字员工给一个手机号打一通电话，用来体验标杆数字员工，或验证自己名下数字员工的效果。整个过程分三段：先预览拿到确认卡片，用户确认后提交，再取通话结果。

**适用场景**

- 用户在宿主里说“让这个数字员工给我打个电话试试”。
- 用户想让数字员工打给别人的号码（需要对方手机上的短信验证码）。
- 电话打完后，宿主要把接通情况、通话摘要、录音和对话文本展示给用户。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">找到要试拨的数字员工，拿到 <code>agent</code> 引用和它要求的业务属性 <code>trialAttributes</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览电话试拨</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>agent</code>、目标号码和业务属性，拿到确认卡片和 <code>confirmToken</code>。这一步不发短信、不拨号</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交。返回 <code>succeeded</code> 表示已发起拨号，转步骤 6；返回 <code>needs_input</code> 表示已给目标号码发了验证码，转步骤 5</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">验证并拨号</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把用户读到的验证码连同步骤 4 返回的 <code>ref</code> 提交，通过后发起拨号</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询通话结果</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>call.support.callRef</code> 长轮询，直到 <code>state</code> 不再是 <code>in_progress</code></span></div></div></div>
</div>

**哪些情况需要验证码（步骤 5）**

<div class="data-list">
<div class="data-row"><div class="data-key">标杆</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">登录账号的手机号</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key">标杆</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">其他号码</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">是</span></div></div></div>
<div class="data-row"><div class="data-key">自己名下</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">登录账号的手机号</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key">自己名下</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">其他号码</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">是；所在企业配置了免验证时否</span></div></div></div>
</div>

**调用方要守住的三条**

- 步骤 4 和步骤 5 的 `state` 为 `unknown` 时，表示拨号请求发出后没有拿到上游的明确答复，电话可能已经打出。不要自动重试，把 `userMessage` 告诉用户即可。
- `confirmToken` 只能用一次。同一个 `confirmToken` 重复提交不会再拨一次，而是原样返回第一次的结果。
- 电话没打通时，查询通话结果 会在 `fallback` 里给出建议（改用网页通话，或稍后再试），宿主据此引导用户，不要自行判断。


## 接口列表

- [预览电话试拨](preview-phone-trial.html)
- [提交电话试拨](create-phone-trial.html)
- [验证并拨号](verify-phone-trial.html)
- [查询通话结果](get-phone-call.html)
