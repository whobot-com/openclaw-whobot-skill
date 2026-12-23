---
layout: openapi
title: 查询充值订单
api_method: GET
api_path: /api/v1/assistant/recharge-orders/{orderNo}
api_summary: 查询充值订单
api_request: |
  curl "$BASE/api/v1/assistant/recharge-orders/D261206104059638635" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "orderNo": "D261206104059638635",
      "status": "paid",
      "method": "wechat",
      "minutes": 10,
      "amount": "5",
      "availableMinutes": 13,
      "debtMinutes": 0,
      "repaidMinutes": 0
    }
  }
---


# 查询充值订单

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/recharge-orders/{orderNo}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。只能查登录手机号自己的订单。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一笔充值订单是否到账，同时返回到账后的分钟余额和这笔付款抵扣的欠费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-assistant-recharge-order.html">创建充值订单</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>orderNo</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="call-assistant-tool.html">调用个人助理工具</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">到账后由用户决定是否重新发起之前因余额不足没办成的事</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/assistant/recharge-orders/D261206104059638635" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "orderNo": "D261206104059638635",
    "status": "paid",
    "method": "wechat",
    "minutes": 10,
    "amount": "5",
    "availableMinutes": 13,
    "debtMinutes": 0,
    "repaidMinutes": 0
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>orderNo</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">充值订单号，即 创建充值订单 返回的 <code>orderNo</code>（格式 <code>^[A-Za-z0-9]{6,32}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>orderNo</code></span><span class="field-type">string</span></div><div class="field-description">充值订单号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>method</code></span><span class="field-type">string</span></div><div class="field-description">这笔订单的支付方式，<code>wechat</code> 或 <code>alipay</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>minutes</code></span><span class="field-type">int</span></div><div class="field-description">这笔订单充值的分钟数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>amount</code></span><span class="field-type">string</span></div><div class="field-description">订单金额，单位元，给用户看的文本，如 <code>5</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>availableMinutes</code></span><span class="field-type">int</span></div><div class="field-description">用户现在还能用的分钟数，含义同 查询个人助理余额 的 <code>availableMinutes</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>debtMinutes</code></span><span class="field-type">int</span></div><div class="field-description">用户现在的欠费分钟数，含义同 查询个人助理余额 的 <code>debtMinutes</code>（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>repaidMinutes</code></span><span class="field-type">int</span></div><div class="field-description">这笔付款抵扣掉的欠费分钟数；没有抵扣时为 0（最小 0）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有这笔订单，或订单不是登录手机号的。两种情况不区分，<code>userMessage</code> 为“没有找到这笔充值订单。”</span></div></div></div>
</div>

### 业务说明

- `paid` 时可以这样告诉用户：到账 `minutes` 分钟；`repaidMinutes` 大于 0 时说明先抵扣了多少欠费；现在可用 `availableMinutes` 分钟。
- 响应带 `Cache-Control: no-store`。
