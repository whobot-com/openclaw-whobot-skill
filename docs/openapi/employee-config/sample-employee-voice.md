---
layout: openapi
title: 试听员工音色
api_method: POST
api_path: /api/v1/agents/{agent}/voices/sample
api_summary: 试听员工音色
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_example/voices/sample" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"voice":"female_01","speed":"normal"}'
api_response: |
  {
    "ok": true,
    "data": {
      "audioUrl": "https://example.invalid/sample.mp3",
      "voice": "female_01",
      "alias": "小晴",
      "speed": "normal",
      "speedLabel": "正常",
      "text": "您好，欢迎致电。"
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 试听员工音色

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/voices/sample</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能试听当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为当前员工生成音色试听，不修改员工配置。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-employee-voices.html">查询员工音色</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从音色列表选取候选音色</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-voice.html">预览音色修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认试听效果后预览修改</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_example/voices/sample" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"voice":"female_01","speed":"normal"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "audioUrl": "https://example.invalid/sample.mp3",
    "voice": "female_01",
    "alias": "小晴",
    "speed": "normal",
    "speedLabel": "正常",
    "text": "您好，欢迎致电。"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voice</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">候选音色标识（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speed</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">候选语速（最长 32）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>audioUrl</code></span><span class="field-type">string</span></div><div class="field-description">试听音频地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voice</code></span><span class="field-type">string</span></div><div class="field-description">试听音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>alias</code></span><span class="field-type">string</span></div><div class="field-description">音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speed</code></span><span class="field-type">string</span></div><div class="field-description">语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">语速中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>text</code></span><span class="field-type">string</span></div><div class="field-description">试听文本</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">音色或语速参数不合法</span></div></div></div>
</div>

### 业务说明

- 试听不会创建操作，也不会改变当前音色。
- 只试听当前员工可用的音色。
