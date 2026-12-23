---
layout: openapi
title: 校验登录验证码
api_method: POST
api_path: /api/v1/auth/phone/sessions/{sessionId}/verify
api_summary: 校验登录验证码
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/verify" \
    -H "Content-Type: application/json" \
    -d '{"code":"123456"}'
api_response: |
  {
    "status": "accepted"
  }
---


# 校验登录验证码

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions/{sessionId}/verify</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验用户收到的登录验证码。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="send-phone-authorization-sms.html">发送登录验证码</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先发送登录验证码</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="exchange-phone-authorization-token.html">换取访问令牌</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">校验成功后换取访问令牌</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/verify" \
  -H "Content-Type: application/json" \
  -d '{"code":"123456"}'
```

### 响应示例

```json
{
  "status": "accepted"
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>sessionId</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>code</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">用户收到的 4～8 位数字验证码（长度 4～8，格式 <code>^[0-9]{4,8}$</code>）</div></div>
</div>

### 响应参数

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>accepted</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>VERIFICATION_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码不正确，请核对后重新输入。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证码不正确</span></div></div></div>
<div class="data-row"><div class="data-key"><code>VERIFICATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码已过期，请重新获取。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">授权会话或验证码已过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">账号平台拒绝登录</span></div></div></div>
</div>

### 业务说明

- 本接口只确认验证码，不返回访问令牌。请继续调用 换取访问令牌。
