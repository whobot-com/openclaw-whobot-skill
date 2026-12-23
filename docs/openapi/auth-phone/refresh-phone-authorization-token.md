---
layout: openapi
title: 刷新访问令牌
api_method: POST
api_path: /api/v1/auth/phone/tokens/refresh
api_summary: 刷新访问令牌
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/tokens/refresh" \
    -H "Content-Type: application/json" \
    -d '{"refreshToken":"'$REFRESH_TOKEN'"}'
api_response: |
  {
    "access_token": "$ACCESS_TOKEN",
    "refresh_token": "$REFRESH_TOKEN_2",
    "token_type": "bearer",
    "expires_in": 28800,
    "scope": "openid offline_access"
  }
---


# 刷新访问令牌

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens/refresh</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。刷新令牌本身就是本次请求的凭证。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用刷新令牌换取一对新的访问令牌和刷新令牌。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="exchange-phone-authorization-token.html">换取访问令牌</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供上一次换取的刷新令牌</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens/refresh" \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"'$REFRESH_TOKEN'"}'
```

### 响应示例

```json
{
  "access_token": "$ACCESS_TOKEN",
  "refresh_token": "$REFRESH_TOKEN_2",
  "token_type": "bearer",
  "expires_in": 28800,
  "scope": "openid offline_access"
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>refreshToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">当前持有的刷新令牌</div></div>
</div>

### 响应参数

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>access_token</code></span><span class="field-type">string</span></div><div class="field-description">新的API 访问令牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>refresh_token</code></span><span class="field-type">string</span></div><div class="field-description">新的刷新令牌，必须覆盖保存旧值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>token_type</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>bearer</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expires_in</code></span><span class="field-type">int</span></div><div class="field-description">访问令牌有效秒数（最小 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>id_token</code></span><span class="field-type">string</span></div><div class="field-description">OpenID 身份令牌，客户业务调用不使用</div></div>
</div>

### 错误码

无

### 业务说明

- 每次刷新返回新的刷新令牌。成功后立即覆盖保存，避免继续使用旧令牌。
