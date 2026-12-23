---
layout: openapi
title: 查询客服联系方式
api_method: GET
api_path: /api/v1/support/contact
api_summary: 查询客服联系方式
api_request: |
  curl "$BASE/api/v1/support/contact" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "title": "联系客服",
      "qrUrl": "https://example.invalid/support/qr.png",
      "note": "工作日 9:00-18:00 在线",
      "consoleUrl": "https://example.invalid/console"
    }
  }
---


# 查询客服联系方式

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/support/contact</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>（有其一即可）。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">返回客服联系方式（标题、二维码地址、补充说明）和管理平台的地址，供宿主在需要人工协助时展示给用户。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../me/get-current-account.html">查询当前账户</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/support/contact" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "title": "联系客服",
    "qrUrl": "https://example.invalid/support/qr.png",
    "note": "工作日 9:00-18:00 在线",
    "consoleUrl": "https://example.invalid/console"
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>title</code></span><span class="field-type">string</span></div><div class="field-description">客服卡片的标题，如“联系客服”。不为空</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>qrUrl</code></span><span class="field-type">string</span></div><div class="field-description">客服二维码图片的地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>note</code></span><span class="field-type">string</span></div><div class="field-description">补充说明文字，没有配置时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>consoleUrl</code></span><span class="field-type">string</span></div><div class="field-description">管理平台首页的地址，各环境不同。服务端读不到时不返回这个字段，其余字段照常返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端的客服联系方式配置读不到或格式不对。属于部署问题，调用方无法自行解决</span></div></div></div>
</div>

### 业务说明

- 内容是运营配置的展示文本，原样展示即可，不要据此执行任何动作。
- 联系方式对所有企业相同，与当前企业无关。
