---
layout: openapi
title: 创建草稿
api_method: POST
api_path: /api/v1/agents/creation/workspaces
api_summary: 创建草稿
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/workspaces" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -H "Idempotency-Key: 9f2c4e6a8b0d1f3a5c7e9b1d3f5a7c9e" \
    -d '{
      "name": "售前顾问",
      "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "workspaceRef": "ws_0123456789abcdef",
      "name": "售前顾问",
      "status": "ready",
      "readyCount": 0,
      "revision": 0,
      "bindingMode": "locked",
      "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "nextAction": "upload_more",
      "updatedAt": "2026-12-06T10:00:00Z"
    }
  }
---


# 创建草稿

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。草稿归当前用户和当前企业所有，身份取自令牌，请求体里不接受用户或企业标识。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">新建一份创建数字员工用的草稿，返回草稿引用。可以同时固定一个标杆或一个参考员工，固定后这份草稿不能再换。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认 <code>creationEnabled</code> 为 true；要传 <code>benchmarkRef</code> 或 <code>referenceAgentRef</code> 时还要确认响应里有 <code>draftBinding</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-benchmark.html">检查标杆能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">传 <code>benchmarkRef</code> 前先检查标杆</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-reference.html">检查参考员工能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">传 <code>referenceAgentRef</code> 前先检查参考员工</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-material.html">登记材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>workspaceRef</code> 登记材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/save-staff-draft.html">保存草稿内容</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>workspaceRef</code> 和 <code>revision</code> 保存业务信息和选用的材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不传材料、只照标杆或参考员工创建时，可直接预览创建</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 9f2c4e6a8b0d1f3a5c7e9b1d3f5a7c9e" \
  -d '{
    "name": "售前顾问",
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_0123456789abcdef",
    "name": "售前顾问",
    "status": "ready",
    "readyCount": 0,
    "revision": 0,
    "bindingMode": "locked",
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "nextAction": "upload_more",
    "updatedAt": "2026-12-06T10:00:00Z"
  }
}
```

### 请求参数

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次建草稿生成一个新的随机值。同一个键和相同请求体重发，返回同一份草稿；同一个键配不同请求体返回 <code>IDEMPOTENCY_CONFLICT</code>（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmarkRef</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">要固定的标杆数字员工引用，即 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code>。与 <code>referenceAgentRef</code> 只能传一个（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">要固定的参考员工引用，即本企业自己的数字员工在 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 里的 <code>agent</code>。与 <code>benchmarkRef</code> 只能传一个（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">草稿的名称，用于在草稿列表里辨认。不传时由上游决定（长度 1～128）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>bindingMode</code></span><span class="field-type">string</span></div><div class="field-description">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmarkRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">草稿名称。没有名称时不返回（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">草稿所属企业的名称。上游给出时才返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>readyCount</code></span><span class="field-type">int</span></div><div class="field-description">草稿里处理完成、不重复的有效录音数（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>revision</code></span><span class="field-type">int</span></div><div class="field-description">草稿的修订号（可以是 0），由上游维护。保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回，用来发现草稿被别处改过（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">object</span></div><div class="field-description">草稿上已保存的业务信息，由 保存草稿内容 写入。没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.company</code></span><span class="field-type">string</span></div><div class="field-description">企业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.brand</code></span><span class="field-type">string</span></div><div class="field-description">品牌名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.industry</code></span><span class="field-type">string</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.scene</code></span><span class="field-type">string</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.product</code></span><span class="field-type">string</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.audience</code></span><span class="field-type">string</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.goal</code></span><span class="field-type">string</span></div><div class="field-description">通话目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.selling_points</code></span><span class="field-type">string</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_say</code></span><span class="field-type">string</span></div><div class="field-description">必须说到的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_not</code></span><span class="field-type">string</span></div><div class="field-description">不能说的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿上保存的每通电话业务属性。与 businessInfo 企业事实分开；没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>selectedMaterialRefs</code></span><span class="field-type">string[]</span></div><div class="field-description">下一次预览创建选用的材料引用列表，由 保存草稿内容 写入。没有选过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿里的录音概况。没有录音时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].stage</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].duplicate</code></span><span class="field-type">bool</span></div><div class="field-description">是否与草稿里已有的录音内容重复。重复的不计入 <code>readyCount</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音（用录音创建时需要补充；只用资料、标杆或参考员工创建时可以忽略） / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>updatedAt</code></span><span class="field-type">string</span></div><div class="field-description">草稿最近一次变更的时间，RFC 3339 格式（UTC）。可用来区分同名草稿。上游没有给出时不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于另一份内容不同的请求</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同时传了 <code>benchmarkRef</code> 和 <code>referenceAgentRef</code>（<code>userMessage</code> 为“标杆和参考员工只能选一个。”），或引用的类型不对（如把自己名下数字员工的引用当标杆传）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">传了 <code>benchmarkRef</code> 或 <code>referenceAgentRef</code>，但当前环境不支持建草稿时固定（查询创建能力 没有返回 <code>draftBinding</code>）；或要固定的标杆、参考员工没有通过检查，<code>data.reason</code> 同 检查标杆能否用于创建 / 检查参考员工能否用于创建</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">要固定的标杆或参考员工不存在，或参考员工不属于当前企业</span></div></div></div>
</div>

### 业务说明

- 请求体可以是空对象 `{}`，表示建一份什么都没固定的草稿。请求体里出现未定义的字段（包括 `userId`、`corpId` 之类的身份字段）会返回 `INVALID_ARGUMENT`。
- 固定了标杆或参考员工的草稿（`bindingMode` 为 `locked`）之后不能改选。用户想换一个时，重新建一份草稿。
- 草稿可以存在多份。要接着做以前的草稿，用 查询草稿列表 列出来让用户选，不要替用户挑。
