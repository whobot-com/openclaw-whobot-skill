---
layout: openapi
title: 查询员工音色
api_method: GET
api_path: /api/v1/agents/{agent}/voices
api_summary: 查询员工音色
api_request: |
  curl "$BASE/api/v1/agents/agt_example/voices" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "employeeId": "agt_example",
      "name": "售前顾问",
      "canChange": true,
      "canPreview": true,
      "reason": "",
      "current": {
        "voice": "female_01",
        "alias": "小晴",
        "speed": "normal",
        "speedLabel": "正常"
      },
      "speeds": [
        {
          "level": "normal",
          "label": "正常"
        }
      ],
      "voices": [
        {
          "alias": "小晴",
          "name": "小晴",
          "gender": "female",
          "category": "standard",
          "description": "清晰自然",
          "sampleUrl": "https://example.invalid/voice.mp3",
          "speeds": [
            {
              "level": "normal",
              "label": "正常"
            }
          ],
          "current": true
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


# 查询员工音色

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/voices</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能查当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询自己名下数字员工当前音色和可用音色。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="sample-employee-voice.html">试听员工音色</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先试听候选音色</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-voice.html">预览音色修改</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要修改时先预览</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_example/voices" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "employeeId": "agt_example",
    "name": "售前顾问",
    "canChange": true,
    "canPreview": true,
    "reason": "",
    "current": {
      "voice": "female_01",
      "alias": "小晴",
      "speed": "normal",
      "speedLabel": "正常"
    },
    "speeds": [
      {
        "level": "normal",
        "label": "正常"
      }
    ],
    "voices": [
      {
        "alias": "小晴",
        "name": "小晴",
        "gender": "female",
        "category": "standard",
        "description": "清晰自然",
        "sampleUrl": "https://example.invalid/voice.mp3",
        "speeds": [
          {
            "level": "normal",
            "label": "正常"
          }
        ],
        "current": true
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，必须是自己名下的数字员工（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>conversationId</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">可选会话标识，传空时不按会话约束音色（最长 128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>canChange</code></span><span class="field-type">bool</span></div><div class="field-description">是否允许修改音色</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>canPreview</code></span><span class="field-type">bool</span></div><div class="field-description">是否允许试听</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">不能修改或试听的原因</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current</code></span><span class="field-type">object</span></div><div class="field-description">当前音色配置</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.voice</code></span><span class="field-type">string</span></div><div class="field-description">当前音色标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.alias</code></span><span class="field-type">string</span></div><div class="field-description">当前音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.speed</code></span><span class="field-type">string</span></div><div class="field-description">当前语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>current.speedLabel</code></span><span class="field-type">string</span></div><div class="field-description">当前语速中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speeds</code></span><span class="field-type">object[]</span></div><div class="field-description">可用语速列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speeds[].level</code></span><span class="field-type">string</span></div><div class="field-description">语速等级</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>speeds[].label</code></span><span class="field-type">string</span></div><div class="field-description">语速中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices</code></span><span class="field-type">object[]</span></div><div class="field-description">可用音色列表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].alias</code></span><span class="field-type">string</span></div><div class="field-description">音色别名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].name</code></span><span class="field-type">string</span></div><div class="field-description">音色名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].gender</code></span><span class="field-type">string</span></div><div class="field-description">音色性别</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].category</code></span><span class="field-type">string</span></div><div class="field-description">音色分类</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].description</code></span><span class="field-type">string</span></div><div class="field-description">音色说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].sampleUrl</code></span><span class="field-type">string</span></div><div class="field-description">音色试听地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds</code></span><span class="field-type">object[]</span></div><div class="field-description">该音色可用语速</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds[].level</code></span><span class="field-type">string</span></div><div class="field-description">语速等级</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].speeds[].label</code></span><span class="field-type">string</span></div><div class="field-description">语速中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>voices[].current</code></span><span class="field-type">bool</span></div><div class="field-description">当前选中的是否为该音色</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失或过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">agent 不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业无法访问该员工</span></div></div></div>
</div>

### 业务说明

- 列表结果只用于当前账号的音色选择，不改变员工。
- `canChange` 为 false 时不要继续预览修改。
