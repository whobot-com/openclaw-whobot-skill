---
layout: openapi
title: 提交电话试拨
api_method: POST
api_path: /api/v1/phone-trials
api_summary: 提交电话试拨
api_request: |
  curl -X POST "$BASE/api/v1/phone-trials" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_input",
      "ref": "verify_5d41402abc4b2a76b9719d911017c592",
      "phoneMasked": "138****0000",
      "ask": {
        "fields": [
          {
            "name": "code",
            "label": "验证码"
          }
        ]
      }
    }
  }
---


# 提交电话试拨

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览电话试拨。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交试拨。目标号码不需要验证时直接发起拨号；需要验证时给目标号码发短信验证码，并返回后续验证用的引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-phone-trial.html">预览电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="verify-phone-trial.html">验证并拨号</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>needs_input</code> 时，用返回的 <code>ref</code> 和用户读到的验证码继续</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-phone-call.html">查询通话结果</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>succeeded</code> 且带 <code>call</code> 时，用 <code>call.support.callRef</code> 查询通话结果</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_input",
    "ref": "verify_5d41402abc4b2a76b9719d911017c592",
    "phoneMasked": "138****0000",
    "ask": {
      "fields": [
        {
          "name": "code",
          "label": "验证码"
        }
      ]
    }
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览电话试拨 返回的确认令牌（长度 8～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次提交的结果。<code>succeeded</code> 已发起拨号 / <code>needs_input</code> 已发送验证码，等待用户输入 / <code>unknown</code> 上游结果不确定，电话可能已经打出，不要自动重试</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span></div><div class="field-description">验证引用，<code>verify_</code> 开头。仅 <code>needs_input</code> 时返回，作为 验证并拨号 路径里的 <code>phoneTrialRef</code>，5 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>brief</code></span><span class="field-type">string</span></div><div class="field-description">结果的一句话说明。<code>succeeded</code> 时为“电话试打已发起”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phoneMasked</code></span><span class="field-type">string</span></div><div class="field-description">目标号码的脱敏形式，如 <code>138****0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>upstreamReference</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，当前不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call</code></span><span class="field-type">object</span></div><div class="field-description">通话句柄。仅 <code>succeeded</code> 且服务端记下了这通电话时返回；没有它就无法查询通话结果</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support</code></span><span class="field-type">object</span></div><div class="field-description">查询和排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.callRef</code></span><span class="field-type">string</span></div><div class="field-description">[A-Za-z0-9_-]{17})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.clueId</code></span><span class="field-type">string</span></div><div class="field-description">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask</code></span><span class="field-type">object</span></div><div class="field-description">需要用户补充的输入。仅 <code>needs_input</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields</code></span><span class="field-type">object[]</span></div><div class="field-description">输入项列表，目前只有验证码一项</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].name</code></span><span class="field-type">string</span></div><div class="field-description">输入项的字段名，目前为 <code>code</code>，对应 验证并拨号 请求体的 <code>code</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的输入项名称，如“验证码”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>userMessage</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示。<code>unknown</code> 时为“结果还不确定，我不会重复操作”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>say</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，当前不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在、不是电话试拨的令牌，或提交者与预览者不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后该标杆数字员工不再支持电话试拨</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_TRIAL_BUSY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">该数字员工的试打资源正在使用，本次尚未拨号，请稍后重新发起试打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工的试拨资源正被占用，本次没有拨号，可稍后重新预览再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">自己名下的数字员工拨号时账户余额不足</span></div></div></div>
<div class="data-row"><div class="data-key"><code>RATE_LIMITED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">429</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">请求太频繁了，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">试拨或短信发送过于频繁，被上游限流</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，不会再发短信或再拨一次，而是原样返回第一次的结果（包括失败）。网络超时后可以放心用同一个令牌重发。
- 直接发起拨号时的响应（`state` 为 `succeeded`）：

  ```json
  {
    "state": "succeeded",
    "brief": "电话试打已发起",
    "phoneMasked": "138****0000",
    "call": {"support": {"callRef": "pc_0123456789abcdef0", "clueId": "880000000000001"}}
  }
  ```
- `succeeded` 只表示拨号请求已被受理，不代表已响铃或已接通。接通与否以 查询通话结果 的结果为准。
- 失败后确认令牌即作废，要重试需回到 预览电话试拨 重新预览。
