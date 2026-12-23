---
layout: openapi
title: 发送登录验证码
api_method: POST
api_path: /api/v1/auth/phone/sessions/{sessionId}/sms
api_summary: 发送登录验证码
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/sms" \
    -H "Content-Type: application/json" \
    -d '{"phone":"13800000000"}'
api_response: |
  {
    "status": "sent",
    "expiresIn": 300
  }
---


# 发送登录验证码

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions/{sessionId}/sms</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">给用户手机号发送登录验证码。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="start-phone-authorization.html">发起手机号授权</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供授权会话引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="verify-phone-authorization-sms.html">校验登录验证码</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户收到短信后提交验证码</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/sms" \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800000000"}'
```

### 响应示例

```json
{
  "status": "sent",
  "expiresIn": 300
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>sessionId</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phone</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">登录手机号，可带国家区号，不要包含空格或短横线（长度 8～20，格式 <code>^[0-9+][0-9]{7,19}$</code>）</div></div>
</div>

### 响应参数

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>sent</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">验证码有效秒数（最小 1）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>RATE_LIMITED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">429</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">请求太频繁了，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">短信发送过于频繁</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">账号平台拒绝发送验证码</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">短信通道暂时不可用</span></div></div></div>
</div>

### 业务说明

- 用户没有收到短信时，可以在限流允许的情况下用同一个授权会话再次发送。
