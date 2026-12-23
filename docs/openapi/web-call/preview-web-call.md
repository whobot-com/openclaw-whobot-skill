---
layout: openapi
title: 预览网页通话
api_method: POST
api_path: /api/v1/web-calls:preview
api_summary: 预览网页通话
api_request: |
  curl -X POST "$BASE/api/v1/web-calls:preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "attributes": {"称呼": "王先生"}
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
      "quote": "免费",
      "expiresAt": "2026-12-06T10:10:00Z",
      "confirm": {
        "title": "网页通话",
        "items": [
          {
            "label": "数字员工",
            "value": "产品体验官 · 丹丹"
          },
          {
            "label": "费用",
            "value": "免费"
          },
          {
            "label": "称呼",
            "value": "王先生"
          }
        ]
      }
    }
  }
---


# 预览网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls:preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。标杆数字员工需要授权范围 <code>benchmark:webrtc</code>，自己名下的数字员工需要 <code>owned:webrtc</code>。只有安装凭证不能调用。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验数字员工和业务属性，返回给用户看的确认卡片和一次性的确认令牌。不创建通话，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认它支持网页通话（<code>actions</code> 里有 <code>web_call</code>）以及需要哪些业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../phone-trial/get-phone-call.html">查询通话结果</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">电话没打通且 <code>fallback.via</code> 为 <code>web</code> 时，用 <code>fallback.agent</code> 作为本接口的 <code>agent</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-web-call.html">提交网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../phone-trial/preview-phone-trial.html">预览电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同一个数字员工想改用电话体验时走电话试拨</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/web-calls:preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "attributes": {"称呼": "王先生"}
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
    "quote": "免费",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "网页通话",
      "items": [
        {
          "label": "数字员工",
          "value": "产品体验官 · 丹丹"
        },
        {
          "label": "费用",
          "value": "免费"
        },
        {
          "label": "称呼",
          "value": "王先生"
        }
      ]
    }
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，或 查询通话结果 的 <code>fallback.agent</code>。<code>agt_</code> 开头，不透明，原样传回，不要自行拼接（长度 5～128，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>attributes</code></span><span class="field-type">map[string]string</span><span class="field-required">可选</span></div><div class="field-description">业务属性。键是该数字员工 <code>trialAttributes</code> 里的属性名，值是用户提供的内容。标杆数字员工只接受它声明过的属性名，传了别的返回 <code>INVALID_ARGUMENT</code></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span></div><div class="field-description">请求里的数字员工引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。交给 提交网页通话 提交，只能用一次，10 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>quote</code></span><span class="field-type">string</span></div><div class="field-description">费用说明。标杆数字员工为“免费”，自己名下的数字员工为“按平台实际计费”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间（签发后 10 分钟），RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“网页通话”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示：数字员工、费用，随后是各业务属性</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在，或当前账号看不到它</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不支持网页通话（<code>actions</code> 里没有 <code>web_call</code>）</span></div></div></div>
</div>

### 业务说明

- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 数字员工、费用、业务属性都绑定在确认令牌上，提交时用的就是卡片上展示的内容。用户要改属性时，重新调用本接口拿新的令牌。
- 当前已经有一通网页通话时，预览照常返回，卡片上不会提示；提交时上一通会被结束。
- 请求体不接受契约之外的字段，多传会返回 `INVALID_ARGUMENT`。
