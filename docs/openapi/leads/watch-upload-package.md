---
layout: openapi
title: 登记线索包完成通知
api_method: POST
api_path: /api/v1/operations/{operationRef}/notice
api_summary: 登记线索包完成通知
api_request: |
  curl -X POST "$BASE/api/v1/operations/upl_n4bQgYhMfWWaL-qg/notice" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "operationRef": "upl_n4bQgYhMfWWaL-qg",
      "watching": true
    }
  }
---


# 登记线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/notice</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能登记自己上传的线索操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">登记一个上传所进的线索包，在线索包处理完成时记录一条通知，供能接收主动通知的客户端取用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="submit-agent-lead-upload.html">上传线索</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code>，并在返回 <code>followUp</code> 时登记</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-package-notices.html">查询线索包完成通知</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包完成后，用 查询线索包完成通知 取出通知</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/upl_n4bQgYhMfWWaL-qg/notice" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "upl_n4bQgYhMfWWaL-qg",
    "watching": true
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">上传线索（上传线索）返回的 <code>operationRef</code>，<code>upl_</code> 开头，固定 20 位（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">登记的上传操作引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>watching</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code>，表示这个线索包的完成通知会出现在 查询线索包完成通知 里</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有查到这次上传操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传不属于当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传没有可跟进的线索包，例如强制标签的上传或没有导入成功</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 业务说明

- 同一个账号对同一个线索包重复登记是幂等的，只保留第一次的通知。
- 登记后服务端依靠平台的线索包完成消息标记完成，客户端通过 查询线索包完成通知 取通知；不要再用 查询上传线索包状态 轮询。
- 不能接收主动通知的客户端不需要调用本接口，按 查询上传线索包状态 定时查询即可。
