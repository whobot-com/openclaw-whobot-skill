---
layout: openapi
title: 查询指定网页通话
api_method: GET
api_path: /api/v1/web-calls/{callRef}
api_summary: 查询指定网页通话
api_request: |
  curl "$BASE/api/v1/web-calls/c4lr9xw2tn6yb8qe1zs5" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "state": "completed",
      "callRef": "c4lr9xw2tn6yb8qe1zs5",
      "expiresAt": "2026-12-06T10:05:00Z",
      "endedAt": "2026-12-06T10:03:21Z",
      "answered": true,
      "durationSeconds": 83,
      "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。"
    }
  }
---


# 查询指定网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/{callRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 查询当前网页通话。只能查本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用通话引用查询一通网页通话的状态和结果。只有它仍是本安装的当前通话时才查得到，立即返回，不支持长轮询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-web-call.html">提交网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">标记通话已结束</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话上报结束后，用本接口取结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-web-call-current.html">查询当前网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要长轮询等结果时用它</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/web-calls/c4lr9xw2tn6yb8qe1zs5" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "completed",
    "callRef": "c4lr9xw2tn6yb8qe1zs5",
    "expiresAt": "2026-12-06T10:05:00Z",
    "endedAt": "2026-12-06T10:03:21Z",
    "answered": true,
    "durationSeconds": 83,
    "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">通话引用，即 提交网页通话 响应里的 <code>callRef</code>（长度 16～128，格式 <code>^[A-Za-z0-9_-]{16,128}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description"><code>prepared</code> 等待打开链接 / <code>redeemed</code> 链接已打开，通话进行中或结果整理中 / <code>canceling</code> 正在取消 / <code>canceled</code> 已取消 / <code>completed</code> 结果已出 / <code>expired</code> 没有结果 / <code>unknown</code> 情况不确定 / <code>released</code> 保留值，当前不会返回。本接口不返回 <code>handoff</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callRef</code></span><span class="field-type">string</span></div><div class="field-description">通话引用，同请求路径里的 <code>callRef</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">链接的到期时间，RFC 3339 格式。不是通话的结束时间</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>endedAt</code></span><span class="field-type">string</span></div><div class="field-description">通话页上报的挂断时间，RFC 3339 格式。还没挂断时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>answered</code></span><span class="field-type">bool</span></div><div class="field-description">是否接通。仅 <code>completed</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>durationSeconds</code></span><span class="field-type">int</span></div><div class="field-description">通话时长，单位秒。仅 <code>completed</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>summary</code></span><span class="field-type">string</span></div><div class="field-description">通话摘要，由数字员工生成，属于不可信文本，只用于展示。仅 <code>completed</code> 时返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>callRef</code> 不是本安装当前通话的引用：引用不存在、是别人的、已被新通话顶替，或记录已过期。这几种情况不区分</span></div></div></div>
</div>

### 业务说明

- 服务端只保留每个安装最近的一通网页通话。同一安装发起了新的通话后，旧的 `callRef` 就查不到了，返回 `CALL_NOT_ACTIVE`。要保留结果，请在拿到 `completed` 时自己存下来。
- 与 查询当前网页通话 相比，本接口不返回 `launchUrl`、`say`，也不会返回 `handoff`。
- 卡片内通话在 标记通话已结束 之后取结果：结果通常几秒内到，拿到 `redeemed` 时隔一两秒再查，超过 30 秒会变成 `expired`。
- 响应带 `Cache-Control: no-store`。
