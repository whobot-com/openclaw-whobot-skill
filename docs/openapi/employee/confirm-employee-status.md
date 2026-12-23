---
layout: openapi
title: 提交上岗状态变更
api_method: POST
api_path: /api/v1/agents/{agent}/status/confirm
api_summary: 提交上岗状态变更
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "operationRef": "op_0123456789abcdef0",
      "kind": "employee_status",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "name": "售前顾问",
      "action": "toWork",
      "actionLabel": "上岗",
      "workStatus": "active",
      "statusLabel": "工作中",
      "warning": "",
      "fee": {
        "amount": "0.0000",
        "currency": "CNY",
        "free": true
      }
    }
  }
---


# 提交上岗状态变更

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一个安装、同一个用户、同一个企业，且路径里的 <code>agent</code> 与预览时相同。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交状态调整。服务端先重新读取员工状态，与预览时一致才提交，并登记为一条 <code>employee_status</code> 操作。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-status.html">预览上岗状态变更</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>unknown</code> 时，用 <code>operationRef</code> 查询这次操作；服务端读取员工当前状态判定是否生效，不会重新提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-employee-status.html">查询上岗状态</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交成功后可再读一次状态确认</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "operationRef": "op_0123456789abcdef0",
    "kind": "employee_status",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "action": "toWork",
    "actionLabel": "上岗",
    "workStatus": "active",
    "statusLabel": "工作中",
    "warning": "",
    "fee": {
      "amount": "0.0000",
      "currency": "CNY",
      "free": true
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，必须与 预览上岗状态变更 预览时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览上岗状态变更 返回的确认令牌（长度 1～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次提交的结果。<code>succeeded</code> 上游已受理这次调整 / <code>unknown</code> 结果不确定，调整可能已经生效，不要重新提交，用 查询操作详情 查询 / <code>in_progress</code> 同一令牌的上一次提交还没有登记结果（仅重复提交时可能出现），用 查询操作详情 查询 / <code>failed</code> 重复提交一个已经失败的令牌时返回，失败原因在 <code>warning</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，<code>op_</code> 开头，固定 20 位，作为 查询操作详情 路径里的操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">操作类型，固定为 <code>employee_status</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span></div><div class="field-description">提交的调整，取值同 预览上岗状态变更 的 <code>action</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actionLabel</code></span><span class="field-type">string</span></div><div class="field-description">调整的中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workStatus</code></span><span class="field-type">string</span></div><div class="field-description">提交成功后重新读到的上岗状态，取值同 查询上岗状态。<code>unknown</code> 时，或提交后读取状态失败时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>statusLabel</code></span><span class="field-type">string</span></div><div class="field-description"><code>workStatus</code> 的中文名称，<code>workStatus</code> 为空时也为空</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>warning</code></span><span class="field-type">string</span></div><div class="field-description">平台给出的提醒，需要转告用户（例如已上岗但坐席费未缴）。没有时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">这次调整本身的费用，固定免费</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>0.0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.free</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是状态调整的令牌、提交者与预览者不是同一个安装、用户、企业、路径里的员工与预览时不同，或员工状态在预览之后已经变化。这次调整没有提交，需要从 查询上岗状态 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再调整一次，而是返回第一次登记的结果。
- 上游明确拒绝时，本接口直接返回错误，错误信息说明原因；这次操作记为失败，确认令牌作废，要重试需回到 预览上岗状态变更 重新预览。
- `unknown` 的收尾：调用 查询操作详情 时服务端读取员工当前状态，已是目标状态记为成功，仍是原状态记为失败，变成了别的状态也记为失败并说明无法确认。整个过程不会重新提交。
- `workStatus` 是提交后实际读回的状态，不是按调整推算的目标状态。
