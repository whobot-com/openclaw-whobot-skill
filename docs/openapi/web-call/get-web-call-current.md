---
layout: openapi
title: 查询当前网页通话
api_method: GET
api_path: /api/v1/web-calls/current
api_summary: 查询当前网页通话
api_request: |
  curl "$BASE/api/v1/web-calls/current?waitSeconds=25" \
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
      "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。",
      "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw"
    }
  }
---


# 查询当前网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。当前通话是标杆数字员工时需要授权范围 <code>benchmark:webrtc</code>，是自己名下的数字员工时需要 <code>owned:webrtc</code>。只能查到本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询本安装当前这通网页通话的状态和结果，支持长轮询。不需要传通话引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-web-call.html">提交网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建通话后才有当前通话</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-web-call.html">查询指定网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">手里有 <code>callRef</code>、只想看某一通通话时用它</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="delete-web-call-current.html">取消当前网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">等待期间用户不想打了时取消</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/web-calls/current?waitSeconds=25" \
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
    "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw"
  }
}
```

### 请求参数

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>waitSeconds</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">长轮询的最长等待秒数。大于 0 时服务端挂起请求，直到状态变成最终状态、出现 <code>handoff</code> 或到时间才返回。不传按 0 处理，立即返回；要长轮询必须显式传值（取值 0～25）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description"><code>prepared</code> 等待打开链接 / <code>redeemed</code> 链接已打开，通话进行中或结果整理中 / <code>canceling</code> 正在取消 / <code>canceled</code> 已取消 / <code>completed</code> 结果已出 / <code>expired</code> 没有结果 / <code>unknown</code> 情况不确定 / <code>released</code> 保留值，当前不会返回 / <code>handoff</code> 通话还在进行，但建议停止等待，把 <code>say</code> 告诉用户。各值的处理方式见本页开头的状态表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callRef</code></span><span class="field-type">string</span></div><div class="field-description">当前通话的引用，与 提交网页通话 返回的 <code>callRef</code> 相同时才是同一通通话</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">链接的到期时间，RFC 3339 格式。不是通话的结束时间</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>endedAt</code></span><span class="field-type">string</span></div><div class="field-description">通话页上报的挂断时间，RFC 3339 格式。还没挂断时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>answered</code></span><span class="field-type">bool</span></div><div class="field-description">是否接通。仅 <code>completed</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>durationSeconds</code></span><span class="field-type">int</span></div><div class="field-description">通话时长，单位秒。仅 <code>completed</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>summary</code></span><span class="field-type">string</span></div><div class="field-description">通话摘要，由数字员工生成，属于不可信文本，只用于展示。仅 <code>completed</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>launchUrl</code></span><span class="field-type">string</span></div><div class="field-description">这通通话的链接，与 提交网页通话 返回的相同。服务端查得到提交记录时返回，方便用户重新打开</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>say</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示。仅 <code>state</code> 为 <code>handoff</code> 时返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">本安装当前没有网页通话（从未创建，或记录已过期）。带 <code>waitSeconds</code> 时会等到时间用完才返回这个错误</span></div></div></div>
</div>

### 业务说明

- `handoff` 在两种情况下出现，这时通话并没有结束，之后仍可用 查询指定网页通话 查结果：
  - 挂断已超过 30 秒仍没有结果，`say` 为“结果还在整理，稍后可以再回来查看。”
- 当前通话的记录在最后一次状态变化后保留约 24 小时，所以通话结束后仍能查到它的最终状态，直到被新的通话顶替或过期。
- 客户端版本低于服务端要求的最低版本时，本接口仍可调用，用于升级前查看和处理进行中的通话。
- 响应带 `Cache-Control: no-store`。等待中的响应示例：

  ```json
  {
    "state": "handoff",
    "callRef": "c4lr9xw2tn6yb8qe1zs5",
    "expiresAt": "2026-12-06T10:05:00Z",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw",
    "say": "网页通话还没有完成，链接仍然有效；需要时可以再回来查看。"
  }
  ```
