---
layout: openapi
title: 提交业务属性修改
api_method: POST
api_path: /api/v1/agents/{agent}/business-attributes/confirm
api_summary: 提交业务属性修改
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_example/business-attributes/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken":"cfm_example"}'
api_response: |
  {
    "ok": true,
    "data": {
      "operationRef": "op_0123456789abcdef0",
      "state": "succeeded",
      "phase": "saving",
      "agentRef": "agt_example",
      "name": "售前顾问",
      "employeeId": "agt_example",
      "decided": true,
      "variables": [],
      "saved": true,
      "syncState": "synced"
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 提交业务属性修改

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/business-attributes/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一用户、同一企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">确认并提交员工业务属性变化。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-variables.html">预览业务属性修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 confirmToken</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">结果未知时用 operationRef 查询</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_example/business-attributes/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken":"cfm_example"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "op_0123456789abcdef0",
    "state": "succeeded",
    "phase": "saving",
    "agentRef": "agt_example",
    "name": "售前顾问",
    "employeeId": "agt_example",
    "decided": true,
    "variables": [],
    "saved": true,
    "syncState": "synced"
  },
  "meta": {
    "requestId": "req_0123456789abcdef0123456789abcdef",
    "apiVersion": "v1",
    "protocolVersion": 1
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览业务属性修改 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">操作状态：succeeded / unknown / in_progress</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phase</code></span><span class="field-type">string</span></div><div class="field-description">操作阶段</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工内部编号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>decided</code></span><span class="field-type">bool</span></div><div class="field-description">当前是否已决定</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">当前属性列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">属性字段名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">属性中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">示例默认值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].used</code></span><span class="field-type">string[]</span></div><div class="field-description">使用位置</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].inScript</code></span><span class="field-type">bool</span></div><div class="field-description">是否在话术中引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>saved</code></span><span class="field-type">bool</span></div><div class="field-description">是否已保存</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>syncState</code></span><span class="field-type">string</span></div><div class="field-description">同步状态</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>warning</code></span><span class="field-type">string</span></div><div class="field-description">警告信息</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌与当前员工或状态不一致</span></div></div></div>
</div>

### 业务说明

- state 为 unknown 时不要重复提交，使用 查询操作详情 查询原操作。
- 提交成功后重新查询 查询员工业务属性 确认当前业务属性。
