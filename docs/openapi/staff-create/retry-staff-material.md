---
layout: openapi
title: 重试材料处理
api_method: POST
api_path: /api/v1/agents/creation/materials/{materialRef}/retry
api_summary: 重试材料处理
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d/retry" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -H "Idempotency-Key: 7092b4d6f81a3c5e7092b4d6f81a3c5e" \
    -d '{"workspaceRef": "ws_0123456789abcdef"}'
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "up_3e5a7c9b1d",
      "workspaceRef": "ws_0123456789abcdef",
      "kind": "document",
      "filename": "产品手册.pdf",
      "stage": "parsing",
      "usable": false,
      "nextAction": "query"
    }
  }
---


# 重试材料处理

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/materials/{materialRef}/retry</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。材料必须属于当前用户和当前企业，且确实在请求体指定的草稿里。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">对处理失败的材料重新发起处理。只重试这一份原材料，不需要重新上传，也不影响草稿里的其它材料。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-material.html">查询材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查到 <code>stage</code> 为 <code>failed</code> 后才调用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-material.html">查询材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试后继续用同一个 <code>materialRef</code> 轮询</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../tune/retry-tune-material.html">重试调优材料处理</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优材料的重试用它</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d/retry" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7092b4d6f81a3c5e7092b4d6f81a3c5e" \
  -d '{"workspaceRef": "ws_0123456789abcdef"}'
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
    "stage": "parsing",
    "usable": false,
    "nextAction": "query"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">材料引用，即 登记材料 响应里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次重试生成一个新的随机值，至少 16 个字符。同一次重试网络超时后用同一个键重发，不会重复排队（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用，同请求路径里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类别。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名。上游给出时返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段。<code>uploaded</code> 已登记，服务端还没有受理处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有的材料重复，不计入 / <code>failed</code> 处理失败，可用 重试材料处理 重试 / <code>rejected</code> 被拒，重试无效，需更换或排除 / <code>unknown</code> 处理结果暂不确定，继续查询，不要当成可用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>usable</code></span><span class="field-type">bool</span></div><div class="field-description">这份材料现在能否用于创建。只有它为 true 才可以选入预览创建；<code>stage</code> 为 <code>ready</code> 时为 true</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">当前状态的说明，给用户看的文本，由上游给出，如“这份资料没有读出可用内容”。处理中、失败、被拒时一般会有（最长 512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>duplicateOf</code></span><span class="field-type">string</span></div><div class="field-description">与哪一份材料重复，值为那份材料的引用。仅 <code>stage</code> 为 <code>duplicate</code> 时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识，处理完成后才有（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的费用提示，由上游给出（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 文件还没传，先传到签名地址 / <code>query</code> 还在处理，继续用 查询材料 查询 / <code>retry</code> 处理失败，可用 重试材料处理 重试 / <code>replace</code> 这份不能用，需要更换或排除 / <code>none</code> 无需动作。调用方以 <code>stage</code> 为准，未识别的取值按 <code>stage</code> 处理（长度 1～32）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put</code></span><span class="field-type">object</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.url</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（长度 12～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.method</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回。<code>PUT</code> 是该字段在 登记材料 里唯一的取值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers</code></span><span class="field-type">object[]</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].name</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].value</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（长度 0～4096）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">本接口不返回（最小 1）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料不是处理失败，而是被拒（<code>rejected</code>）或重复，重试不会变好，需要更换或排除。错误里的 <code>upstreamMessage</code> 是上游的说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料还在处理中，或已经有一次重试在进行。不要再次重试，改用 查询材料 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料不属于当前用户或当前企业，或不在请求体 <code>workspaceRef</code> 指定的草稿里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于另一份内容不同的请求</span></div></div></div>
</div>

### 业务说明

- 重试成功只表示重新排上了处理，结果仍要用 查询材料 轮询。
- 重试可能再次产生处理费用，以上游的 `notice` 为准。
- 重试只针对材料本身，不会创建数字员工，也不会重新上传其它文件。
