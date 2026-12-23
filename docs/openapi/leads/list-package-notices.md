---
layout: openapi
title: 查询线索包完成通知
api_method: GET
api_path: /api/v1/package-notices
api_summary: 查询线索包完成通知
api_request: |
  curl "$BASE/api/v1/package-notices" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "id": 12,
          "operationRef": "upl_n4bQgYhMfWWaL-qg",
          "agentId": "3001",
          "labelId": "501",
          "reason": "auto",
          "doneAt": "2026-12-16T18:00:00+08:00",
          "notice": "线索包已处理完成。"
        }
      ]
    }
  }
---


# 查询线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/package-notices</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只返回当前用户的通知。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取出当前用户已处理完成、尚未确认的线索包完成通知，最早完成的在前。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="watch-upload-package.html">登记线索包完成通知</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先登记线索包，完成后才会出现通知</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="ack-package-notice.html">确认线索包完成通知</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">把通知交给用户后，用 确认线索包完成通知 确认</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/package-notices" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "id": 12,
        "operationRef": "upl_n4bQgYhMfWWaL-qg",
        "agentId": "3001",
        "labelId": "501",
        "reason": "auto",
        "doneAt": "2026-12-16T18:00:00+08:00",
        "notice": "线索包已处理完成。"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">已完成、未确认的通知，最早完成的在前，最多 20 条</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].id</code></span><span class="field-type">int64</span></div><div class="field-description">通知编号，确认时交给 确认线索包完成通知</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].operationRef</code></span><span class="field-type">string</span></div><div class="field-description">登记时的上传操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].agentId</code></span><span class="field-type">string</span></div><div class="field-description">所属数字员工在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].labelId</code></span><span class="field-type">string</span></div><div class="field-description">线索包在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].reason</code></span><span class="field-type">string</span></div><div class="field-description">完成原因。<code>auto</code> 线索打完自动完成 / <code>manual</code> 在管理端手动终止</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].doneAt</code></span><span class="field-type">string</span></div><div class="field-description">完成时间，RFC 3339 格式，北京时间</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的通知文案，如“线索包已处理完成。”</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">登录已失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 业务说明

- 每个线索包最多一条通知；同名合并的多个上传合并成同一个包时也只通知一次。
- 客户端把通知交给用户后再调用 确认线索包完成通知 确认；确认之前每次查询都会返回同一条通知。
