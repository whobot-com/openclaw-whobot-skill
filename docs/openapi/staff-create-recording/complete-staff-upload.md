---
layout: openapi
title: 完成录音上传
api_method: POST
api_path: /api/v1/agents/creation/uploads/{uploadRef}/complete
api_summary: 完成录音上传
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/uploads/up_3c9d1e5f7a2b4c6d/complete" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Idempotency-Key: 9a1f2c4e6f1c2a9e4b7d4f0a8c3e5d7b" \
    -H "Content-Type: application/json" \
    -d '{"workspaceRef": "ws_ef72a1296403418c"}'
api_response: |
  {
    "ok": true,
    "data": {
      "uploadRef": "up_3c9d1e5f7a2b4c6d",
      "workspaceRef": "ws_ef72a1296403418c",
      "recordingRef": "rec_5e7a9c1b3d2f4a60",
      "stage": "verifying",
      "filename": "回访录音-01.mp3",
      "duplicate": false,
      "notice": "上传后将对录音进行转写与分析，可能产生费用。",
      "nextAction": "upload_more"
    }
  }
---


# 完成录音上传

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/uploads/{uploadRef}/complete</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。上传引用必须是自己登记的，且属于请求体里的那个草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">文件传到对象存储之后，通知服务端这份录音已上传完，生成平台随即开始校验和转写。返回录音当前的处理阶段。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-upload.html">登记录音</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>uploadRef</code>，以及上传文件用的 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-workspace.html">查询草稿详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">轮询草稿详情里的 <code>recordings[].stage</code> 和 <code>readyCount</code>，等录音处理完</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="prepare-staff-run.html">预览创建（录音）</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">有效录音够数后预览创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/complete-staff-material.html">完成材料上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/uploads/up_3c9d1e5f7a2b4c6d/complete" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 9a1f2c4e6f1c2a9e4b7d4f0a8c3e5d7b" \
  -H "Content-Type: application/json" \
  -d '{"workspaceRef": "ws_ef72a1296403418c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "uploadRef": "up_3c9d1e5f7a2b4c6d",
    "workspaceRef": "ws_ef72a1296403418c",
    "recordingRef": "rec_5e7a9c1b3d2f4a60",
    "stage": "verifying",
    "filename": "回访录音-01.mp3",
    "duplicate": false,
    "notice": "上传后将对录音进行转写与分析，可能产生费用。",
    "nextAction": "upload_more"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>uploadRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">上传引用，即 登记录音 返回的 <code>uploadRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次通知完成生成一个新的随机值（不要复用登记时的那个）。因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">上传引用，同请求路径（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头。生成平台为这份录音建好记录后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，一般不返回（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">这份录音当前的处理阶段。<code>uploaded</code> 已上传，等待处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有录音重复，不计入有效录音 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span></div><div class="field-description">登记时的文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>duplicate</code></span><span class="field-type">bool</span></div><div class="field-description">是否与草稿里别的录音重复</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示，同 登记录音 的 <code>notice</code>（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。生成平台没有给出时，<code>stage</code> 为 <code>ready</code> 返回 <code>none</code>，其余返回 <code>upload_more</code>。<code>none</code> 没有特别建议 / <code>upload_more</code> 这份录音还不能用于创建（还在处理或不可用），需要等待或补传 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上传引用不存在、不是自己登记的，或与请求体里的 <code>workspaceRef</code> 不属于同一个草稿。不区分这几种情况</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括对象存储里找不到这个文件（还没传或没传成功）、实际大小与登记的不一致，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿或这份上传已删除</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了内容不同的请求上</span></div></div></div>
</div>

### 业务说明

- 本接口返回成功只表示生成平台收下了这份录音，不表示录音可用。校验和转写是异步的，之后用 查询草稿详情 看 `recordings[].stage`。
- 刚通知完成时 `nextAction` 通常是 `upload_more`，意思是“这份录音还没处理完”，不是要求再传一份。是否需要补传，以 查询草稿详情 的 `readyCount` 和 预览创建（录音） 的结果为准。
- 响应里不会有上传地址和签名，也不会有转写文本。
- 必须在文件确实传到对象存储之后再调用。
