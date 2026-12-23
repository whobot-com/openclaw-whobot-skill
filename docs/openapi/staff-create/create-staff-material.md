---
layout: openapi
title: 登记材料
api_method: POST
api_path: /api/v1/agents/creation/workspaces/{workspaceRef}/materials
api_summary: 登记材料
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef/materials" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -H "Idempotency-Key: 1a3c5e7092b4d6f81a3c5e7092b4d6f8" \
    -d '{"filename": "产品手册.pdf", "size": 482133, "contentType": "application/pdf"}'
  
  # 随后用单独的客户端上传文件内容，不带呼波特的 Authorization 头：
  curl -X PUT "$PUT_URL" \
    -H "Content-Type: application/pdf" \
    --data-binary @产品手册.pdf
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "up_3e5a7c9b1d",
      "workspaceRef": "ws_0123456789abcdef",
      "kind": "document",
      "filename": "产品手册.pdf",
      "stage": "uploaded",
      "usable": false,
      "notice": "上传后会解析资料，可能产生处理费用。",
      "nextAction": "upload",
      "put": {
        "url": "https://example-bucket.oss.example.invalid/materials/up_3e5a7c9b1d.pdf?Expires=1796551200&Signature=EXAMPLE",
        "method": "PUT",
        "headers": [
          {
            "name": "Content-Type",
            "value": "application/pdf"
          }
        ],
        "expiresIn": 3600
      }
    }
  }
---


# 登记材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/materials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。草稿必须属于当前用户和当前企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在草稿里登记一份材料（录音或企业资料），返回材料引用和一个签名上传地址。只登记文件信息，文件内容由客户端直接 PUT 到签名地址。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>limits</code> 先在本地检查文件格式、大小和份数，并向用户展示 <code>processingNotice</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-staff-material.html">完成材料上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件 PUT 成功后，用返回的 <code>materialRef</code> 和同一个 <code>workspaceRef</code> 通知服务端开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create-recording/create-staff-upload.html">登记录音</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的登记接口，只支持录音。新接入用本接口</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../tune/register-tune-material.html">登记调优材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给已有数字员工调优时登记材料用它，不经过草稿</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef/materials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 1a3c5e7092b4d6f81a3c5e7092b4d6f8" \
  -d '{"filename": "产品手册.pdf", "size": 482133, "contentType": "application/pdf"}'

# 随后用单独的客户端上传文件内容，不带呼波特的 Authorization 头：
curl -X PUT "$PUT_URL" \
  -H "Content-Type: application/pdf" \
  --data-binary @产品手册.pdf
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "up_3e5a7c9b1d",
    "workspaceRef": "ws_0123456789abcdef",
    "kind": "document",
    "filename": "产品手册.pdf",
    "stage": "uploaded",
    "usable": false,
    "notice": "上传后会解析资料，可能产生处理费用。",
    "nextAction": "upload",
    "put": {
      "url": "https://example-bucket.oss.example.invalid/materials/up_3e5a7c9b1d.pdf?Expires=1796551200&Signature=EXAMPLE",
      "method": "PUT",
      "headers": [
        {
          "name": "Content-Type",
          "value": "application/pdf"
        }
      ],
      "expiresIn": 3600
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每登记一个文件生成一个新的随机值，至少 16 个字符。同一个键重发不会登记出第二份材料（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">文件名，带扩展名。服务端按它和 <code>contentType</code> 判断是录音还是资料（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>size</code></span><span class="field-type">int</span><span class="field-required">必填</span></div><div class="field-description">文件大小，单位字节。必须与随后 PUT 的内容大小一致（取值 1～1073741824）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentType</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">文件的 MIME 类型，如 <code>audio/mpeg</code>、<code>application/pdf</code>、<code>image/png</code>（长度 1～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用，<code>up_</code> 开头。后续完成上传、查询、重试都用它（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类别，由服务端按文件判定。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段。本接口成功时为 <code>uploaded</code>。全部取值：<code>uploaded</code> 已登记，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用 / <code>duplicate</code> 与已有材料重复 / <code>failed</code> 处理失败，可重试 / <code>rejected</code> 被拒，需更换 / <code>unknown</code> 结果暂不确定</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>usable</code></span><span class="field-type">bool</span></div><div class="field-description">这份材料现在能否用于创建。刚登记时为 false</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">当前状态的说明，给用户看的文本，由上游给出。刚登记时一般没有（最长 512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>duplicateOf</code></span><span class="field-type">string</span></div><div class="field-description">与哪一份材料重复，值为那份材料的引用。仅重复时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识，处理完成后才有（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的费用提示，如“上传后会解析资料，可能产生处理费用。”，由上游给出（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 把文件传到签名地址 / <code>query</code> 继续查询 / <code>retry</code> 可以重试 / <code>replace</code> 需要更换 / <code>none</code> 无需动作。刚登记时为 <code>upload</code>（长度 1～32）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put</code></span><span class="field-type">object</span></div><div class="field-description">签名上传信息。客户端据此把文件内容传到对象存储</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.url</code></span><span class="field-type">string</span></div><div class="field-description">签名上传地址。含签名，不要记录到日志，不要展示给用户（长度 12～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.method</code></span><span class="field-type">string</span></div><div class="field-description">上传用的 HTTP 方法。<code>PUT</code> 当前唯一的取值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers</code></span><span class="field-type">object[]</span></div><div class="field-description">上传时必须原样带上的请求头</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].name</code></span><span class="field-type">string</span></div><div class="field-description">请求头名称，如 <code>Content-Type</code>（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].value</code></span><span class="field-type">string</span></div><div class="field-description">请求头的值（长度 0～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">签名地址的有效期，单位秒，从登记时起算，由上游给出（最小 1）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿不属于当前用户或当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">缺少 <code>filename</code>、<code>size</code> 小于 1、<code>Idempotency-Key</code> 不足 16 个字符；或上游拒收这个文件（格式不支持、文件过大等），这时错误里的 <code>upstreamMessage</code> 是上游的原话，可以直接告诉用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已被删除或不存在，或这种材料对应的创建方式未开放</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于登记另一个文件</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的上传存储没有配置好。重试无效，需要联系客服</span></div></div></div>
</div>

### 业务说明

- 上传文件内容的要求：
  - 用单独的 HTTP 客户端，方法取 `put.method`，把 `put.headers` 里的每一项原样带上，请求体是文件的原始字节，`Content-Length` 等于登记的 `size`。
  - 不要带呼波特的 `Authorization` 头，也不要跟随跳转到别的主机；地址必须是 HTTPS。
  - 对象存储返回 2xx 才算传完，然后调 完成材料上传。
- `put` 只在本接口的响应里返回，完成材料上传、查询材料、重试材料处理 都不返回。签名地址过期后还没传完的，重新登记一份。
- 一个文件登记一次。同一批文件里内容相同的，客户端最好先在本地去重再登记。
- 本接口不读取文件内容，请求体只有文件信息，不要把文件内容放进请求体。
