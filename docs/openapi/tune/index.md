---
layout: openapi
title: 调优
---

# 调优


## 使用场景与调用顺序

用户对自己名下的数字员工不满意时，按“什么情况下、员工现在怎么说、希望怎么做、必须一字不改说的话”提出反馈，由系统据此调整员工并逐条复测。可以附带补充材料（文档或录音）。调优是付费操作，分三段：可选的材料上传，预览拿到确认卡片和预估费用，用户确认后提交并轮询结果。

**适用场景**

- 用户说“客户问价格的时候它答得太含糊，要报准确价格”“开场白换成这一句”。
- 用户有新的产品资料、常见问答或录音，希望员工据此调整。
- 只有培训中的数字员工可以调优；已上岗的要先下岗培训（见“上岗状态与版本”模块 预览上岗状态变更 / 提交上岗状态变更）。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">确认数字员工详情的 <code>actions</code> 里有 <code>tune</code>，拿到 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">2（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记调优材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交文件名和大小，拿到 <code>materialRef</code> 和签名上传地址 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">3（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>put</code> 把文件原始字节上传到签名地址。用单独的 HTTP 客户端，只带 <code>put.headers</code> 里的请求头，不带呼波特的 <code>Authorization</code> 等请求头</span></div></div></div>
<div class="data-row"><div class="data-key">4（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成调优材料上传</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">告知服务端文件已传完，开始处理（解析文档或转写录音）</span></div></div></div>
<div class="data-row"><div class="data-key">5（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">轮询到 <code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空，材料才能用于调优。<code>failed</code> 时可用 重试调优材料处理 重试，<code>rejected</code> / <code>duplicate</code> 只能换一份或不用</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览调优</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>feedback</code> 和处理好的 <code>materialRefs</code>，拿到确认卡片、预估费用和 <code>confirmToken</code>。这一步不调优、不扣费</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户（含费用和“预估费用仅供参考”的说明），等用户明确确认</span></div></div></div>
<div class="data-row"><div class="data-key">8</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，得到 <code>staff_tune</code> 操作的 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code>，再把逐条结果告诉用户</span></div></div></div>
</div>

**`feedback` 每一项怎么写**

每项有四个字段，都是可选的字符串，但 `scene`、`expect`、`exact` 至少要有一项非空：

<div class="data-list">
<div class="data-row"><div class="data-key">场景 + 原话 + 期望</div><div class="data-details"><div class="data-detail"><span class="data-label">填哪些字段</span><span class="data-value"><code>scene</code> 什么情况下、<code>said</code> 员工现在怎么说的（不满意的那句，原文照抄）、<code>expect</code> 希望员工怎么做</span></div><div class="data-detail"><span class="data-label">例子</span><span class="data-value">场景“客户问价格”，原话“大概一万多”，期望“报出准确价格”</span></div></div></div>
<div class="data-row"><div class="data-key">指定一字不改的句子</div><div class="data-details"><div class="data-detail"><span class="data-label">填哪些字段</span><span class="data-value"><code>exact</code> 以后要员工一字不改说的新句子（用户给的原文，不要改写），通常同时写 <code>scene</code></span></div><div class="data-detail"><span class="data-label">例子</span><span class="data-value">场景“每次通话开场的首句话”，<code>exact</code> 写完整的新首句</span></div></div></div>
</div>

两种写法可以合在同一项里。注意不要写反：员工现在的说法放 `said`，以后要说的新句子放 `exact`。把现在的说法写进 `exact`，系统会判断“员工已经是这样”，结果是没有改动。

**调用方要守住的几条**

- 六个接口都要求授权范围 `staff:update`，且只能操作自己创建、属于当前企业的数字员工。
- 费用是预估：预览返回的 `fee.estimated` 为 `true`，实际按调优的真实消耗计费，可能与预估不同。必须让用户看到确认卡片里的费用和费用说明后再提交。
- 没处理完或处理失败的材料不能悄悄跳过：带着这样的 `materialRefs` 去预览会被拒绝。要么等它处理完，要么明确从列表里去掉。
- 提交调优 的 `state` 为 `unknown` 表示请求已发出但没拿到明确答复，调优可能已经开始并计费。不要重新预览再提交，只用 查询操作详情 查这一次操作。
- 调优“成功”不等于员工一定被改动：结果里 `partial` 为 `true` 表示有条目没完成，`items[].status` 为 `human` 的条目已转交专家处理，`version` 等于 `baseVersion` 表示这次没有生成新版本。要逐条如实告诉用户，不要笼统地说“已调优完成”。


## 接口列表

- [登记调优材料](register-tune-material.html)
- [完成调优材料上传](complete-tune-material.html)
- [查询调优材料](get-tune-material.html)
- [重试调优材料处理](retry-tune-material.html)
- [预览调优](preview-staff-tune.html)
- [提交调优](confirm-staff-tune.html)
