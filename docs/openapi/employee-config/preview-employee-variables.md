---
layout: openapi
title: 预览业务属性修改
api_method: POST
api_path: /api/v1/agents/{agent}/business-attributes
api_summary: 预览业务属性修改
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_example/business-attributes" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"variables":[{"field":"customer_name","label":"客户姓名","default":"张三","inScript":true}]}'
api_response: |
  {
    "ok": true,
    "data": {
      "agentRef": "agt_example",
      "name": "售前顾问",
      "employeeId": "agt_example",
      "decided": true,
      "variables": [],
      "proposed": [
        {
          "field": "customer_name",
          "label": "客户姓名",
          "default": "张三",
          "used": [],
          "inScript": true
        }
      ],
      "state": "needs_confirm",
      "confirmToken": "cfm_example",
      "expiresAt": "2026-12-23T12:10:00Z"
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 预览业务属性修改

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/business-attributes</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能操作当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览员工业务属性变化，返回确认令牌。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-employee-variables.html">查询员工业务属性</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询现有业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-employee-variables.html">提交业务属性修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_example/business-attributes" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"variables":[{"field":"customer_name","label":"客户姓名","default":"张三","inScript":true}]}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "agentRef": "agt_example",
    "name": "售前顾问",
    "employeeId": "agt_example",
    "decided": true,
    "variables": [],
    "proposed": [
      {
        "field": "customer_name",
        "label": "客户姓名",
        "default": "张三",
        "used": [],
        "inScript": true
      }
    ],
    "state": "needs_confirm",
    "confirmToken": "cfm_example",
    "expiresAt": "2026-12-23T12:10:00Z"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span><span class="field-required">必填</span></div><div class="field-description">新的业务属性列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">属性字段名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">属性中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">属性示例默认值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].used</code></span><span class="field-type">string[]</span><span class="field-required">可选</span></div><div class="field-description">属性引用位置</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].inScript</code></span><span class="field-type">bool</span><span class="field-required">必填</span></div><div class="field-description">是否在话术中引用</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed</code></span><span class="field-type">object[]</span></div><div class="field-description">建议的新属性列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed[].field</code></span><span class="field-type">string</span></div><div class="field-description">属性字段名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed[].label</code></span><span class="field-type">string</span></div><div class="field-description">属性中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed[].default</code></span><span class="field-type">string</span></div><div class="field-description">示例默认值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed[].used</code></span><span class="field-type">string[]</span></div><div class="field-description">使用位置</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>proposed[].inScript</code></span><span class="field-type">bool</span></div><div class="field-description">是否在话术中引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 needs_confirm</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，交给 提交业务属性修改</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认有效期</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">业务属性列表不合法或缺失</span></div></div></div>
</div>

### 业务说明

- 预览不修改员工配置。
- 传空数组表示明确不使用任何业务属性。
