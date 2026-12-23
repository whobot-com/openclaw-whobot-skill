---
layout: openapi
title: 确认线索包完成通知
api_method: POST
api_path: /api/v1/package-notices/{noticeId}/ack
api_summary: 确认线索包完成通知
api_request: |
  curl -X POST "$BASE/api/v1/package-notices/12/ack" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "acked": true
    }
  }
---


# 确认线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/package-notices/{noticeId}/ack</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能确认当前用户自己的通知。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">确认一条线索包完成通知已经送达，之后 查询线索包完成通知 不再返回这条通知。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-package-notices.html">查询线索包完成通知</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>noticeId</code></span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/package-notices/12/ack" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "acked": true
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>noticeId</code></span><span class="field-type">int64</span><span class="field-required">必填</span></div><div class="field-description">通知编号，即 查询线索包完成通知 响应里的 <code>items[].id</code>，正整数（最小 1）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>acked</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code>，表示这条通知已确认（重复确认或不是自己的通知也返回 <code>true</code>，不会改动别人的通知）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">通知编号不是正整数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">登录已失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 业务说明

- 确认是幂等的；重复确认同一条通知不会报错。
- 确认只能作用于自己的通知：传入不存在或属于其他账号的通知编号也返回成功，但不会改变任何数据。
