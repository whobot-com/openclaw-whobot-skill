---
layout: openapi
title: 发起手机号授权
api_method: POST
api_path: /api/v1/auth/phone/sessions
api_summary: 发起手机号授权
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/sessions" \
    -H "Content-Type: application/json" \
    -d '{}'
api_response: |
  {
    "sessionId": "pas_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "expiresIn": 600
  }
---


# 发起手机号授权

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">发起一次手机号短信授权，返回不透明的授权会话引用。</div></div></div>
</div>

### 关联接口

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "sessionId": "pas_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
  "expiresIn": 600
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>space</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">可选目标空间：<code>enterprise</code> 企业空间（默认，不传即可）；<code>personal</code> 个人空间（只使用个人助理时传）</div></div>
</div>

### 响应参数

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>sessionId</code></span><span class="field-type">string</span></div><div class="field-description">授权会话引用，只能原样传给本模块后续接口（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">授权会话有效秒数（最小 1）</div></div>
</div>

### 错误码

无

### 业务说明

- `sessionId` 是不透明引用，不要解析、拼接或当作访问令牌使用。
- 每次调用都会创建新的授权会话。
