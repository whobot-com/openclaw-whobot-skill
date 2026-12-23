---
layout: openapi
title: 检查标杆能否用于创建
api_method: GET
api_path: /api/v1/agents/creation/benchmarks/{agent}/eligibility
api_summary: 检查标杆能否用于创建
api_request: |
  curl "$BASE/api/v1/agents/creation/benchmarks/agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ/eligibility" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "eligible": true
    }
  }
---


# 检查标杆能否用于创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/benchmarks/{agent}/eligibility</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在向用户收集业务信息之前，检查一个标杆数字员工能不能用来创建新员工。检查内容与预览创建时相同。只读，不建草稿。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从数字员工列表里取标杆的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先确认 <code>modes</code> 里 <code>benchmark</code> 是开着的</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">检查通过后，把同一个引用作为 <code>benchmarkRef</code> 传入建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-reference.html">检查参考员工能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要参考的是本企业自己的数字员工时改用它</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/benchmarks/agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ/eligibility" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "eligible": true
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">标杆数字员工的引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是标杆的引用，传自己名下数字员工的引用会返回 <code>AGENT_NOT_FOUND</code>（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>eligible</code></span><span class="field-type">bool</span></div><div class="field-description">是否可用。成功时固定为 <code>true</code>；不可用时不返回成功，而是返回错误</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不是标杆的引用，或这个标杆不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个标杆不能用来创建。错误响应的 <code>data.reason</code> 说明原因：<code>benchmark_needs_human</code> 标杆带有需要人工配置的能力，不能自助创建 / <code>benchmark_delisted</code> 标杆已下架 / <code>action_unavailable</code> 该创建方式未开放。<code>userMessage</code> 是给用户看的说明</span></div></div></div>
</div>

### 业务说明

- 检查通过不代表之后一定能创建：预览创建（预览创建）时会再检查一次，标杆在这期间下架同样会被拒。
- 不通过时不要继续问用户业务信息，直接把 `userMessage` 告诉用户，请他换一个标杆。
