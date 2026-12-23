---
layout: openapi
title: 预览音色修改
api_method: POST
api_path: /api/v1/agents/{agent}/voices/preview
api_summary: 预览音色修改
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_example/voices/preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"voice":"female_01","speed":"normal"}'
api_response: |
  {
    "ok": true,
    "data": {
      "employeeRef": "agt_example",
      "employeeId": "agt_example",
      "name": "售前顾问",
      "before": {
        "voice": "female_02",
        "alias": "小雪",
        "speed": "normal",
        "speedLabel": "正常"
      },
      "voice": "female_01",
      "speed": "normal",
      "speedLabel": "正常",
      "voices": [],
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


# 预览音色修改

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/voices/preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能操作当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览音色和语速修改，返回确认令牌，不改变员工。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-employee-voices.html">查询员工音色</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">读取当前音色和可用选项</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="sample-employee-voice.html">试听员工音色</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">试听候选音色</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-employee-voice.html">提交音色修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_example/voices/preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"voice":"female_01","speed":"normal"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "employeeRef": "agt_example",
    "employeeId": "agt_example",
    "name": "售前顾问",
    "before": {
      "voice": "female_02",
      "alias": "小雪",
      "speed": "normal",
      "speedLabel": "正常"
    },
    "voice": "female_01",
    "speed": "normal",
    "speedLabel": "正常",
    "voices": [],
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>conversationId</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">可选会话标识（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voice</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">目标音色标识（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speed</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">目标语速（最长 32）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工内部编号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before</code></span><span class="field-type">object</span></div><div class="field-description">修改前的当前音色</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.voice</code></span><span class="field-type">string</span></div><div class="field-description">修改前音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.alias</code></span><span class="field-type">string</span></div><div class="field-description">修改前音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.speed</code></span><span class="field-type">string</span></div><div class="field-description">修改前语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>before.speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">修改前语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voice</code></span><span class="field-type">string</span></div><div class="field-description">目标音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speed</code></span><span class="field-type">string</span></div><div class="field-description">目标语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">目标语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices</code></span><span class="field-type">object[]</span></div><div class="field-description">当前可选音色列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].alias</code></span><span class="field-type">string</span></div><div class="field-description">音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].name</code></span><span class="field-type">string</span></div><div class="field-description">音色名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].gender</code></span><span class="field-type">string</span></div><div class="field-description">音色性别</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].category</code></span><span class="field-type">string</span></div><div class="field-description">音色分类</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].description</code></span><span class="field-type">string</span></div><div class="field-description">音色说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].sampleUrl</code></span><span class="field-type">string</span></div><div class="field-description">试听地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds</code></span><span class="field-type">object[]</span></div><div class="field-description">该音色可选语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds[].level</code></span><span class="field-type">string</span></div><div class="field-description">语速等级</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds[].label</code></span><span class="field-type">string</span></div><div class="field-description">语速名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].current</code></span><span class="field-type">bool</span></div><div class="field-description">当前音色标记</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，交给 提交音色修改</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认有效期</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前员工不允许修改或没有实际变化</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">音色或语速参数不合法</span></div></div></div>
</div>

### 业务说明

- 预览不改变员工，必须等用户确认后调用 提交音色修改。
- 每次预览都会签发确认令牌；令牌过期后重新预览。
