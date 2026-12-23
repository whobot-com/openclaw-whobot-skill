---
layout: openapi
title: 提交雇佣
api_method: POST
api_path: /api/v1/agents/creation/operations/{operationRef}/hire
api_summary: 提交雇佣
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/operations/op_0123456789abcdef0/hire" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f"}'
api_response: |
  {
    "ok": true,
    "data": {
      "ref": "op_0123456789abcdef0",
      "kind": "staff_create",
      "owner_user": "700000000000001",
      "owner_corp": "900000000000001",
      "params_digest": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
      "quote": "0.6 元（预估）",
      "state": "succeeded",
      "phase": "delivering",
      "upstream_refs": [
        "spr_7b1e9c3a5d2f4e6a"
      ],
      "result_projection": {
        "operationRef": "op_0123456789abcdef0",
        "preparationRef": "spr_7b1e9c3a5d2f4e6a",
        "runRef": "run_8a6f3c1e9b2d4f70",
        "workspaceRef": "ws_ef72a1296403418c",
        "name": "种植牙售前顾问",
        "staffId": "200000000000001",
        "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
        "hire": {
          "status": "succeeded",
          "bound": true,
          "benchmarkName": "口腔顾问",
          "defaultBrand": "星河口腔",
          "defaultPosition": "售前顾问",
          "opening": "您好，这里是星河口腔，请问是王女士吗？",
          "expiresAt": "2026-12-07T10:00:00Z",
          "expired": false,
          "pricingOptions": [
            {
              "mode": "effect",
              "label": "按效果付费",
              "price": "¥6/意向"
            },
            {
              "mode": "seat",
              "label": "按坐席付费",
              "price": "¥750/坐席/月"
            }
          ]
        }
      },
      "created_at": "2026-12-06T10:00:30Z",
      "updated_at": "2026-12-06T10:31:12Z"
    }
  }
---


# 提交雇佣

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/operations/{operationRef}/hire</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览雇佣时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交雇佣。服务端向平台发起一次建员工的请求，并把结果记在同一个创建操作上，返回这个操作的最新状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-hire.html">预览雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code>，路径里的 <code>operationRef</code> 必须是同一个操作</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回的 <code>state</code> 为 <code>in_progress</code> 或 <code>unknown</code> 时，用它继续查询同一个操作，直到出结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/get-employee-status.html">查询上岗状态</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好后用 <code>result_projection.agentRef</code> 查询新员工的上岗状态；新员工处于培训中</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../phone-trial/preview-phone-trial.html">预览电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好后可以用 <code>result_projection.agentRef</code> 让新员工打电话试试</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/operations/op_0123456789abcdef0/hire" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "ref": "op_0123456789abcdef0",
    "kind": "staff_create",
    "owner_user": "700000000000001",
    "owner_corp": "900000000000001",
    "params_digest": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
    "quote": "0.6 元（预估）",
    "state": "succeeded",
    "phase": "delivering",
    "upstream_refs": [
      "spr_7b1e9c3a5d2f4e6a"
    ],
    "result_projection": {
      "operationRef": "op_0123456789abcdef0",
      "preparationRef": "spr_7b1e9c3a5d2f4e6a",
      "runRef": "run_8a6f3c1e9b2d4f70",
      "workspaceRef": "ws_ef72a1296403418c",
      "name": "种植牙售前顾问",
      "staffId": "200000000000001",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "hire": {
        "status": "succeeded",
        "bound": true,
        "benchmarkName": "口腔顾问",
        "defaultBrand": "星河口腔",
        "defaultPosition": "售前顾问",
        "opening": "您好，这里是星河口腔，请问是王女士吗？",
        "expiresAt": "2026-12-07T10:00:00Z",
        "expired": false,
        "pricingOptions": [
          {
            "mode": "effect",
            "label": "按效果付费",
            "price": "¥6/意向"
          },
          {
            "mode": "seat",
            "label": "按坐席付费",
            "price": "¥750/坐席/月"
          }
        ]
      }
    },
    "created_at": "2026-12-06T10:00:30Z",
    "updated_at": "2026-12-06T10:31:12Z"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">创建操作的引用，必须与 预览雇佣 预览时的是同一个（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览雇佣 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ref</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，同请求路径里的 <code>operationRef</code>（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">操作种类，固定为 <code>staff_create</code>（创建数字员工）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>owner_user</code></span><span class="field-type">string</span></div><div class="field-description">发起这个操作的用户 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>owner_corp</code></span><span class="field-type">string</span></div><div class="field-description">发起这个操作的企业 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>params_digest</code></span><span class="field-type">string</span></div><div class="field-description">提交创建时参数的摘要，排查问题用，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>quote</code></span><span class="field-type">string</span></div><div class="field-description">提交创建时的费用说明（生成费用的预估文本），如“0.6 元（预估）”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">操作状态。本接口可能返回：<code>succeeded</code> 数字员工已建好 / <code>in_progress</code> 平台正在建员工，用 查询操作详情 继续查询 / <code>unknown</code> 请求已发出但没有拿到明确结果，员工可能已经建出，不要重新预览或提交，用 查询操作详情 查询 / <code>needs_input</code> 平台报告这次没有建成，操作回到等待雇佣，可以从 预览雇佣 重新开始</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phase</code></span><span class="field-type">string</span></div><div class="field-description">细分阶段。本接口可能返回：<code>delivering</code> 员工已建好，正在收尾 / <code>hiring</code> 正在建员工或结果未知 / <code>awaiting_hire</code> 等待雇佣</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>upstream_refs</code></span><span class="field-type">string[]</span></div><div class="field-description">这个操作关联的生成平台引用，排查问题用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">map[string]string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactTitle</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（只出现在调优操作上）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactUrl</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（只出现在调优操作上）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contactNote</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回（只出现在调优操作上）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>created_at</code></span><span class="field-type">string</span></div><div class="field-description">操作的创建时间，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>updated_at</code></span><span class="field-type">string</span></div><div class="field-description">操作最近一次更新的时间，RFC 3339 格式</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期。回到 预览雇佣 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌不是雇佣的令牌、不属于这个操作、提交者与预览者不一致，或预览之后操作的状态或员工配置已经变化。用 查询操作详情 看清当前状态后再决定是否重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>STAFF_CONFIG_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">员工配置已超过 24 小时失效，需要重新创建，会重新收费。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工配置已过期，没有建员工，操作变为失败。需要重新生成（重新收费）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>TRAINING_LIMIT_REACHED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">企业培训中的数字员工已达上限，请先到管理平台上线或解雇员工后再创建。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业名下培训中的数字员工已达上限，没有建员工。让用户先在管理平台处理已有的培训中员工，再从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PRICING_MODE_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持所选计费方式，请换一种。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台不接受所选的计费方式，没有建员工。换一种方式从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台正在用这份配置建员工。不要立刻重复提交；稍后用 查询操作详情 查看，仍在等待雇佣时再从 预览雇佣 重新预览提交，平台对同一份员工配置不会重复建员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作不存在或不属于当前安装、用户、企业；员工配置不属于当前企业或已被其他企业使用；或企业已清算</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里。没有建员工，可以从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台暂时不可用，可以确定没有建员工。稍后从 预览雇佣 重新预览再提交</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再建一个员工，而是返回这个操作的最新状态。网络超时后用同一个令牌重发是安全的。
- 平台建员工是同步的，最长可能要一分多钟。HTTP 客户端的超时建议不少于 100 秒。
- `state` 为 `unknown` 时仍是成功响应（`ok` 为 `true`）。之后用 查询操作详情 查询同一个操作，服务端会向平台核对员工到底建没建出；不要重新预览再提交。
- 本接口不扣费。建出的数字员工处于培训中，培训中可以试打和调优；在管理平台正式上岗后才开始按所选计费方式收费。
- 响应示例只列了 `result_projection` 里与雇佣有关的部分，实际还带有生成阶段留下的进度、费用等字段，见 查询操作详情。其中 `hire` 下还有服务端内部使用的配置标识，调用方不要依赖。
- 返回上面的错误码（`STAFF_CONFIG_EXPIRED` 除外）时，操作回到等待雇佣的状态，原确认令牌作废，重新从 预览雇佣 预览即可。
- 字段名是下划线风格（`owner_user`、`result_projection`、`created_at`），与操作进度模块的 查询操作列表 / 查询操作详情 一致，和本模块其它接口的驼峰风格不同。
