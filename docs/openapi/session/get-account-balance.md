---
layout: openapi
title: 查询账户余额
api_method: GET
api_path: /api/v1/account/balance
api_summary: 查询账户余额
api_request: |
  curl "$BASE/api/v1/account/balance" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "totalBalance": "1234.5600"
    }
  }
---


# 查询账户余额

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/account/balance</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。查的是令牌当前所在企业的余额。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前企业的账户总余额。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../me/get-current-account.html">查询当前账户</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录；<code>account.corpName</code> 是这笔余额所属的企业</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="switch-enterprise.html">切换当前企业</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换企业后，本接口返回的是新企业的余额</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../phone-trial/create-phone-trial.html">提交电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自己名下的数字员工拨号按平台计费，余额不足时返回 <code>INSUFFICIENT_BALANCE</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../assistant/get-assistant-wallet.html">查询个人助理余额</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">个人助理的余额是另一个钱包，用 查询个人助理余额 查，不在本接口里</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/account/balance" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "totalBalance": "1234.5600"
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>totalBalance</code></span><span class="field-type">string</span></div><div class="field-description">企业账户总余额，单位元，固定四位小数的字符串，如 <code>1234.5600</code>。是实付、赠送、授信三部分之和，可能为负数（格式 <code>^-?[0-9]+\.[0-9]{4}$</code>）</div></div>
</div>

### 错误码

无

### 业务说明

- 金额是字符串，不要转成浮点数再计算；展示时可按需截到两位小数。
- 每次请求都实时向上游读取，不缓存。
