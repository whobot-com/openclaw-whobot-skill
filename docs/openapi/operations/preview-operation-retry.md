---
layout: openapi
title: 预览重试
api_method: POST
api_path: /api/v1/operations/{operationRef}/retry-preview
api_summary: 预览重试
api_request: |
  curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0/retry-preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "operationRef": "op_0123456789abcdef0",
      "runRef": "run_0123456789abcdef",
      "attempt": "rty_3f9a1c7e5b2d4a6f8e0c",
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
      "recomputesGeneration": false,
      "confirm": {
        "title": "确认继续原来的创建",
        "expiresAt": "2026-12-06T10:10:00Z",
        "items": [
          {
            "label": "恢复步骤",
            "value": "交付"
          },
          {
            "label": "已生成内容",
            "value": "沿用，不重新生成"
          }
        ]
      }
    }
  }
---


# 预览重试

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/retry-preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能重试同一个安装、同一个用户、同一个企业提交的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览重试一个失败的创建数字员工操作，返回确认卡片和一次性的确认令牌。不会重新创建，也不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认操作是 <code>staff_create</code>、<code>state</code> 为 <code>failed</code>，且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">被重试的操作由提交创建产生</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="retry-operation.html">提交重试</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交重试</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0/retry-preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "operationRef": "op_0123456789abcdef0",
    "runRef": "run_0123456789abcdef",
    "attempt": "rty_3f9a1c7e5b2d4a6f8e0c",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
    "recomputesGeneration": false,
    "confirm": {
      "title": "确认继续原来的创建",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {
          "label": "恢复步骤",
          "value": "交付"
        },
        {
          "label": "已生成内容",
          "value": "沿用，不重新生成"
        }
      ]
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要重试的操作引用，必须是创建数字员工（<code>staff_create</code>）的操作（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认。契约里的 <code>unknown</code> 实际不会返回：原操作结果不确定时，本接口返回 <code>ACTION_NOT_AVAILABLE</code> 错误</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">被重试的操作引用，同请求路径里的 <code>operationRef</code>。重试成功后仍是这个操作，不会产生新的操作</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runRef</code></span><span class="field-type">string</span></div><div class="field-description">生成任务的引用，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>attempt</code></span><span class="field-type">string</span></div><div class="field-description">这一次重试的标识，<code>rty_</code> 开头。同一个失败点上的多次预览得到同一个值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌。交给 提交重试 提交，只能用一次，10 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recomputesGeneration</code></span><span class="field-type">bool</span></div><div class="field-description">重试是否会重新生成内容。false 表示沿用已经生成的内容，只把失败的那一步补上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“确认继续原来的创建”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，UTC，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示：恢复步骤；有重试费用时的“费用”；不重新生成时的“已生成内容”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称，如“恢复步骤”“费用”“已生成内容”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容。“恢复步骤”的内容如“继续生成”“交付”“材料处理”；“已生成内容”的内容为“沿用，不重新生成”</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个操作不是创建数字员工的操作；或它当前不能重试（没有失败、失败后不可恢复、结果还不确定）。结果不确定时先用 查询操作详情 查询原操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">向生成服务核实原操作状态时，得到了无法识别的状态</span></div></div></div>
</div>

### 业务说明

- 请求体为空，服务端不读取它。
- 只有创建数字员工的操作支持重试。调优、版本回退、上岗状态变更失败后，回到各自的预览接口重新发起。
- 预览前服务端会先向生成服务核实原操作的最新状态，以它为准判断能不能重试。
- 确认令牌有效期内重复预览，返回同一个令牌和同一张卡片，不会签发新的。
- 卡片里有“费用”一项时，表示重试要另外收费，金额以卡片为准。
