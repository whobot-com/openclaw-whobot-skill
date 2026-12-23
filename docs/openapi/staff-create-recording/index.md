---
layout: openapi
title: 创建数字员工：录音方式
---

# 创建数字员工：录音方式


## 使用场景与调用顺序

只用通话录音创建数字员工的录音方式。它仍是当前支持的创建路径：适合只有录音、还没有企业资料或其它创建依据的场景。需要同时提交企业资料、标杆、参考员工或业务描述时，优先使用材料流程：登记材料 ～ 重试材料处理 传材料，预览创建 / 提交创建 预览和提交，预览雇佣 / 提交雇佣 雇佣。上游契约缺失或仍为 legacy 时，系统也会保留录音方式作为兼容回退。

**与材料流程的关系**

<div class="data-list">
<div class="data-row"><div class="data-key">能用的输入</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">只有录音</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">录音、企业资料、标杆、参考员工、业务描述</span></div></div></div>
<div class="data-row"><div class="data-key">上传</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">登记录音、完成录音上传</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">登记材料、完成材料上传</span></div></div></div>
<div class="data-row"><div class="data-key">查处理进度</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">查询草稿详情 草稿详情里的 <code>recordings[].stage</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">查询材料</span></div></div></div>
<div class="data-row"><div class="data-key">预览</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">预览创建（录音），返回确认引用 <code>confirmationRef</code>（<code>cnf_</code> 开头），没有确认卡片，由调用方自己拼</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">预览创建，返回确认卡片和确认令牌 <code>confirmToken</code>（<code>cfm_</code> 开头）</span></div></div></div>
<div class="data-row"><div class="data-key">提交</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">提交创建（录音），凭 <code>confirmationRef</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">提交创建，凭 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">防重</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">每个写请求带 <code>Idempotency-Key</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">靠确认令牌</span></div></div></div>
</div>

两边的草稿是同一种草稿（创建草稿 创建），提交之后都落到同一种操作上，用 查询操作详情 查进度。两种确认凭据不能混用：`confirmationRef` 只能交给 提交创建（录音），`confirmToken` 只能交给 提交创建。

**谁在用**


**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">查询创建能力：是否开放、支持的录音格式、单个文件大小上限、最少需要几通有效录音</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿 / 查询当前草稿</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">新建草稿，或取当前草稿，拿到 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记录音</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">每个录音文件调一次，提交文件名和大小，拿到 <code>uploadRef</code> 和一次性的上传地址 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成录音上传</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">告诉服务端文件已传完，开始校验和转写</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">轮询，直到每个录音的 <code>recordings[].stage</code> 都走到 <code>ready</code>、<code>duplicate</code> 或 <code>failed</code>，并且 <code>readyCount</code> 达到步骤 1 给出的最少数量</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建（录音）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">让生成平台按当前有效录音定稿，拿到 <code>confirmationRef</code>、有效录音数、费用说明</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建（录音）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmationRef</code> 提交，生成从这里开始并产生费用</span></div></div></div>
<div class="data-row"><div class="data-key">10</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 提交创建（录音） 返回的 <code>operationRef</code> 轮询，后续（等待雇佣、预览雇佣 / 提交雇佣、失败后的 预览重试 / 提交重试）与材料流程相同，见“创建数字员工：提交与雇佣”模块</span></div></div></div>
</div>

**调用方要守住的几条**

- 本模块四个接口都必须带请求头 `Idempotency-Key`：16 到 128 位，只含字母、数字和 `.` `_` `~` `-`，每次用户动作生成一个新的随机值。同一个动作因网络问题重发时用同一个值，这样不会重复登记或重复提交；不同的动作不要复用。
- 步骤 4 的上传地址带签名，等同于一次性的写入凭证：不要打印、不要写日志、不要展示给用户，也不要跟随重定向。
- 上传完成不等于录音可用。只有 `stage` 为 `ready` 且不重复的录音才算有效录音；有效录音不够时 预览创建（录音） 返回 `INVALID_ARGUMENT`，并在错误的 `data.remaining` 里给出还差几通。
- 提交创建（录音） 返回的 `status` 为 `unknown` 时，表示结果不确定，生成可能已经开始。不要再调 预览创建（录音） / 提交创建（录音） 重新创建，用 查询操作详情（或 找回创建进度，`role` 为 `confirmation`）查这次创建的进展。
- 提交会产生费用，按实际消耗从企业余额扣。余额不足时 提交创建（录音） 返回 `INSUFFICIENT_BALANCE`，错误里带当前余额、预估费用和充值地址。


## 接口列表

- [登记录音](create-staff-upload.html)
- [完成录音上传](complete-staff-upload.html)
- [预览创建（录音）](prepare-staff-run.html)
- [提交创建（录音）](create-staff-run.html)
