---
layout: openapi
title: 检查参考员工能否用于创建
api_method: GET
api_path: /api/v1/agents/creation/references/{agent}/eligibility
api_summary: 检查参考员工能否用于创建
api_request: |
  curl "$BASE/api/v1/agents/creation/references/agt_bWluZTo0NjAx/eligibility" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "eligible": true,
      "name": "售前顾问小波",
      "industry": "企业服务",
      "scene": "产品咨询回访"
    }
  }
---


# 检查参考员工能否用于创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/references/{agent}/eligibility</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能检查当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在向用户收集业务信息之前，检查本企业的一个数字员工能不能作为参考员工来创建新员工，并返回它的名称、行业和场景，供收集业务信息时作为默认值。只读，不建草稿。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从数字员工列表里取自己名下数字员工的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先确认 <code>modes</code> 里 <code>agent_reference</code> 是开着的</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">检查通过后，把同一个引用作为 <code>referenceAgentRef</code> 传入建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-benchmark.html">检查标杆能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要参考的是标杆时改用它</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/references/agt_bWluZTo0NjAx/eligibility" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "eligible": true,
    "name": "售前顾问小波",
    "industry": "企业服务",
    "scene": "产品咨询回访"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">参考员工的引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是本企业自己的数字员工的引用，传标杆的引用会返回 <code>AGENT_NOT_FOUND</code>（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>eligible</code></span><span class="field-type">bool</span></div><div class="field-description">是否可用。成功时固定为 <code>true</code>；不可用时不返回成功，而是返回错误</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">参考员工的名称（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>industry</code></span><span class="field-type">string</span></div><div class="field-description">参考员工所在的行业，可作为新员工业务信息里“行业”的默认值（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>scene</code></span><span class="field-type">string</span></div><div class="field-description">参考员工的业务场景，可作为新员工业务信息里“场景”的默认值（最长 128）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不是本企业自己的数字员工（如传了标杆的引用），或这个员工不存在、属于别的企业。<code>userMessage</code> 是给用户看的说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个员工还没有可参考的话术，不能拿来生成新员工。错误响应的 <code>data.reason</code> 为 <code>reference_not_ready</code></span></div></div></div>
</div>

### 业务说明

- 参考员工只是被读取：新员工按它当前的版本改写生成，原员工不会被修改。
- 参考员工与标杆只能二选一。
