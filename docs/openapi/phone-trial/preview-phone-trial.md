---
layout: openapi
title: 预览电话试拨
api_method: POST
api_path: /api/v1/phone-trials:preview
api_summary: 预览电话试拨
api_request: |
  curl -X POST "$BASE/api/v1/phone-trials:preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "phone": "13800000000",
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
        "title": "电话试打",
        "expiresAt": "2026-12-06T10:10:00Z",
        "items": [
          {
            "label": "数字员工",
            "value": "产品体验官 · 丹丹"
          },
          {
            "label": "目标号码",
            "value": "13800000000"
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


# 预览电话试拨

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials:preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。标杆数字员工需要授权范围 <code>benchmark:call</code>，自己名下的数字员工需要 <code>owned:call</code>。只有安装凭证不能调用。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验数字员工、目标号码和业务属性，返回给用户看的确认卡片和一次性的确认令牌。不发短信，不拨号，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认它支持电话（<code>actions</code> 里有 <code>phone_call</code>）以及需要哪些业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-phone-trial.html">提交电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../web-call/preview-web-call.html">预览网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工不支持电话或是呼入类型时，改走网页通话</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials:preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "phone": "13800000000",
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
      "title": "电话试打",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {
          "label": "数字员工",
          "value": "产品体验官 · 丹丹"
        },
        {
          "label": "目标号码",
          "value": "13800000000"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。<code>agt_</code> 开头，不透明，原样传回，不要自行拼接（长度 5～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phone</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">目标手机号，中国大陆手机号，可带 <code>+86</code> 前缀、空格或短横线。不传时打给登录账号的手机号（长度 10～20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>attributes</code></span><span class="field-type">map[string]string</span><span class="field-required">可选</span></div><div class="field-description">业务属性。键是该数字员工 <code>trialAttributes</code> 里的属性名，值是用户提供的内容；必填属性缺失时返回 <code>INVALID_ARGUMENT</code>，错误信息里写明缺哪一项</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>place</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">已停用。旧版 Skill 仍会传，服务端不读取（格式 <code>^plc_[0-9a-f]{24}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>loginPhoneAttribute</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">已停用。传了会返回 <code>INVALID_ARGUMENT</code>（长度 1～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span></div><div class="field-description">请求里的数字员工引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌。交给 提交电话试拨 提交，只能用一次，10 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>quote</code></span><span class="field-type">string</span></div><div class="field-description">费用说明。<code>免费</code> 标杆数字员工试拨 / <code>按平台实际计费</code> 自己名下的数字员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“电话试打”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">同外层 <code>expiresAt</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示：数字员工、目标号码、费用，随后是各业务属性</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容。其中“目标号码”是完整号码，这是所有响应里唯一出现完整号码的地方</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.notes</code></span><span class="field-type">string[]</span></div><div class="field-description">卡片下方的补充提示。电话试拨当前不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在，或当前账号看不到它</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不支持电话试拨。呼入类型的数字员工会在错误信息里提示改为自行拨打体验号码或用网页通话</span></div></div></div>
</div>

### 业务说明

- 预览会重新读取数字员工的当前状态，所以预览通过不代表提交时一定能拨：提交时会再校验一次。
- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 目标号码、业务属性、费用都绑定在确认令牌上。用户要改号码或属性时，重新调用本接口拿新的令牌。
