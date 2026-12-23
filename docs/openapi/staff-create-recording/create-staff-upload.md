---
layout: openapi
title: 登记录音
api_method: POST
api_path: /api/v1/agents/creation/workspaces/{workspaceRef}/uploads
api_summary: 登记录音
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/uploads" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Idempotency-Key: 6f1c2a9e4b7d4f0a8c3e5d7b9a1f2c4e" \
    -H "Content-Type: application/json" \
    -d '{
      "filename": "回访录音-01.mp3",
      "size": 1843200,
      "contentType": "audio/mpeg"
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "uploadRef": "up_3c9d1e5f7a2b4c6d",
      "workspaceRef": "ws_ef72a1296403418c",
      "stage": "uploaded",
      "notice": "上传后将对录音进行转写与分析，可能产生费用。",
      "put": {
        "url": "https://example-bucket.oss-cn-beijing.aliyuncs.com/uploads/up_3c9d1e5f7a2b4c6d?Expires=1796551200&Signature=EXAMPLE",
        "method": "PUT",
        "headers": [
          {
            "name": "Content-Type",
            "value": "audio/mpeg"
          }
        ],
        "expiresIn": 900
      }
    }
  }
---


# 登记录音

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/uploads</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能往自己在当前企业下的草稿里登记。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为一个本地录音文件登记上传：提交文件名和大小，返回上传引用和一个带签名的上传地址。只登记，不接收文件内容。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取支持的录音格式和单个文件大小上限，上传前先在本地检查</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建草稿，拿到路径里的 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-staff-upload.html">完成录音上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>put</code> 把文件传到对象存储后，用返回的 <code>uploadRef</code> 通知完成</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/create-staff-material.html">登记材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，录音和企业资料都能登记。新接入请用它</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/uploads" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 6f1c2a9e4b7d4f0a8c3e5d7b9a1f2c4e" \
  -H "Content-Type: application/json" \
  -d '{
    "filename": "回访录音-01.mp3",
    "size": 1843200,
    "contentType": "audio/mpeg"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "uploadRef": "up_3c9d1e5f7a2b4c6d",
    "workspaceRef": "ws_ef72a1296403418c",
    "stage": "uploaded",
    "notice": "上传后将对录音进行转写与分析，可能产生费用。",
    "put": {
      "url": "https://example-bucket.oss-cn-beijing.aliyuncs.com/uploads/up_3c9d1e5f7a2b4c6d?Expires=1796551200&Signature=EXAMPLE",
      "method": "PUT",
      "headers": [
        {
          "name": "Content-Type",
          "value": "audio/mpeg"
        }
      ],
      "expiresIn": 900
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
</div>

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次登记一个文件生成一个新的随机值。同一个文件的登记请求因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">文件名（不含路径）。生成平台按它判断格式，不支持的格式会被拒绝（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>size</code></span><span class="field-type">int</span><span class="field-required">必填</span></div><div class="field-description">文件大小，单位字节。必须与之后实际上传的字节数一致（取值 1～1073741824）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentType</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">文件的 MIME 类型，如 <code>audio/mpeg</code>。可以不传（长度 1～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">上传引用，<code>up_</code> 开头。作为 完成录音上传 路径里的 <code>uploadRef</code>；走材料流程时也可以放进 预览创建 的 <code>materialRefs</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">保留字段，登记时一般不返回（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">这份录音当前的处理阶段，上游没有给出时为 <code>uploaded</code>。<code>uploaded</code> 已登记，等待上传和处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有录音重复 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示，说明上传后会对录音做转写和分析、可能产生费用。上游没有给出时为“上传后将对录音进行转写与分析，可能产生费用。”（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步，由生成平台给出，登记时一般不返回。<code>none</code> 没有特别建议 / <code>upload_more</code> 还需要补传录音 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put</code></span><span class="field-type">object</span></div><div class="field-description">上传指令。调用方照此把文件原始字节传到对象存储。带签名，不要打印或记录</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.url</code></span><span class="field-type">string</span></div><div class="field-description">上传地址，HTTPS，带签名（长度 12～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.method</code></span><span class="field-type">string</span></div><div class="field-description">HTTP 方法，固定为 <code>PUT</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers</code></span><span class="field-type">object[]</span></div><div class="field-description">上传时必须原样带上的请求头</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].name</code></span><span class="field-type">string</span></div><div class="field-description">请求头名称（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].value</code></span><span class="field-type">string</span></div><div class="field-description">请求头的值（长度 0～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">上传地址的有效期，单位秒。上游没有给出时不返回（最小 1）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括生成平台拒绝这个文件（格式不支持、大小不合要求等），原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了内容不同的请求上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台的上传存储没有配置好。重试不会好，需要联系管理员</span></div></div></div>
</div>

### 业务说明

- 拿到 `put` 之后的上传由调用方直接对对象存储发起，例如：

  ```bash
  curl -X PUT "$PUT_URL" \
    -H "Content-Type: audio/mpeg" \
    --data-binary @回访录音-01.mp3
  ```

  `put.headers` 里的每一项都要原样带上；不要带 `Authorization`；`Content-Length` 必须等于登记的 `size`；对象存储返回 2xx 才算成功。
- 上传地址只在登记的响应里出现一次，完成录音上传 和 查询草稿详情 都不会再返回它。地址过期或丢失时重新登记。
- 一个文件登记一次。服务端不接收文件内容，请求体超过 64 KiB 会被拒绝。
- 登记本身不扣费；提示里说的费用发生在之后的生成阶段。
- 请求体里出现上面没有列出的字段（包括 `userId`、`corpId` 这类身份字段）会返回 `INVALID_ARGUMENT`。身份一律取自令牌。
