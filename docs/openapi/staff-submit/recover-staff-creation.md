---
layout: openapi
title: 找回创建进度
api_method: POST
api_path: /api/v1/agents/creation/recover
api_summary: 找回创建进度
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/recover" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"role": "run", "ref": "run_8a6f3c1e9b2d4f70"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "in_progress",
      "role": "run",
      "ref": "run_8a6f3c1e9b2d4f70",
      "consumed": true,
      "operationRef": "op_0123456789abcdef0",
      "runRef": "run_8a6f3c1e9b2d4f70",
      "preparationRef": "spr_7b1e9c3a5d2f4e6a"
    }
  }
---


# 找回创建进度

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/recover</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。<code>role</code> 为 <code>preparation</code> 且尚未提交时会签发确认令牌，这种情况必须有 <code>staff:create</code>。只能找回自己在当前企业下的创建。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">凭旧流程留下的引用（确认引用、准备引用或任务引用）查这次创建走到了哪一步：已经提交过的，返回对应的操作；还没提交的，返回可以继续确认的卡片。不会新开一次创建。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create-recording/prepare-staff-run.html">预览创建（录音）</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的预览，返回 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code> 时的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建，返回 <code>preparationRef</code>（<code>role</code> 为 <code>preparation</code> 时的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_confirm</code> 且带 <code>confirmToken</code> 时，用户确认后提交到这里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create-recording/create-staff-run.html">提交创建（录音）</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_confirm</code> 且不带 <code>confirmToken</code>（<code>role</code> 为 <code>confirmation</code>）时，用户确认后用原来的 <code>confirmationRef</code> 提交到这里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回了 <code>operationRef</code> 时，用它查询进度</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/recover" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role": "run", "ref": "run_8a6f3c1e9b2d4f70"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "role": "run",
    "ref": "run_8a6f3c1e9b2d4f70",
    "consumed": true,
    "operationRef": "op_0123456789abcdef0",
    "runRef": "run_8a6f3c1e9b2d4f70",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a"
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>role</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">引用的种类，必须由调用方明确给出，服务端不会按引用的前缀去猜。<code>confirmation</code> 录音方式 预览创建（录音） 返回的确认引用（<code>cnf_</code> 开头） / <code>preparation</code> 预览创建 返回的准备引用 <code>preparationRef</code> / <code>run</code> 提交创建、提交创建（录音） 返回的任务引用 <code>runRef</code>（<code>run_</code> 开头）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">该种类下的原引用（最短 1）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">这次创建目前的状态。<code>needs_confirm</code> 还没有提交，等待用户确认 / <code>in_progress</code> 已提交，正在生成或正在建员工 / <code>needs_input</code> 生成已完成，等待雇佣（转 预览雇佣） / <code>succeeded</code> 数字员工已建好 / <code>failed</code> 生成失败 / <code>unknown</code> 结果还不确定，不要重新创建，用 查询操作详情 继续查询 / <code>canceled</code> 已取消。除 <code>needs_confirm</code> 外，都是对应操作的状态</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>role</code></span><span class="field-type">string</span></div><div class="field-description">请求里的 <code>role</code>，原样返回。<code>confirmation</code> 确认引用 / <code>preparation</code> 准备引用 / <code>run</code> 任务引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span></div><div class="field-description">请求里的 <code>ref</code>，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>consumed</code></span><span class="field-type">bool</span></div><div class="field-description">这个引用是否已经提交过。<code>true</code> 时不需要也不能再确认，按 <code>operationRef</code> 查进度；<code>false</code> 时 <code>state</code> 为 <code>needs_confirm</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">对应的操作引用，<code>op_</code> 开头。仅 <code>consumed</code> 为 <code>true</code> 时返回，交给 查询操作详情</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runRef</code></span><span class="field-type">string</span></div><div class="field-description">生成平台的任务引用。已知时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>preparationRef</code></span><span class="field-type">string</span></div><div class="field-description">准备引用。已知时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmationRef</code></span><span class="field-type">string</span></div><div class="field-description">录音方式的确认引用。已知时返回；<code>role</code> 为 <code>confirmation</code> 且尚未提交时就是请求里的 <code>ref</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">新签发（或仍然有效）的确认令牌，交给 提交创建。仅 <code>role</code> 为 <code>preparation</code> 且尚未提交时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，原样展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“确认创建数字员工”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认的过期时间，RFC 3339 格式（UTC）。带 <code>confirmToken</code> 时是令牌的过期时间</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目。<code>role</code> 为 <code>preparation</code> 时与 预览创建 的卡片相同；<code>role</code> 为 <code>confirmation</code> 时只有一项“说明：沿用原来的录音确认，不会新建任务”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>role</code> 不是三个取值之一，或 <code>ref</code> 与 <code>role</code> 对不上（例如把任务引用当成确认引用传）。<code>userMessage</code> 为“引用角色不匹配，不会按前缀猜测。”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不存在、属于别的用户或企业，或已经提交过但找不到对应的操作。不区分这几种情况，避免泄露引用是否存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用尚未提交，而创建数字员工当前未开放。已提交的创建不受影响，仍可找回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>role</code> 为 <code>preparation</code> 时，生成平台认为这份定稿内容已过期。回到 预览创建 重新预览</span></div></div></div>
</div>

### 业务说明

- 三种返回：
  1. `consumed` 为 `true`：创建已经提交过。返回对应操作的 `state` 和 `operationRef`，接下来用 查询操作详情。
  2. `consumed` 为 `false`、带 `confirmToken`（`role` 为 `preparation`）：还没提交。把卡片给用户确认后，用 `confirmToken` 调 提交创建。
  3. `consumed` 为 `false`、不带 `confirmToken`（`role` 为 `confirmation`）：还没提交。把卡片给用户确认后，用原来的 `confirmationRef` 调 提交创建（录音）。这时 `confirm.expiresAt` 只是展示用的时间，原确认是否过期以 提交创建（录音） 的结果为准。
- 尚未提交的准备引用的响应示例：

  ```json
  {
    "state": "needs_confirm",
    "role": "preparation",
    "ref": "spr_7b1e9c3a5d2f4e6a",
    "consumed": false,
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
    "confirm": {
      "title": "确认创建数字员工",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {"label": "企业", "value": "星河口腔医疗有限公司"},
        {"label": "名称", "value": "售前顾问"},
        {"label": "生成方式", "value": "录音生成"},
        {"label": "有效录音", "value": "3"}
      ]
    }
  }
  ```
- 本接口只读取和关联已有记录，不会让生成平台开始新的生成。
- 请求体只接受 `role`、`ref` 两个字段，多传会返回 `INVALID_ARGUMENT`。
