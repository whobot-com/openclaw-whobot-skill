---
layout: openapi
title: 查询员工业务属性
api_method: GET
api_path: /api/v1/agents/{agent}/business-attributes
api_summary: 查询员工业务属性
api_request: |
  curl "$BASE/api/v1/agents/agt_example/business-attributes" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "agentRef": "agt_example",
      "name": "售前顾问",
      "employeeId": "agt_example",
      "decided": true,
      "variables": [
        {
          "field": "customer_name",
          "label": "客户姓名",
          "default": "张三",
          "used": [
            "开场白"
          ],
          "inScript": true
        }
      ]
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 查询员工业务属性

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/business-attributes</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能查当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询自己名下数字员工的业务属性。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-variables.html">预览业务属性修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">修改业务属性前先预览</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_example/business-attributes" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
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
    "variables": [
      {
        "field": "customer_name",
        "label": "客户姓名",
        "default": "张三",
        "used": [
          "开场白"
        ],
        "inScript": true
      }
    ]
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

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工内部编号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>decided</code></span><span class="field-type">bool</span></div><div class="field-description">是否已经决定业务属性</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">当前业务属性列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">属性字段名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">属性中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">示例默认值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].used</code></span><span class="field-type">string[]</span></div><div class="field-description">使用位置列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].inScript</code></span><span class="field-type">bool</span></div><div class="field-description">是否在话术中引用</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
</div>

### 业务说明

- 仅读取当前员工可用的业务属性，不修改配置。
