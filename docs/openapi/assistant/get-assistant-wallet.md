---
layout: openapi
title: 查询个人助理余额
api_method: GET
api_path: /api/v1/assistant/wallet
api_summary: 查询个人助理余额
api_request: |
  curl "$BASE/api/v1/assistant/wallet" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "availableMinutes": 3,
      "debtMinutes": 0,
      "price": "0.5 元/分钟",
      "rechargeUrl": "https://dingcan.example/app/wallet",
      "rechargeMethods": [
        {
          "value": "web",
          "label": "去网站充值"
        },
        {
          "value": "wechat",
          "label": "微信支付"
        },
        {
          "value": "alipay",
          "label": "支付宝"
        }
      ],
      "packs": [
        {
          "value": "p10",
          "label": "10 分钟 5 元"
        },
        {
          "value": "p20",
          "label": "20 分钟 10 元"
        }
      ]
    }
  }
---


# 查询个人助理余额

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/wallet</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。查到的是登录手机号自己的余额。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询登录用户的个人助理分钟余额、欠费、单价，以及现在可选的充值方式和充值档位。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-assistant-recharge-order.html">创建充值订单</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>rechargeMethods[].value</code>（<code>wechat</code> / <code>alipay</code>）和 <code>packs[].value</code> 下充值订单</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="call-assistant-tool.html">调用个人助理工具</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具返回 <code>INSUFFICIENT_BALANCE</code> 时用本接口查余额和可选档位</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/assistant/wallet" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "availableMinutes": 3,
    "debtMinutes": 0,
    "price": "0.5 元/分钟",
    "rechargeUrl": "https://dingcan.example/app/wallet",
    "rechargeMethods": [
      {
        "value": "web",
        "label": "去网站充值"
      },
      {
        "value": "wechat",
        "label": "微信支付"
      },
      {
        "value": "alipay",
        "label": "支付宝"
      }
    ],
    "packs": [
      {
        "value": "p10",
        "label": "10 分钟 5 元"
      },
      {
        "value": "p20",
        "label": "20 分钟 10 元"
      }
    ]
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>availableMinutes</code></span><span class="field-type">int</span></div><div class="field-description">还能用的分钟数，按整分钟向下取整。有欠费时为负数，绝对值等于 <code>debtMinutes</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>debtMinutes</code></span><span class="field-type">int</span></div><div class="field-description">欠费分钟数，不足一分钟按一分钟算；没有欠费时为 0。欠费来自上一通电话的时长超出了余额，下一次充值会先抵扣（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>price</code></span><span class="field-type">string</span></div><div class="field-description">每分钟的价格，给用户看的文本，如 <code>0.5 元/分钟</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>rechargeUrl</code></span><span class="field-type">string</span></div><div class="field-description">个人助理的网页充值地址，用户选“去网站充值”时把它给用户（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>rechargeMethods</code></span><span class="field-type">object[]</span></div><div class="field-description">可选的充值方式，按顺序展示给用户选。第一项固定是网页充值，随后是已开通的支付方式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>rechargeMethods[].value</code></span><span class="field-type">string</span></div><div class="field-description">充值方式的值。<code>web</code> 去网站充值，把 <code>rechargeUrl</code> 给用户即可，不下订单；<code>wechat</code>、<code>alipay</code> 作为 创建充值订单 的 <code>method</code>（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>rechargeMethods[].label</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的名称：“去网站充值”“微信支付”“支付宝”（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packs</code></span><span class="field-type">object[]</span></div><div class="field-description">可选的充值档位。只包含抵扣欠费后至少还剩一分钟的档位；欠费太多时可能为空数组，此时只能去网站充值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packs[].value</code></span><span class="field-type">string</span></div><div class="field-description">档位编号，如 <code>p10</code>，作为 创建充值订单 的 <code>pack</code>（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packs[].label</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的档位说明，如“10 分钟 5 元”（最短 1）</div></div>
</div>

### 错误码

无

### 业务说明

- 个人助理的分钟记在登录手机号名下，和企业余额是两回事，不要与企业余额接口的结果混用。
- 第一次查询会顺带为登录手机号开通个人助理账户，新用户能直接看到开户赠送的分钟。因此本接口虽然是 GET，对新用户有一次性的开户效果。
- 欠费时的响应片段：`{"availableMinutes": -2, "debtMinutes": 2, ...}`。
- 响应带 `Cache-Control: no-store`。
