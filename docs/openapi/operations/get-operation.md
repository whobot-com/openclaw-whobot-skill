---
layout: openapi
title: 查询操作详情
api_method: GET
api_path: /api/v1/operations/{operationRef}
api_summary: 查询操作详情
api_request: |
  curl "$BASE/api/v1/operations/op_0123456789abcdef0" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "ref": "op_0123456789abcdef0",
      "kind": "staff_create",
      "owner_user": "1001",
      "owner_corp": "2001",
      "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      "quote": "1 元（预估）",
      "state": "in_progress",
      "phase": "generating",
      "upstream_refs": [
        "prep_0123456789abcdef"
      ],
      "result_projection": {
        "operationRef": "op_0123456789abcdef0",
        "preparationRef": "prep_0123456789abcdef",
        "runRef": "run_0123456789abcdef",
        "workspaceRef": "ws_bc72a1296403418c",
        "name": "售后回访专员",
        "phase": "generating",
        "percent": 40,
        "steps": [
          {
            "key": "understand",
            "label": "理解对话",
            "status": "ok"
          },
          {
            "key": "script",
            "label": "写话术",
            "status": "run"
          },
          {
            "key": "configure",
            "label": "配置员工",
            "status": "wait"
          }
        ],
        "nextAction": "wait"
      },
      "created_at": "2026-12-06T02:00:00Z",
      "updated_at": "2026-12-06T02:01:10Z"
    }
  }
---


# 查询操作详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。按操作种类还需要：<code>staff_create</code> 要 <code>staff:read</code> 或 <code>staff:create</code>；<code>staff_tune</code>、<code>staff_revert</code> 还没有结果时要 <code>staff:read</code> 或 <code>staff:update</code>；<code>employee_status</code> 还没有结果时要 <code>owned:control</code>。只能查同一个安装、同一个用户、同一个企业提交的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">按操作引用查询一个操作的当前状态和结果。对创建、调优、版本回退、上岗状态变更，查询时会向上游核实最新进展；没有长轮询，立即返回。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交创建后返回 <code>operationRef</code>，种类为 <code>staff_create</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/confirm-staff-hire.html">提交雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交雇佣后继续查询同一个 <code>staff_create</code> 操作</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/confirm-staff-revert.html">提交版本回退</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交版本回退后返回 <code>operationRef</code>，种类为 <code>staff_revert</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../tune/confirm-staff-tune.html">提交调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交调优后返回 <code>operationRef</code>，种类为 <code>staff_tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/confirm-employee-status.html">提交上岗状态变更</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交上岗状态变更后返回 <code>operationRef</code>，种类为 <code>employee_status</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../leads/submit-agent-lead-upload.html">上传线索</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索返回 <code>upl_</code> 开头的 <code>operationRef</code>，查询它得到的是上传结果的结构，见业务说明</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-operations.html">查询操作列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">手上没有引用时，从列表里取 <code>items[].ref</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/preview-staff-hire.html">预览雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>staff_create</code> 的 <code>state</code> 为 <code>needs_input</code>、<code>phase</code> 为 <code>awaiting_hire</code> 时（自动雇佣被拒），用户处理好原因后重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-operation-retry.html">预览重试</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>staff_create</code> 的 <code>state</code> 为 <code>failed</code> 且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code> 时，可以预览重试</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/operations/op_0123456789abcdef0" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "ref": "op_0123456789abcdef0",
    "kind": "staff_create",
    "owner_user": "1001",
    "owner_corp": "2001",
    "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "quote": "1 元（预估）",
    "state": "in_progress",
    "phase": "generating",
    "upstream_refs": [
      "prep_0123456789abcdef"
    ],
    "result_projection": {
      "operationRef": "op_0123456789abcdef0",
      "preparationRef": "prep_0123456789abcdef",
      "runRef": "run_0123456789abcdef",
      "workspaceRef": "ws_bc72a1296403418c",
      "name": "售后回访专员",
      "phase": "generating",
      "percent": 40,
      "steps": [
        {
          "key": "understand",
          "label": "理解对话",
          "status": "ok"
        },
        {
          "key": "script",
          "label": "写话术",
          "status": "run"
        },
        {
          "key": "configure",
          "label": "配置员工",
          "status": "wait"
        }
      ],
      "nextAction": "wait"
    },
    "created_at": "2026-12-06T02:00:00Z",
    "updated_at": "2026-12-06T02:01:10Z"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">操作引用，即提交接口返回的 <code>operationRef</code>，或 查询操作列表 响应里的 <code>items[].ref</code>（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，同请求路径里的 <code>operationRef</code>（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">操作的种类。<code>staff_create</code> 创建数字员工 / <code>staff_tune</code> 调优 / <code>staff_revert</code> 版本回退 / <code>employee_status</code> 变更上岗状态 / <code>assistant_tool</code> 个人助理工具的确认动作 / <code>clue_package_control</code> 暂停或恢复线索包 / <code>phone_trial</code> 电话试拨 / <code>web_call</code> 网页通话</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>owner_user</code></span><span class="field-type">string</span></div><div class="field-description">提交这个操作的用户的标识。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>owner_corp</code></span><span class="field-type">string</span></div><div class="field-description">提交这个操作时所在企业的标识。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>params_digest</code></span><span class="field-type">string</span></div><div class="field-description">提交参数的摘要。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>quote</code></span><span class="field-type">string</span></div><div class="field-description">确认时展示给用户的费用说明，如“免费”“按平台实际计费”“2 元（预估）”，可能为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">操作的状态，决定调用方是否继续轮询。<code>in_progress</code> 进行中 / <code>succeeded</code> 已完成 / <code>failed</code> 没有完成 / <code>unknown</code> 结果不确定，不要自动重试 / <code>needs_input</code> 等用户补一步 / <code>canceled</code> 已取消 / <code>accepted</code> 已受理，记录不再更新。各状态的处理方式见“使用场景”里的状态表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phase</code></span><span class="field-type">string</span></div><div class="field-description">细分阶段，取值随 <code>kind</code> 不同，见业务说明里的阶段表。只用于展示进度，不要用它判断是否结束</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>upstream_refs</code></span><span class="field-type">string[]</span></div><div class="field-description">上游系统里对应记录的标识。服务端台账字段，调用方不需要使用，可能不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result_projection</code></span><span class="field-type">object</span></div><div class="field-description">操作的结果或进展，是一个对象，里面的字段随 <code>kind</code> 不同，见业务说明。出现没有列出的字段时忽略即可</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">map[string]string</span></div><div class="field-description">操作记录不返回这个字段。它只出现在上传线索（<code>upl_</code> 引用）的响应结构里，见业务说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactTitle</code></span><span class="field-type">string</span></div><div class="field-description">客服联系方式的标题。仅调优已完成、且其中有条目转给了人工处理时返回，下面两个字段同此</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactUrl</code></span><span class="field-type">string</span></div><div class="field-description">客服二维码的地址，http 或 https 链接。没有配置合法链接时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactNote</code></span><span class="field-type">string</span></div><div class="field-description">客服的补充说明，如服务时间</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>created_at</code></span><span class="field-type">string</span></div><div class="field-description">操作的创建时间，即提交的时间，UTC，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>updated_at</code></span><span class="field-type">string</span></div><div class="field-description">操作记录最近一次更新的时间，UTC，RFC 3339 格式</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的。两种情况不区分</span></div></div></div>
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>upl_</code> 开头的引用对应的上传记录不存在或已过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回了无法识别的状态。服务端不会把它当成成功或失败，稍后再查</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌有 <code>owned:read</code>，但缺少该种类操作在核实进展时需要的授权范围，见鉴权一栏</span></div></div></div>
</div>

### 业务说明

- **查询会核实进展**：`staff_create` 每次查询都向生成服务取最新进度；`staff_tune`、`staff_revert`、`employee_status` 在还没有结果（`in_progress` 或 `unknown`）时，查询会向上游核实并把结果记下来。所以提交接口返回 `unknown` 后，正确做法是过一会儿查这个操作，而不是重新提交。核实时发现上游明确失败的，这一次查询可能直接返回对应的错误码，再查一次得到的是 `state` 为 `failed` 的操作。
- **各种类的阶段（`phase`）**：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_create</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / 生成过程中的阶段名由生成服务给出，如 <code>preparing</code>、<code>generating</code>、<code>delivering</code> / <code>awaiting_hire</code> 自动雇佣被拒，等用户重新雇佣 / <code>hiring</code> 正在雇佣（内容生成后服务端自动雇佣）</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>tuning</code> 调优进行中 / <code>tuned</code> 调优已结束 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>reverted</code> 已回退 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>applied</code> 已生效 / <code>rejected</code> 被拒绝 / <code>not_applied</code> 核实后发现没有生效，可以重新操作 / <code>status_changed</code> 数字员工已是别的状态，无法确认这次变更是否生效</div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>applied</code> 已执行 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-value">固定为 <code>dispatched</code> 已发给交付平台</div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-value">固定为 <code>prepared</code> 通话已准备好</div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-value"><code>needs_input</code> 等待验证码 / <code>succeeded</code> 已发起拨号 / <code>unknown</code> 结果不确定 / <code>failed</code> 没有拨出</div></div></div>
</div>

- **各种类的结果（`result_projection`）**，只列调用方用得到的字段：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>baseVersion</code> 调优前的版本；<code>fee</code> 费用，含 <code>amount</code>、<code>currency</code>、<code>estimated</code> 是否为预计值；<code>version</code> 调优后的版本；<code>changed</code> 这次调优是否改动了数字员工；<code>partial</code> 是否只完成了一部分；<code>note</code> 给用户看的结果说明；<code>items[]</code> 每条调优意见的处理结果，含 <code>scene</code>、<code>said</code>、<code>expect</code>、<code>exact</code>、<code>status</code>（<code>applied</code> 已改好 / <code>human</code> 已转人工处理等）、<code>retest</code> 复测结果、<code>reason</code> 说明；<code>failureCode</code>、<code>failureMessage</code> 失败时的错误码和原因</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>baseVersion</code> 回退前的版本、<code>targetVersion</code> 要回退到的版本、<code>targetNote</code>；成功后有 <code>version</code> 当前版本、<code>revertedTo</code>、<code>note</code>、<code>history[]</code> 版本记录；<code>failureCode</code>、<code>failureMessage</code> 失败时的错误码和原因</div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>action</code> 变更动作、<code>actionLabel</code> 动作的中文名；<code>fromStatus</code> 变更前的状态；<code>workStatus</code>、<code>statusLabel</code> 核实到的当前状态及其中文名；<code>warning</code> 需要转告用户的提示</div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-value"><code>state</code> 同外层；<code>result</code> 工具的执行结果；<code>followUp</code> 建议接着调用的工具；<code>code</code> 失败时的错误码</div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-value"><code>packageRef</code> 线索包引用；<code>action</code> <code>pause</code> 或 <code>resume</code></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-value">与 提交电话试拨 响应的 <code>data</code> 相同</div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-value">与 提交网页通话 响应的 <code>data</code> 相同</div></div></div>
</div>

- **调优转人工**：调优已完成且 `result_projection.items[]` 里有 `status` 为 `human` 的条目时，响应会多出 `contactTitle`、`contactUrl`、`contactNote`，宿主据此向用户展示客服联系方式。
- **查询上传线索**：`operationRef` 以 `upl_` 开头时，响应的 `data` 不是上面的操作结构，而是与 上传线索 响应相同的上传结果（`operationRef`、`agentId`、`label`、`source`、`status`、`receipt`、`notice`、`errorCode`、`support`、`dedupDays`、`followUp`）。它没有 `state` 字段，调用方按 `status` 判断：`submitted` 已提交、等平台后台导入，`imported`、`partial`、`duplicate` 视为已完成，`failed`、`rejected` 视为失败，`unknown`、`incomplete` 视为结果不确定。`followUp` 的含义和用法见 上传线索 / 查询上传线索包状态。
- **录音方式**：录音方式（提交创建（录音））提交时使用的操作标识也可以在这里查询，第一次查询时服务端把它登记成一个 `staff_create` 操作，之后与其它操作一样。
- 响应带 `Cache-Control: no-store`，调用方不要缓存。
