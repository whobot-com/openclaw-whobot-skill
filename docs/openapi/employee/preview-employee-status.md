---
layout: openapi
title: 预览上岗状态变更
api_method: POST
api_path: /api/v1/agents/{agent}/status/preview
api_summary: 预览上岗状态变更
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"action": "toWork"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "name": "售前顾问",
      "workStatus": "prepare",
      "statusLabel": "培训中",
      "action": "toWork",
      "actionLabel": "上岗",
      "fee": {
        "amount": "0.0000",
        "currency": "CNY",
        "free": true
      },
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
      "confirm": {
        "title": "确认上岗？",
        "items": [
          {
            "label": "员工",
            "value": "售前顾问"
          },
          {
            "label": "当前状态",
            "value": "培训中"
          },
          {
            "label": "操作",
            "value": "上岗"
          }
        ],
        "notes": [
          "上岗会应用当前版本，平台会检查线路、余额和坐席费",
          "上岗后员工按工作时段开始真实拨打或接听，并按计费方式产生费用"
        ],
        "expiresAt": "2026-12-06T10:10:00Z"
      }
    }
  }
---


# 预览上岗状态变更

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status/preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能操作当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验某个状态调整此刻是否可做，返回给用户看的确认卡片和一次性的确认令牌。不改变员工状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-employee-status.html">查询上岗状态</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从 <code>actions</code> 里选出要做的 <code>action</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-employee-status.html">提交上岗状态变更</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"action": "toWork"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "workStatus": "prepare",
    "statusLabel": "培训中",
    "action": "toWork",
    "actionLabel": "上岗",
    "fee": {
      "amount": "0.0000",
      "currency": "CNY",
      "free": true
    },
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
    "confirm": {
      "title": "确认上岗？",
      "items": [
        {
          "label": "员工",
          "value": "售前顾问"
        },
        {
          "label": "当前状态",
          "value": "培训中"
        },
        {
          "label": "操作",
          "value": "上岗"
        }
      ],
      "notes": [
        "上岗会应用当前版本，平台会检查线路、余额和坐席费",
        "上岗后员工按工作时段开始真实拨打或接听，并按计费方式产生费用"
      ],
      "expiresAt": "2026-12-06T10:10:00Z"
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要做的调整。<code>toWork</code> 上岗（培训中 → 工作中） / <code>start</code> 开工（暂停中 → 工作中） / <code>rest</code> 休息（工作中或已完成 → 暂停中） / <code>toTrain</code> 下岗培训（暂停中、工作中或已完成 → 培训中） / <code>dismiss</code> 解雇（培训中 → 已解雇）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workStatus</code></span><span class="field-type">string</span></div><div class="field-description">预览时的上岗状态，取值同 查询上岗状态。确认令牌绑定了这个状态，提交时状态变了会被拒绝</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>statusLabel</code></span><span class="field-type">string</span></div><div class="field-description">状态的中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span></div><div class="field-description">请求里的 <code>action</code>，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actionLabel</code></span><span class="field-type">string</span></div><div class="field-description">调整的中文名称，如“上岗”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">这次调整本身的费用。状态调整不收费</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>0.0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.free</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。交给 提交上岗状态变更 提交，只能用一次，10 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，如“确认上岗？”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，依次为：员工、当前状态、操作</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.notes</code></span><span class="field-type">string[]</span></div><div class="field-description">这次调整的后果提示（是否开始真实拨打并计费、是否停止工作、能否恢复等），必须展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工当前的状态不允许做这个调整。错误信息里写明当前状态和被拒绝的调整，重新调用 查询上岗状态 取最新状态</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>action</code> 不是五个取值之一，或请求体带了其他字段</span></div></div></div>
</div>

### 业务说明

- `fee` 说的是“调整状态”这个动作不收费。上岗、开工之后员工真实拨打或接听产生的费用另算，见 `confirm.notes`。
- 确认令牌绑定了员工、调整和预览时的状态。用户要换一种调整时，重新调用本接口。
- 每次预览都签发新的确认令牌。
