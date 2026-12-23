---
layout: openapi
title: 预览创建（录音）
api_method: POST
api_path: /api/v1/agents/creation/workspaces/{workspaceRef}/prepare
api_summary: 预览创建（录音）
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/prepare" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Idempotency-Key: 2c4e6f1c2a9e4b7d4f0a8c3e5d7b9a1f" \
    -H "Content-Type: application/json" \
    -d '{}'
api_response: |
  {
    "ok": true,
    "data": {
      "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
      "workspaceRef": "ws_ef72a1296403418c",
      "corpId": "900000000000001",
      "enterpriseName": "星河口腔医疗有限公司",
      "readyCount": 3,
      "recordings": [
        {
          "recordingRef": "rec_5e7a9c1b3d2f4a60",
          "version": "9f2c4e6a8b0d1f3e"
        },
        {
          "recordingRef": "rec_6f8b0d2c4e3a5b71",
          "version": "1a3c5e7f9b2d4f60"
        },
        {
          "recordingRef": "rec_7a9c1e3d5f4b6c82",
          "version": "2b4d6f8a0c3e5a71"
        }
      ],
      "expiresAt": "2026-12-06T10:30:00Z",
      "costNotice": "创建数字员工将对录音进行分析并可能产生费用。",
      "estimatedCost": {
        "amount": "12.50",
        "currency": "CNY",
        "basis": "yanling_estimate",
        "isEstimate": true
      },
      "nextAction": "confirm"
    }
  }
---


# 预览创建（录音）

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/prepare</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能预览自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">让生成平台按草稿里当前的有效录音定稿，返回一个确认引用和有效录音数、费用说明，供调用方向用户确认。不开始生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-staff-upload.html">完成录音上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音上传并通知完成</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-workspace.html">查询草稿详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认录音已处理完、<code>readyCount</code> 达到最少数量</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-run.html">提交创建（录音）</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmationRef</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，返回现成的确认卡片和确认令牌</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/recover-staff-creation.html">找回创建进度</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">丢了后续结果时，可凭 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code>）找回进度</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/prepare" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 2c4e6f1c2a9e4b7d4f0a8c3e5d7b9a1f" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
    "workspaceRef": "ws_ef72a1296403418c",
    "corpId": "900000000000001",
    "enterpriseName": "星河口腔医疗有限公司",
    "readyCount": 3,
    "recordings": [
      {
        "recordingRef": "rec_5e7a9c1b3d2f4a60",
        "version": "9f2c4e6a8b0d1f3e"
      },
      {
        "recordingRef": "rec_6f8b0d2c4e3a5b71",
        "version": "1a3c5e7f9b2d4f60"
      },
      {
        "recordingRef": "rec_7a9c1e3d5f4b6c82",
        "version": "2b4d6f8a0c3e5a71"
      }
    ],
    "expiresAt": "2026-12-06T10:30:00Z",
    "costNotice": "创建数字员工将对录音进行分析并可能产生费用。",
    "estimatedCost": {
      "amount": "12.50",
      "currency": "CNY",
      "basis": "yanling_estimate",
      "isEstimate": true
    },
    "nextAction": "confirm"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次预览生成一个新的随机值。因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmationRef</code></span><span class="field-type">string</span></div><div class="field-description">确认引用，<code>cnf_</code> 开头。交给 提交创建（录音） 提交，只能用一次。它不是材料流程的确认令牌，不能交给 提交创建（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>corpId</code></span><span class="field-type">string</span></div><div class="field-description">当前登录企业的 ID（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">当前登录企业的名称，展示给用户确认“给哪家企业创建”（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>readyCount</code></span><span class="field-type">int</span></div><div class="field-description">有效录音数：处理完成且不重复的录音数量（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings</code></span><span class="field-type">object[]</span></div><div class="field-description">这次定稿采用的录音。提交时生成平台会核对它们没有变化</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].version</code></span><span class="field-type">string</span></div><div class="field-description">录音内容的版本指纹，不是转写文本（长度 8～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认引用的过期时间，RFC 3339 格式，由生成平台给出</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>costNotice</code></span><span class="field-type">string</span></div><div class="field-description">费用说明，展示给用户。上游没有给出时为“创建数字员工将对录音进行分析并可能产生费用。”（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost</code></span><span class="field-type">object</span></div><div class="field-description">生成费用的预估。上游没有给出完整的金额、币种和依据时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.amount</code></span><span class="field-type">string</span></div><div class="field-description">金额，十进制字符串，如 <code>12.50</code>（长度 1～32）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.currency</code></span><span class="field-type">string</span></div><div class="field-description">币种，如 <code>CNY</code>（长度 3～8）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.basis</code></span><span class="field-type">string</span></div><div class="field-description">金额的依据，由生成平台给出，如 <code>yanling_estimate</code>（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.isEstimate</code></span><span class="field-type">bool</span></div><div class="field-description">是否为预估值。为 <code>true</code> 时实际扣费以实际消耗为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步，正常为 <code>confirm</code>。<code>confirm</code> 向用户确认后提交 提交创建（录音） / <code>none</code> 没有特别建议 / <code>upload_more</code> 需要补传录音 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，最常见的是有效录音不足。这时错误的 <code>data.nextAction</code> 为 <code>upload_more</code>，<code>data.remaining</code> 是还差的通数，<code>userMessage</code> 提示补充录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份草稿已有一次创建在进行。响应头 <code>Retry-After</code> 给出建议的等待秒数；用 查询操作列表 / 查询操作详情 查看进度，不要再预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了不同的草稿上</span></div></div></div>
</div>

### 业务说明

- 请求体是空对象 `{}`。带了任何字段都会返回 `INVALID_ARGUMENT`。
- 这条流程的请求里不带员工名称和企业信息。需要指定名称、企业信息、标杆时请用材料流程（预览创建）。
- 预览之后如果录音有增减，原来的 `confirmationRef` 提交时会被拒绝，需要重新预览。
