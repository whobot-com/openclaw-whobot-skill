---
layout: openapi
title: 提交线索包启停
api_method: POST
api_path: /api/v1/packages/{packageRef}
api_summary: 提交线索包启停
api_request: |
  curl -X POST "$BASE/api/v1/packages/pkg_0123456789abcdef" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
api_response: |
  {
    "ok": true,
    "data": {
      "action": "pause",
      "requestStatus": "accepted",
      "transition": "unconfirmed",
      "packageRef": "pkg_0123456789abcdef",
      "package": null,
      "agentWorkStatus": "",
      "observationError": "",
      "nextAction": "query_same_package",
      "operationRef": "op_0123456789abcdef0",
      "support": {
        "operationRef": "op_0123456789abcdef0"
      }
    }
  }
---


# 提交线索包启停

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交线索包的暂停或恢复。返回的是“请求是否被交付平台收下”，线索包状态是否已变要另行查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-owned-package.html">预览线索包启停</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code>，路径里的 <code>packageRef</code> 必须与预览时相同</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-owned-package.html">查询线索包详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>nextAction</code> 为 <code>query_same_package</code>：用同一个 <code>packageRef</code> 查询，确认 <code>status</code> 是否已经变化</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回的 <code>operationRef</code> 可以查到这次操作的记录</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/packages/pkg_0123456789abcdef" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "action": "pause",
    "requestStatus": "accepted",
    "transition": "unconfirmed",
    "packageRef": "pkg_0123456789abcdef",
    "package": null,
    "agentWorkStatus": "",
    "observationError": "",
    "nextAction": "query_same_package",
    "operationRef": "op_0123456789abcdef0",
    "support": {
      "operationRef": "op_0123456789abcdef0"
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">线索包引用，必须与 预览线索包启停 预览时用的是同一个（长度 6～2048，格式 <code>^pkg(?:1)?_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览线索包启停 返回的确认令牌（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span></div><div class="field-description">这次提交的操作，与预览时一致。本接口实际返回 <code>pause</code> 暂停 / <code>resume</code> 恢复；<code>start</code> 启动，是共用这个响应结构的另一个接口的取值，本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>requestStatus</code></span><span class="field-type">string</span></div><div class="field-description">请求的受理情况。<code>accepted</code> 交付平台已收下请求 / <code>unknown</code> 请求已发给交付平台，但服务端没能记下这次操作，结果不确定，不要重新提交，用 查询线索包详情 查询线索包状态确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>transition</code></span><span class="field-type">string</span></div><div class="field-description">状态变化是否已经观察到。本接口固定返回 <code>unconfirmed</code>，表示还没有确认线索包状态已经变化，需要调用方自己查询；<code>observed</code> 本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span></div><div class="field-description">请求里的线索包引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package</code></span><span class="field-type">object</span></div><div class="field-description">本接口固定为 null。线索包的最新状态请用 查询线索包详情 查询</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.packageRef</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.agentId</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.labelId</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.name</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.uploadDate</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.status</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.totalCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.finishedCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.progressPercent</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.calledCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.answerCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.callClueCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.clueConnectCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.intentCount</code></span><span class="field-type">int64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.trunkFee</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.computerFee</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.effectFee</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.smsFee</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.totalFee</code></span><span class="field-type">float64</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.metricBasis</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回。取值含义同 查询线索包详情：<code>package_cumulative</code> 累计值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.feeUnit</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回。取值含义同 查询线索包详情：<code>CNY</code> 人民币元</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.support</code></span><span class="field-type">object</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>package.support.packageId</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentWorkStatus</code></span><span class="field-type">string</span></div><div class="field-description">本接口固定为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>observationError</code></span><span class="field-type">string</span></div><div class="field-description">本接口固定为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议调用方接下来做什么。固定为 <code>query_same_package</code>，即用同一个 <code>packageRef</code> 调 查询线索包详情 查询线索包状态</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次操作的引用，<code>op_</code> 开头，可以用 查询操作详情 查到这次操作的记录。<code>requestStatus</code> 为 <code>unknown</code> 时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">object</span></div><div class="field-description">排查用的标识。<code>requestStatus</code> 为 <code>unknown</code> 时是空对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support.operationRef</code></span><span class="field-type">string</span></div><div class="field-description">同外层 <code>operationRef</code>，排查问题时提供给客服或研发</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是这个线索包的、不是线索包启停的令牌，提交者与预览者不是同一个安装、用户、企业，或提交时线索包已经找不到、不再归当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_ALREADY_COMPLETED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包已经完成，不能再启动拨打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后线索包变成了“已完成”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_CONTROL_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包当前的状态不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后线索包的状态变得不能暂停或恢复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_RESULT_UNKNOWN</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">结果还不确定，可能已经生效，请不要重复操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">请求已发给交付平台，但没有拿到明确答复，线索包可能已经暂停或恢复。不要重新预览再提交，先用 查询线索包详情 查询线索包状态</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再向交付平台发一次请求，而是返回第一次的结果；第一次失败的，返回同一个错误码。
- `accepted` 只表示交付平台收下了请求。交付平台是异步生效的，线索包的 `status` 可能过一会儿才变，用 查询线索包详情 查询确认；已经在进行的通话不会被挂断。
- 这次操作在 查询操作列表 / 查询操作详情 里的记录是 `kind` 为 `clue_package_control`、`state` 固定为 `accepted`，不会再变化，所以不要用轮询操作的方式等它“完成”。
- 提交失败后要重试，回到 预览线索包启停 重新预览，不要重复使用旧的确认令牌。
