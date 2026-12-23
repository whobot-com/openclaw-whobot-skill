---
layout: openapi
title: 提交网页通话
api_method: POST
api_path: /api/v1/web-calls
api_summary: 提交网页通话
api_request: |
  curl -X POST "$BASE/api/v1/web-calls" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "prepared",
      "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "callRef": "c4lr9xw2tn6yb8qe1zs5",
      "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw",
      "expiresAt": "2026-12-06T10:05:00Z"
    }
  }
---


# 提交网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览网页通话。必须与预览时是同一个安装、同一个用户、同一个企业。登录账号必须有手机号。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌创建一通网页通话，返回通话链接和通话引用。同一安装已有当前通话时，先结束它再创建新的。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-web-call.html">预览网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-web-call-current.html">查询当前网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">浏览器通话时，让用户打开 <code>launchUrl</code> 后长轮询等结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">兑换通话凭证</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话时，从 <code>launchUrl</code> 取出票据和 Origin 兑换 SIP 凭证</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-web-call.html">查询指定网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>callRef</code> 查这通通话的状态和结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="delete-web-call-current.html">取消当前网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户不想打了时取消</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/web-calls" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "prepared",
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "callRef": "c4lr9xw2tn6yb8qe1zs5",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw",
    "expiresAt": "2026-12-06T10:05:00Z"
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览网页通话 返回的确认令牌（长度 20～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description"><code>prepared</code> 通话已创建，等待打开链接 / <code>unknown</code> 通话可能已创建，但服务端没能记下这次提交，这时只返回 <code>state</code> 和 <code>callRef</code>，不要自动重试</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span></div><div class="field-description">这通通话的数字员工引用，即预览时的 <code>agent</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callRef</code></span><span class="field-type">string</span></div><div class="field-description">通话引用，不透明字符串。作为 查询指定网页通话 路径里的 <code>callRef</code>，也用来和 查询当前网页通话 的返回比对是不是同一通通话。它不是凭证</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>launchUrl</code></span><span class="field-type">string</span></div><div class="field-description">通话链接，形如 <code>https://&lt;通话页域名&gt;/web-call?n=...#launch=&lt;票据&gt;</code>。<code>#launch=</code> 后面是一次性票据（兑换通话凭证 的 <code>launchTicket</code>），协议加主机是 兑换通话凭证 ～ 关闭未接通的通话 要带的 <code>Origin</code>。原样交给用户，不要改写、缩短或记入日志</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">链接的到期时间，RFC 3339 格式。到期前没有打开（兑换）的通话会变成 <code>expired</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）。需要回到 预览网页通话 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">不是网页通话的确认令牌，或提交者与预览者不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后该数字员工被删除或下架</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CALL_ALREADY_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">已有一通进行中的网页通话。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一安装的另一次提交正在创建通话（约 40 秒内），本次没有创建。稍后重新预览再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_RESULT_UNKNOWN</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">结果还不确定，可能已经生效，请不要重复操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">创建请求发出后没有拿到上游的明确答复，通话可能已创建。不要自动重试；用 查询当前网页通话 查看当前通话，或重新预览后再提交（会顶替掉不确定的那一通）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游明确拒绝创建通话，本次没有创建</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再创建一通，而是原样返回第一次的结果（包括失败时的错误码）。网络超时后可以用同一个令牌重发。
- 顶替：同一安装已有当前通话（`prepared`、`redeemed`、`canceling`、`unknown`）时，服务端先把它结束再创建新的。旧通话没有结果，旧的 `callRef` 用 查询指定网页通话 查不到（`CALL_NOT_ACTIVE`），旧链接和旧的页面控制令牌随之失效（`CALL_LINK_EXPIRED`）。
- 创建失败后确认令牌即作废，要重试需回到 预览网页通话 重新预览。
- 创建耗时可能较长，HTTP 客户端的超时建议不低于 60 秒。
- 响应带 `Cache-Control: no-store`。
