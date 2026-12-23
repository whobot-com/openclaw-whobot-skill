---
layout: openapi
title: 登记调优材料
api_method: POST
api_path: /api/v1/agents/{agent}/tune/materials
api_summary: 登记调优材料
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Idempotency-Key: 6f1c2b7e9a4d4c0f8e3b5a7d9c1e2f40" \
    -H "Content-Type: application/json" \
    -d '{"filename": "价格表.pdf", "size": 48213, "contentType": "application/pdf"}'
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
      "kind": "document",
      "filename": "价格表.pdf",
      "stage": "uploaded",
      "usable": false,
      "reason": "",
      "contentVersion": "",
      "text": "",
      "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
      "nextAction": "upload",
      "put": {
        "url": "https://example.invalid/uploads/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f?exp=1796551200&sig=abc123",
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


# 登记调优材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能给自己创建、属于当前企业的数字员工登记材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为一次调优登记一份补充材料（文档或录音），返回材料引用和一个签名上传地址。本接口不接收文件内容。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认 <code>actions</code> 里有 <code>tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-tune-material.html">完成调优材料上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件传到 <code>put.url</code> 之后，用 <code>materialRef</code> 调用它开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-tune.html">预览调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料处理好后，把 <code>materialRef</code> 放进 <code>materialRefs</code></span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 6f1c2b7e9a4d4c0f8e3b5a7d9c1e2f40" \
  -H "Content-Type: application/json" \
  -d '{"filename": "价格表.pdf", "size": 48213, "contentType": "application/pdf"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "uploaded",
    "usable": false,
    "reason": "",
    "contentVersion": "",
    "text": "",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "upload",
    "put": {
      "url": "https://example.invalid/uploads/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f?exp=1796551200&sig=abc123",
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">幂等键，调用方生成的随机串。同一个键只登记一份材料，网络超时后可带同一个键重发（长度 16～128）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">文件名，含扩展名。上游按它和 <code>contentType</code> 判断是文档还是录音（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>size</code></span><span class="field-type">int64</span><span class="field-required">必填</span></div><div class="field-description">文件大小，单位字节，必须与随后上传的内容一致（最小 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentType</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">文件的 MIME 类型，如 <code>application/pdf</code>、<code>audio/wav</code></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用。后续 完成调优材料上传 / 查询调优材料 / 重试调优材料处理 的路径参数和 预览调优 的 <code>materialRefs</code> 都用它，不透明，原样传回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span></div><div class="field-description">登记的文件名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段。刚登记时为 <code>uploaded</code>，表示等待上传和开始处理；全部取值见 查询调优材料</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>usable</code></span><span class="field-type">bool</span></div><div class="field-description">能否用于调优。刚登记时为 <code>false</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">不可用或失败的原因，上游给出的展示文本。刚登记时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识。处理完成后才有，刚登记时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>text</code></span><span class="field-type">string</span></div><div class="field-description">从材料里读出的正文。处理完成后才有，刚登记时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户的提示，上游给出的展示文本（例如上传后解析可能产生处理费用），有内容时要转告用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，仅供参考。刚登记时为 <code>upload</code>；其他已知取值见 查询调优材料</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put</code></span><span class="field-type">object</span></div><div class="field-description">签名上传信息。只有本接口返回，之后查询材料不再返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.url</code></span><span class="field-type">string</span></div><div class="field-description">上传地址，带签名，有时效。把文件原始字节作为请求体发到这里</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.method</code></span><span class="field-type">string</span></div><div class="field-description">上传用的 HTTP 方法，目前为 <code>PUT</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">上传地址的有效期，单位秒</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers</code></span><span class="field-type">object[]</span></div><div class="field-description">上传时必须原样带上的请求头</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].name</code></span><span class="field-type">string</span></div><div class="field-description">请求头名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].value</code></span><span class="field-type">string</span></div><div class="field-description">请求头的值</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游没有这个数字员工的生成记录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>filename</code> 为空、<code>size</code> 小于 1、<code>agent</code> 不是自己名下数字员工的引用，或上游不接受这个文件（格式不支持、文件过大等，原因在错误的 <code>upstreamMessage</code> 里）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个幂等键被用于登记不同的文件</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的上传存储没有配置好。重试不会好，需要联系管理员</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游以其他业务原因拒绝，原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 业务说明

- 拿到 `put` 后的上传由调用方自己完成，不经过本服务：

  ```bash
  curl -X PUT "<put.url>" -H "Content-Type: application/pdf" --data-binary @价格表.pdf
  ```

- 上传完成后必须调用 完成调优材料上传，服务端才会开始处理这份材料。
- `put` 只在本次响应里出现一次。上传地址过期后，重新登记一份材料。
- 登记本身不产生调优费用；材料处理是否收费由 `notice` 说明。
