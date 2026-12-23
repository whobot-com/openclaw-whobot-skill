---
layout: openapi
title: 创建充值订单
api_method: POST
api_path: /api/v1/assistant/recharge-orders
api_summary: 创建充值订单
api_request: |
  curl -X POST "$BASE/api/v1/assistant/recharge-orders" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"method": "wechat", "pack": "p10"}'
api_response: |
  {
    "ok": true,
    "data": {
      "orderNo": "D261206104059638635",
      "method": "wechat",
      "minutes": 10,
      "amount": "5",
      "expiresAt": "2026-12-06T10:30:00Z",
      "payUrl": "https://dingcan.example/pay/D261206104059638635",
      "qrImageUrl": "https://dingcan.example/pay/D261206104059638635/qr.png"
    }
  }
---


# 创建充值订单

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/recharge-orders</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。订单记在登录手机号名下。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为登录用户创建一笔未支付的个人助理充值订单，返回付款码图片和收银页地址。用户扫码付款前不发生扣款。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-assistant-wallet.html">查询个人助理余额</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供可选的支付方式 <code>rechargeMethods[].value</code> 和充值档位 <code>packs[].value</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-assistant-recharge-order.html">查询充值订单</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户付款后，用返回的 <code>orderNo</code> 查询是否到账</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/assistant/recharge-orders" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"method": "wechat", "pack": "p10"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "orderNo": "D261206104059638635",
    "method": "wechat",
    "minutes": 10,
    "amount": "5",
    "expiresAt": "2026-12-06T10:30:00Z",
    "payUrl": "https://dingcan.example/pay/D261206104059638635",
    "qrImageUrl": "https://dingcan.example/pay/D261206104059638635/qr.png"
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>method</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">支付方式。<code>wechat</code> 微信支付 / <code>alipay</code> 支付宝。网页充值（<code>web</code>）不走本接口，直接把 查询个人助理余额 的 <code>rechargeUrl</code> 给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pack</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">充值档位编号，即 查询个人助理余额 返回的 <code>packs[].value</code>（长度 1～16）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>orderNo</code></span><span class="field-type">string</span></div><div class="field-description">充值订单号，作为 查询充值订单 路径里的 <code>orderNo</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">订单状态，由个人助理平台给出，取值含义同 查询充值订单 的 <code>status</code>；刚创建的订单还没有付款</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>method</code></span><span class="field-type">string</span></div><div class="field-description">这笔订单的支付方式，<code>wechat</code> 或 <code>alipay</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>minutes</code></span><span class="field-type">int</span></div><div class="field-description">这笔订单充值的分钟数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>amount</code></span><span class="field-type">string</span></div><div class="field-description">应付金额，单位元，给用户看的文本，不带多余的 0，如 <code>5</code>、<code>10.5</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">订单的付款截止时间，RFC 3339 格式（UTC）。过期后付款码失效，需要重新下单</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>payUrl</code></span><span class="field-type">string</span></div><div class="field-description">这笔订单的收银页地址，可以给用户在浏览器里打开付款</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>qrImageUrl</code></span><span class="field-type">string</span></div><div class="field-description">付款码图片的地址（PNG），展示给用户扫码</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>method</code> 不是 <code>wechat</code> / <code>alipay</code>、<code>pack</code> 为空，或个人助理平台没有这个档位（此时 <code>userMessage</code> 为“没有这个充值档位，请重新选择。”）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">选的支付方式暂时不可用，让用户换一个支付方式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除个人助理平台不可用外，支付平台没有响应时也返回这个错误码，<code>userMessage</code> 会提示稍后再试或换个支付方式</span></div></div></div>
</div>

### 业务说明

- 本接口不是幂等的，也没有幂等键：每调用一次就新建一笔订单。未付款的订单不扣款，到期自动失效。
- 付款码和收银页只在创建时返回，查询充值订单 不再返回，调用方需要时自行保留。
- 服务端不会通知到账。用户说付好了之后，调用方用 查询充值订单 查询。
- 响应带 `Cache-Control: no-store`。
