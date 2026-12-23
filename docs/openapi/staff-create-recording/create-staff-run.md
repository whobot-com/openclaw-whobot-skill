---
layout: openapi
title: 提交创建（录音）
api_method: POST
api_path: /api/v1/agents/creation/runs
api_summary: 提交创建（录音）
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/runs" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Idempotency-Key: 4b7d4f0a8c3e5d7b9a1f2c4e6f1c2a9e" \
    -H "Content-Type: application/json" \
    -d '{"confirmationRef": "cnf_4b7d4f0a8c3e5d7b"}'
api_response: |
  {
    "ok": true,
    "data": {
      "runRef": "run_8a6f3c1e9b2d4f70",
      "workspaceRef": "ws_ef72a1296403418c",
      "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
      "operationRef": "op_0123456789abcdef0",
      "status": "accepted",
      "phase": "preparing",
      "corpId": "900000000000001",
      "estimatedCost": {
        "amount": "12.50",
        "currency": "CNY",
        "basis": "yanling_estimate",
        "isEstimate": true
      },
      "nextAction": "wait"
    }
  }
---


# 提交创建（录音）

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/runs</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。确认引用必须是自己在当前企业下预览得到的。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认引用提交创建。生成平台受理后开始生成，返回这次生成任务和对应操作的引用；生成是异步的，结果用 查询操作详情 查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="prepare-staff-run.html">预览创建（录音）</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>operationRef</code> 轮询进度，直到出结果或进入等待雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/preview-staff-hire.html">预览雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自动雇佣被拒、操作变为 <code>needs_input</code>（<code>phase</code> 为 <code>awaiting_hire</code>）后重新雇佣，与材料流程相同</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/recover-staff-creation.html">找回创建进度</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">没拿到响应时，可凭 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code>）找回这次创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，凭确认令牌提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/runs" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 4b7d4f0a8c3e5d7b9a1f2c4e6f1c2a9e" \
  -H "Content-Type: application/json" \
  -d '{"confirmationRef": "cnf_4b7d4f0a8c3e5d7b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "runRef": "run_8a6f3c1e9b2d4f70",
    "workspaceRef": "ws_ef72a1296403418c",
    "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
    "operationRef": "op_0123456789abcdef0",
    "status": "accepted",
    "phase": "preparing",
    "corpId": "900000000000001",
    "estimatedCost": {
      "amount": "12.50",
      "currency": "CNY",
      "basis": "yanling_estimate",
      "isEstimate": true
    },
    "nextAction": "wait"
  }
}
```

### 请求参数

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，用户每确认一次生成一个新的随机值。因网络问题重发时必须用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览创建（录音） 返回的确认引用，<code>cnf_</code> 开头。只能提交一次（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runRef</code></span><span class="field-type">string</span></div><div class="field-description">生成任务的引用，<code>run_</code> 开头（长度 12～68，格式 <code>^run_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次提交用掉的确认引用（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用。作为 查询操作详情 路径里的 <code>operationRef</code> 查询进度；后续雇佣（预览雇佣 / 提交雇佣）也用它（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">生成任务的状态。<code>accepted</code> 已受理，尚未开始 / <code>running</code> 生成中 / <code>paused</code> 已暂停 / <code>completed</code> 生成完成 / <code>failed</code> 生成失败 / <code>unknown</code> 结果不确定，不要重新提交，用 查询操作详情 查询。刚提交时通常是 <code>accepted</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phase</code></span><span class="field-type">string</span></div><div class="field-description">生成任务所处的阶段，由生成平台给出。<code>preparing</code> 准备中 / <code>analyzing</code> 分析录音 / <code>generating</code> 生成话术 / <code>assembling</code> 组装员工配置 / <code>delivering</code> 交付中</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">建好的数字员工的平台 ID。刚提交时没有（长度 1～20，格式 <code>^[0-9]{1,20}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>position</code></span><span class="field-type">string</span></div><div class="field-description">数字员工的名称。生成平台给出后才有（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>corpId</code></span><span class="field-type">string</span></div><div class="field-description">当前登录企业的 ID（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost</code></span><span class="field-type">object</span></div><div class="field-description">生成费用的预估。上游没有给出金额时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.amount</code></span><span class="field-type">string</span></div><div class="field-description">金额，十进制字符串（长度 1～32）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.currency</code></span><span class="field-type">string</span></div><div class="field-description">币种，如 <code>CNY</code>（长度 3～8）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.basis</code></span><span class="field-type">string</span></div><div class="field-description">金额的依据，由生成平台给出（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.isEstimate</code></span><span class="field-type">bool</span></div><div class="field-description">是否为预估值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。<code>accepted</code>、<code>running</code> 时为 <code>wait</code>。<code>wait</code> 等待生成，用 查询操作详情 轮询 / <code>none</code> 没有特别建议 / <code>retry_create</code> 生成失败，可以重试（重试入口见操作进度模块的 预览重试） / <code>reconcile</code> 结果需要人工核对 / <code>retry_prepare</code> 重新预览 / <code>upload_more</code> 需要补传录音 / <code>confirm</code> 需要确认 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认引用已过期。回到 预览创建（录音） 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后草稿里的录音发生了变化。回到 预览创建（录音） 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业余额不足以支付生成费用，没有开始生成。错误的 <code>data</code> 里带 <code>balance</code>（当前余额）、<code>estimateCost</code>（预估费用）、<code>rechargeUrl</code>（充值地址）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份草稿已有一次创建在进行。响应头 <code>Retry-After</code> 给出建议的等待秒数；用 查询操作列表 / 查询操作详情 查看进度</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了不同的确认引用上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括生成平台要求先重新预览（确认引用无效）。这时错误的 <code>data.nextAction</code> 为 <code>retry_prepare</code></span></div></div></div>
</div>

### 业务说明

- 响应成功（`ok` 为 `true`）只表示生成平台受理了，不表示数字员工已建好。是否建好以 查询操作详情 的操作状态为准。
- 提交成功后，服务端会把这次创建记成一个操作，所以可以用 `operationRef` 调 查询操作详情；之后的等待雇佣、雇佣、失败重试都与材料流程一致。
- 一个确认引用只能开始一次生成。按契约约定，已经提交过的确认引用再次提交时（即使换了 `Idempotency-Key`）返回原来的那次生成任务，不会重复生成；这一点由生成平台保证。
- `status` 为 `unknown` 时不要重新预览、重新提交，否则可能重复生成、重复扣费。
- 费用按实际消耗从企业余额扣除，预估金额仅供参考。
- 请求体只接受 `confirmationRef` 一个字段，多传（包括 `userId`、`corpId` 这类身份字段）会返回 `INVALID_ARGUMENT`。
