---
layout: openapi
title: 提交创建
api_method: POST
api_path: /api/v1/agents/creation/confirm
api_summary: 提交创建
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "in_progress",
      "operationRef": "op_0123456789abcdef0",
      "runRef": "run_8a6f3c1e9b2d4f70",
      "preparationRef": "spr_7b1e9c3a5d2f4e6a",
      "agentRef": "",
      "name": "售前顾问"
    }
  }
---


# 提交创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交创建。服务端记下一个创建操作并通知生成平台开始生成，返回操作引用；生成是异步的，结果用 查询操作详情 查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-hire.html">预览雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自动雇佣被拒、操作变为 <code>needs_input</code>（<code>phase</code> 为 <code>awaiting_hire</code>）后，重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/preview-operation-retry.html">预览重试</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成失败后的重试从预览重试开始，不要重新提交本接口</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/list-operations.html">查询操作列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">丢了 <code>operationRef</code> 时，从操作列表里找回</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_0123456789abcdef0",
    "runRef": "run_8a6f3c1e9b2d4f70",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "agentRef": "",
    "name": "售前顾问"
  }
}
```

### 请求参数

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览创建 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">操作当前的状态。<code>in_progress</code> 已受理，正在生成（首次提交通常是这个） / <code>unknown</code> 请求已发出但没有拿到生成平台的明确答复，生成可能已经开始，不要自动重新提交，用 查询操作详情 查询 / <code>needs_input</code> 生成已完成，等待雇佣 / <code>succeeded</code> 数字员工已建好 / <code>failed</code> 生成失败 / <code>canceled</code> 已取消。后四种只会在重复提交同一个令牌、而操作已经走到那一步时出现</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，<code>op_</code> 开头。作为 查询操作详情、预览雇佣、提交雇佣 路径里的 <code>operationRef</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runRef</code></span><span class="field-type">string</span></div><div class="field-description">生成平台的任务引用，<code>run_</code> 开头。<code>unknown</code> 时为空字符串。调用方一般不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>preparationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次提交对应的定稿引用，同 预览创建 的 <code>preparationRef</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">建好的数字员工引用，<code>agt_</code> 开头。还没建出时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期，或生成平台认为定稿内容已过期。回到 预览创建 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌不是创建数字员工的令牌、提交者与预览者不是同一个安装、用户、企业，或预览之后材料等输入发生了变化。回到 预览创建 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业余额不足以支付生成费用，没有开始生成。错误的 <code>data</code> 里带 <code>balance</code>（当前余额）、<code>estimateCost</code>（预估费用）、<code>rechargeUrl</code>（充值地址），<code>userMessage</code> 里也带充值地址</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再开始一次生成，而是返回第一次提交对应的那个操作的当前状态。网络超时后用同一个令牌重发是安全的。
- `state` 为 `unknown` 时仍是成功响应（`ok` 为 `true`）并带 `operationRef`。之后用 查询操作详情 查询这个操作，服务端会向生成平台核对；不要重新预览再提交，否则可能重复生成、重复扣费。
- `in_progress` 只表示生成平台已受理。生成需要一段时间，期间用 查询操作详情 轮询。
- 费用按实际消耗从企业余额扣除，预览创建 的预估金额仅供参考。
- 生成平台明确拒绝（返回上面的错误码）时没有开始生成，对应的操作记为失败。解决问题后（如充值）回到 预览创建 重新预览，用新的令牌提交。
- 生成平台给出的其它答复（包括它报告“已有创建在进行”）以及网络超时，服务端都不当作明确拒绝，而是返回 `state` 为 `unknown` 的成功响应，按上面 `unknown` 的做法处理（用 查询操作详情 查询，不重新提交）。
- 请求体只接受 `confirmToken` 一个字段，多传会返回 `INVALID_ARGUMENT`。
