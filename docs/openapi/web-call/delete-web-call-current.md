---
layout: openapi
title: 取消当前网页通话
api_method: DELETE
api_path: /api/v1/web-calls/current
api_summary: 取消当前网页通话
api_request: |
  curl -X DELETE "$BASE/api/v1/web-calls/current" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "state": "canceled",
      "callRef": "c4lr9xw2tn6yb8qe1zs5",
      "expiresAt": "2026-12-06T10:05:00Z"
    }
  }
---


# 取消当前网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">DELETE</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:webrtc</code>；当前通话是自己名下的数字员工时还需要 <code>owned:webrtc</code>。只能取消本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取消本安装当前这通网页通话，结束上游会话并放弃通话结果。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-web-call.html">提交网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建通话后才有可取消的通话</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-web-call-current.html">查询当前网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取消前可先查看当前通话的状态</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">关闭未接通的通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话没有用户令牌时，用页面控制令牌关闭未接通的通话</span></div></div></div>
</div>

### 请求示例

```bash
curl -X DELETE "$BASE/api/v1/web-calls/current" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "canceled",
    "callRef": "c4lr9xw2tn6yb8qe1zs5",
    "expiresAt": "2026-12-06T10:05:00Z"
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">取消后的状态，正常为 <code>canceled</code>。当前通话本来就是 <code>canceled</code> 或 <code>released</code> 时原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callRef</code></span><span class="field-type">string</span></div><div class="field-description">被取消的通话的引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">链接原来的到期时间，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>endedAt</code></span><span class="field-type">string</span></div><div class="field-description">通话页上报过挂断时返回，RFC 3339 格式</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">本安装当前没有网页通话，或当前通话已经是 <code>completed</code> / <code>expired</code>，没有可取消的</span></div></div></div>
</div>

### 业务说明

- 幂等：对已经取消的通话重复调用，仍返回 `canceled`。
- 取消对 `prepared`、`redeemed`、`canceling`、`unknown` 的通话都有效。正在通话中被取消时，通话结果不再收取。
- 通知上游结束会话失败时，服务端仍把通话记为 `canceled`，不会让这通通话一直占着位置。
- 客户端版本低于服务端要求的最低版本时，本接口仍可调用。
- 响应带 `Cache-Control: no-store`。
