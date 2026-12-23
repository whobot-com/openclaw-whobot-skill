---
layout: openapi
title: 提交重试
api_method: POST
api_path: /api/v1/operations/{operationRef}/retry
api_summary: 提交重试
api_request: |
  curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0/retry" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "in_progress",
      "operationRef": "op_0123456789abcdef0",
      "runRef": "run_0123456789abcdef",
      "attempt": "rty_3f9a1c7e5b2d4a6f8e0c"
    }
  }
---


# 提交重试

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/retry</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览重试时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交重试，让原来的创建从失败的那一步继续。不会产生新的操作，之后继续查询原来的操作引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-operation-retry.html">预览重试</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交后用同一个 <code>operationRef</code> 继续查询创建进展</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0/retry" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_0123456789abcdef0",
    "runRef": "run_0123456789abcdef",
    "attempt": "rty_3f9a1c7e5b2d4a6f8e0c"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要重试的操作引用，必须与 预览重试 预览时用的是同一个（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览重试 返回的确认令牌（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">重试提交后原操作的状态。<code>in_progress</code> 已接着做，继续用 查询操作详情 查询 / <code>succeeded</code> 已完成 / <code>failed</code> 仍然失败 / <code>needs_input</code> 内容已生成，等用户雇佣 / <code>canceled</code> 已取消 / <code>unknown</code> 结果不确定，不要再次重试，稍后用 查询操作详情 查询原操作。<code>needs_confirm</code> 只在没有带确认令牌时出现，而本接口的 <code>confirmToken</code> 是必填的，正常调用不会遇到</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">原操作的引用，同请求路径里的 <code>operationRef</code>。重试不会产生新的操作</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runRef</code></span><span class="field-type">string</span></div><div class="field-description">生成任务的引用，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>attempt</code></span><span class="field-type">string</span></div><div class="field-description">这一次重试的标识，同 预览重试 返回的 <code>attempt</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回；取确认令牌请用 预览重试</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recomputesGeneration</code></span><span class="field-type">bool</span></div><div class="field-description">重试是否会重新生成内容。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回，结构与 预览重试 的 <code>confirm</code> 相同</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，同 预览重试</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，UTC，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，同 预览重试</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是这个操作的重试令牌，提交者与预览者不是同一个安装、用户、企业，或预览之后操作的状态已经变化。重新调 预览重试 预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个操作不是创建数字员工的操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的</span></div></div></div>
</div>

### 业务说明

- 重试是让原来的创建接着做，不是新建：操作引用不变，已经生成的内容是否沿用以 预览重试 卡片上的说明为准。
- 幂等：同一个 `confirmToken` 重复提交，不会再触发一次重试，而是返回第一次记录的结果。网络超时后可以用同一个令牌重发。
- `state` 为 `unknown` 时，重试请求可能已经生效。不要重新预览再提交，也不要回到 预览创建 / 提交创建 重新创建；过一会儿用 查询操作详情 查询原操作。
- 被上游明确拒绝时返回对应的错误码，原操作保持失败状态。要再试，回到 预览重试 重新预览。
