---
layout: openapi
title: 退出授权
api_method: POST
api_path: /api/v1/auth/phone/tokens/revoke
api_summary: 退出授权
api_request: |
  curl -X POST "$BASE/api/v1/auth/phone/tokens/revoke" \
    -H "Content-Type: application/json" \
    -d '{"token":"'$REFRESH_TOKEN'","tokenTypeHint":"refresh_token"}'
api_response: |
  HTTP 204，无响应体。
---


# 退出授权

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens/revoke</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。令牌本身就是本次请求的凭证。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">吊销访问令牌或刷新令牌，结束授权。</div></div></div>
</div>

### 关联接口

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens/revoke" \
  -H "Content-Type: application/json" \
  -d '{"token":"'$REFRESH_TOKEN'","tokenTypeHint":"refresh_token"}'
```

### 响应示例

```text
HTTP 204，无响应体。
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>token</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要吊销的访问令牌或刷新令牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tokenTypeHint</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">可选令牌类型提示，<code>access_token</code> 或 <code>refresh_token</code></div></div>
</div>

### 响应参数

无

### 错误码

无

### 业务说明

- 吊销刷新令牌可以让这次授权彻底失效。
