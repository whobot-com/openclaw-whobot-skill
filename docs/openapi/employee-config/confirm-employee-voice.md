---
layout: openapi
title: 提交音色修改
api_method: POST
api_path: /api/v1/agents/{agent}/voices/confirm
api_summary: 提交音色修改
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_example/voices/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken":"cfm_example"}'
api_response: |
  {
    "ok": true,
    "data": {
      "operationRef": "ops_voice_example",
      "state": "succeeded",
      "employeeRef": "agt_example",
      "employeeId": "agt_example",
      "name": "售前顾问",
      "before": {
        "voice": "female_02",
        "alias": "小雪",
        "speed": "normal",
        "speedLabel": "正常"
      },
      "current": {
        "voice": "female_01",
        "alias": "小晴",
        "speed": "normal",
        "speedLabel": "正常"
      },
      "voice": "female_01",
      "speed": "normal",
      "speedLabel": "正常"
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 提交音色修改

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/voices/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一用户、同一企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">确认并提交员工音色修改。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-voice.html">预览音色修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 confirmToken</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">结果未知时用 operationRef 查询</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_example/voices/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken":"cfm_example"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "ops_voice_example",
    "state": "succeeded",
    "employeeRef": "agt_example",
    "employeeId": "agt_example",
    "name": "售前顾问",
    "before": {
      "voice": "female_02",
      "alias": "小雪",
      "speed": "normal",
      "speedLabel": "正常"
    },
    "current": {
      "voice": "female_01",
      "alias": "小晴",
      "speed": "normal",
      "speedLabel": "正常"
    },
    "voice": "female_01",
    "speed": "normal",
    "speedLabel": "正常"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览音色修改 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">操作状态：succeeded / unknown / in_progress</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工内部编号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before</code></span><span class="field-type">object</span></div><div class="field-description">修改前音色</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.voice</code></span><span class="field-type">string</span></div><div class="field-description">修改前音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.alias</code></span><span class="field-type">string</span></div><div class="field-description">修改前音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.speed</code></span><span class="field-type">string</span></div><div class="field-description">修改前语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">修改前语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current</code></span><span class="field-type">object</span></div><div class="field-description">修改后当前音色</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.voice</code></span><span class="field-type">string</span></div><div class="field-description">当前音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.alias</code></span><span class="field-type">string</span></div><div class="field-description">当前音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.speed</code></span><span class="field-type">string</span></div><div class="field-description">当前语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">当前语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voice</code></span><span class="field-type">string</span></div><div class="field-description">提交的目标音色</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speed</code></span><span class="field-type">string</span></div><div class="field-description">提交的目标语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">目标语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>conversationId</code></span><span class="field-type">string</span></div><div class="field-description">可选的会话标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>label</code></span><span class="field-type">string</span></div><div class="field-description">操作标签</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>warning</code></span><span class="field-type">string</span></div><div class="field-description">需要提示的警告</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌与当前员工或状态不一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前员工不允许修改</span></div></div></div>
</div>

### 业务说明

- state 为 unknown 时不要重复提交，使用 查询操作详情 查询原操作。
- 提交成功后重新查询 查询员工音色 确认当前音色。
