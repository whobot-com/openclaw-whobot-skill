---
layout: openapi
title: 操作进度
---

# 操作进度


## 使用场景与调用顺序

会产生副作用的提交（创建数字员工、调优、版本回退、变更上岗状态等）在服务端都记成一个“操作”，提交接口返回它的引用 `operationRef`。这组接口用来统一查询操作的进展、找回最近的操作，以及在创建失败后重试。

**适用场景**

- 提交创建或调优后，宿主要等结果：用 `operationRef` 反复查询，直到操作不再是进行中。
- 会话断了、`operationRef` 丢了：列出最近的操作，从里面找回。
- 提交接口返回 `unknown`（结果不确定）：不重新提交，改为查询同一个操作，看它最终落到了什么状态。
- 创建数字员工失败且可以恢复：预览重试，用户确认后提交重试，继续原来的创建，而不是从头再建一个。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建 / 提交雇佣 / 提交上岗状态变更 / 提交版本回退 / 提交调优 / 上传线索 / 提交线索包启停 / 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交一次有副作用的操作，从响应里拿到 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>operationRef</code> 查询。<code>state</code> 为 <code>in_progress</code> 时隔几秒再查；其它状态按下表处理</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">手上没有 <code>operationRef</code> 时，列出最近的操作，按 <code>kind</code> 和时间找到要的那个，再回到步骤 2</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览重试</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">创建数字员工的操作失败，且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code> 时，取重试的确认卡片和 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交重试</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，然后回到步骤 2 继续查询同一个操作</span></div></div></div>
</div>

**操作的种类（`kind`）**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_create</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">创建数字员工</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交创建；提交雇佣作用在同一个操作上</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（查询操作列表、查询操作详情 都会）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">调优</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">版本回退</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交版本回退</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">变更上岗状态</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交上岗状态变更</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">个人助理工具里需要确认的动作</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否，返回记录下来的结果</span></div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">暂停或恢复线索包</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交线索包启停</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否，固定为 <code>accepted</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">电话试拨</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交电话试拨（响应里不带 <code>operationRef</code>，只会出现在 查询操作列表 的列表里）</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">网页通话</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交网页通话（同上，只会出现在列表里）</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否</span></div></div></div>
</div>

上传线索（上传线索）返回的 `upl_` 开头的引用也能用 查询操作详情 查询，但它的响应结构与上表的操作不同，也不会出现在 查询操作列表 的列表里，见 查询操作详情 的业务说明。

**状态（`state`）与调用方的处理**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>in_progress</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">还在进行</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">继续轮询 查询操作详情。创建和调优要几分钟，建议每 5 秒查一次；超过宿主愿意等的时间就告诉用户稍后再问</span></div></div></div>
<div class="data-row"><div class="data-key"><code>succeeded</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已完成</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，从 <code>result_projection</code> 取结果展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>failed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">没有完成</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，把失败原因告诉用户。只有创建数字员工可以走 预览重试 / 提交重试 重试，其它操作要回到各自的预览接口重新发起</span></div></div></div>
<div class="data-row"><div class="data-key"><code>unknown</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">结果不确定：请求已经发给上游，但没有拿到明确答复，动作可能已经生效</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户结果还不确定。**不要自动重试，也不要重新提交**，否则可能重复创建、重复扣费。稍后再查同一个操作，服务端会在查询时向上游核实</span></div></div></div>
<div class="data-row"><div class="data-key"><code>needs_input</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">等用户补一步。目前只出现在创建数字员工：内容生成后服务端自动雇佣被平台拒绝（如培训中员工数达上限），<code>phase</code> 为 <code>awaiting_hire</code></span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户原因；处理好后走 预览雇佣、提交雇佣重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key"><code>canceled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已取消。出现在创建数字员工和调优</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户已取消</span></div></div></div>
<div class="data-row"><div class="data-key"><code>accepted</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">请求已被受理，这条记录不会再更新。出现在 <code>clue_package_control</code>、<code>web_call</code>，以及等待验证码的 <code>phone_trial</code></span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">不要轮询它。按提交已完成处理，真正的结果到对应的业务接口查（线索包状态查 查询线索包详情，通话结果查 查询通话结果 / 查询指定网页通话）</span></div></div></div>
</div>

**调用方要守住的几条**

- 轮询只按 `state` 判断是否结束。`phase` 是细分阶段，用于展示进度，取值会随上游扩充，遇到不认识的值照常处理。
- `unknown` 不是失败。它的意思是“可能已经成功”，任何自动重试都可能造成重复的副作用。
- 查询操作列表 按用户和企业列出操作，查询操作详情 还要核对安装。换一台设备登录同一个账号，能在列表里看到之前提交的操作，但查它的详情通常会被拒绝（`PERMISSION_DENIED`）。
- 查询操作详情 没有长轮询参数，每次调用立即返回当前状态，由调用方自己控制轮询间隔。


## 接口列表

- [查询操作列表](list-operations.html)
- [查询操作详情](get-operation.html)
- [预览重试](preview-operation-retry.html)
- [提交重试](retry-operation.html)
