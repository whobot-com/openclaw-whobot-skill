---
layout: openapi
title: 查询材料
api_method: GET
api_path: /api/v1/agents/creation/materials/{materialRef}
api_summary: 查询材料
api_request: |
  curl "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "up_3e5a7c9b1d",
      "workspaceRef": "ws_0123456789abcdef",
      "kind": "document",
      "filename": "产品手册.pdf",
      "stage": "ready",
      "usable": true,
      "contentVersion": "c1f7a9e2",
      "nextAction": "none"
    }
  }
---


# 查询材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/materials/{materialRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能查当前用户在当前企业下的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一份材料当前的真实处理阶段和是否可用。只读，不会推动处理，也不会把结果不确定的材料当成可用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-staff-material.html">完成材料上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成上传后用同一个 <code>materialRef</code> 查询</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="retry-staff-material.html">重试材料处理</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>failed</code> 时可以重试这一份</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/save-staff-draft.html">保存草稿内容</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料 <code>usable</code> 为 true 后，把它的 <code>materialRef</code> 写进草稿选用的材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿选用的材料都处理完后预览创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../tune/get-tune-material.html">查询调优材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优材料的查询用它</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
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
    "stage": "ready",
    "usable": true,
    "contentVersion": "c1f7a9e2",
    "nextAction": "none"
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
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料不属于当前用户或当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料已被删除或不存在</span></div></div></div>
</div>

### 业务说明

- 查到 `uploaded` 表示服务端还没受理处理：文件已传完就调 完成材料上传，不需要重传。
- 本接口不支持长轮询，每次立即返回。
- 处理失败时的响应片段（可重试）：

  ```json
  {"materialRef": "up_3e5a7c9b1d", "workspaceRef": "ws_0123456789abcdef", "kind": "document", "stage": "failed", "usable": false, "reason": "资料处理失败，可以只重试这一份", "nextAction": "retry"}
  ```
- 被拒时的响应片段（不可重试，需更换或排除）：

  ```json
  {"materialRef": "up_3e5a7c9b1d", "workspaceRef": "ws_0123456789abcdef", "kind": "document", "stage": "rejected", "usable": false, "reason": "这份资料没有读出可用内容", "nextAction": "replace"}
  ```
- 查询本身失败（`UPSTREAM_UNAVAILABLE` 等）不代表材料失败，稍后再查同一个 `materialRef`。
