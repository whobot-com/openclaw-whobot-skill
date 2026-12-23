---
layout: openapi
title: 验证并拨号
api_method: POST
api_path: /api/v1/phone-trials/{phoneTrialRef}/verify
api_summary: 验证并拨号
api_request: |
  curl -X POST "$BASE/api/v1/phone-trials/verify_5d41402abc4b2a76b9719d911017c592/verify" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"code": "123456"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "brief": "电话试打已发起",
      "phoneMasked": "138****0000",
      "call": {
        "support": {
          "callRef": "pc_0123456789abcdef0",
          "clueId": "880000000000001"
        }
      }
    }
  }
---


# 验证并拨号

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials/{phoneTrialRef}/verify</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览电话试拨。必须与提交 提交电话试拨 的是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交目标号码收到的短信验证码。验证通过后发起拨号。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-phone-trial.html">提交电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_input</code> 时提供路径里的 <code>phoneTrialRef</code>（即响应的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-phone-call.html">查询通话结果</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>succeeded</code> 且带 <code>call</code> 时，用 <code>call.support.callRef</code> 查询通话结果</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials/verify_5d41402abc4b2a76b9719d911017c592/verify" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"code": "123456"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "brief": "电话试打已发起",
    "phoneMasked": "138****0000",
    "call": {
      "support": {
        "callRef": "pc_0123456789abcdef0",
        "clueId": "880000000000001"
      }
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phoneTrialRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">验证引用，即 提交电话试拨 响应里的 <code>ref</code>（格式 <code>^verify_[A-Za-z0-9]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>code</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">短信验证码，4 到 8 位数字。只能放在请求体里，不接受放在路径或查询参数中（格式 <code>^[0-9]{4,8}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次验证的结果。<code>succeeded</code> 验证通过并已发起拨号 / <code>unknown</code> 上游结果不确定，电话可能已经打出，不要自动重试。本接口不会返回 <code>needs_input</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>brief</code></span><span class="field-type">string</span></div><div class="field-description">结果的一句话说明。<code>succeeded</code> 时为“电话试打已发起”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phoneMasked</code></span><span class="field-type">string</span></div><div class="field-description">目标号码的脱敏形式，如 <code>138****0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>upstreamReference</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，当前不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call</code></span><span class="field-type">object</span></div><div class="field-description">通话句柄。仅 <code>succeeded</code> 且服务端记下了这通电话时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support</code></span><span class="field-type">object</span></div><div class="field-description">查询和排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.callRef</code></span><span class="field-type">string</span></div><div class="field-description">[A-Za-z0-9_-]{17})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.clueId</code></span><span class="field-type">string</span></div><div class="field-description">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask</code></span><span class="field-type">object</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields</code></span><span class="field-type">object[]</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].name</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].label</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>userMessage</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示。<code>unknown</code> 时为“结果还不确定，我不会重复操作”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>say</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，当前不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>VERIFICATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码已过期，请重新获取。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证引用不存在或已过期（发送验证码后超过 5 分钟）。需要回到 预览电话试拨 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>VERIFICATION_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码不正确，请核对后重新输入。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证码不正确。可让用户核对后用同一个 <code>phoneTrialRef</code> 再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交者与发起这次试拨的不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_TRIAL_BUSY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">该数字员工的试打资源正在使用，本次尚未拨号，请稍后重新发起试打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工的试拨资源正被占用，本次没有拨号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">自己名下的数字员工拨号时账户余额不足</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个引用加同一个验证码重复提交，只会拨一次。
- 验证码是发到目标号码上的，不是登录账号的手机号。宿主提示用户时要说清楚向谁要验证码。
