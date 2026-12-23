---
layout: openapi
title: 换取访问令牌
api_method: POST
api_path: /api/v1/auth/phone/tokens
api_summary: 换取访问令牌
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/tokens" \
    -H "Content-Type: application/json" \
    -d '{"sessionId":"'$AUTH_SESSION'"}'
api_response: |
  {
    "access_token": "$ACCESS_TOKEN",
    "refresh_token": "$REFRESH_TOKEN",
    "token_type": "bearer",
    "expires_in": 28800,
    "scope": "openid offline_access"
  }
---


# 换取访问令牌

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用已通过短信校验的授权会话换取访问令牌和刷新令牌。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="verify-phone-authorization-sms.html">校验登录验证码</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">短信校验必须已经通过</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="refresh-phone-authorization-token.html">刷新访问令牌</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">访问令牌到期前用刷新令牌换新令牌</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens" \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"'$AUTH_SESSION'"}'
```

### 响应示例

```json
{
  "access_token": "$ACCESS_TOKEN",
  "refresh_token": "$REFRESH_TOKEN",
  "token_type": "bearer",
  "expires_in": 28800,
  "scope": "openid offline_access"
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>sessionId</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</div></div>
</div>

### 响应参数

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>access_token</code></span><span class="field-type">string</span></div><div class="field-description">API 访问令牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>refresh_token</code></span><span class="field-type">string</span></div><div class="field-description">用于刷新访问令牌的刷新令牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>token_type</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>bearer</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expires_in</code></span><span class="field-type">int</span></div><div class="field-description">访问令牌有效秒数（最小 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>id_token</code></span><span class="field-type">string</span></div><div class="field-description">OpenID 身份令牌，客户业务调用不使用</div></div>
</div>

### 错误码

无

### 业务说明

- 访问令牌只在 `Authorization: Bearer` 请求头中使用，不要放进 URL。
- 换取失败时不要自动重新发送短信；先根据错误决定是否回到 发起手机号授权。
