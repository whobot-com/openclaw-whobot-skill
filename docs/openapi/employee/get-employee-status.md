---
layout: openapi
title: 查询上岗状态
api_method: GET
api_path: /api/v1/agents/{agent}/status
api_summary: 查询上岗状态
api_request: |
  curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "name": "售前顾问",
      "workStatus": "prepare",
      "statusLabel": "培训中",
      "actions": [
        {
          "action": "toWork",
          "label": "上岗",
          "enabled": true
        },
        {
          "action": "dismiss",
          "label": "解雇",
          "enabled": true
        }
      ]
    }
  }
---


# 查询上岗状态

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能查当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">读取自己名下一个数字员工的当前上岗状态，以及此刻可以做的状态调整。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">在自己名下的数字员工里找到要查看的员工，取它的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-employee-status.html">预览上岗状态变更</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从 <code>actions</code> 里选一个 <code>action</code> 去预览</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "workStatus": "prepare",
    "statusLabel": "培训中",
    "actions": [
      {
        "action": "toWork",
        "label": "上岗",
        "enabled": true
      },
      {
        "action": "dismiss",
        "label": "解雇",
        "enabled": true
      }
    ]
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，必须是自己名下的数字员工（不能是标杆）（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>succeeded</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用，同请求路径里的 <code>agent</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workStatus</code></span><span class="field-type">string</span></div><div class="field-description">当前上岗状态。<code>prepare</code> 培训中 / <code>active</code> 工作中 / <code>paused</code> 暂停中 / <code>completed</code> 已完成 / <code>offline</code> 已解雇</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>statusLabel</code></span><span class="field-type">string</span></div><div class="field-description">状态的中文名称，可直接展示。遇到上表以外的状态值时，原样返回该状态值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions</code></span><span class="field-type">object[]</span></div><div class="field-description">此刻可以做的调整，按展示顺序排列。没有可做的调整时为空数组（如已解雇）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].action</code></span><span class="field-type">string</span></div><div class="field-description">调整的标识，作为 预览上岗状态变更 请求体的 <code>action</code>。<code>toWork</code> 上岗 / <code>start</code> 开工 / <code>rest</code> 休息 / <code>toTrain</code> 下岗培训 / <code>dismiss</code> 解雇</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].label</code></span><span class="field-type">string</span></div><div class="field-description">调整的中文名称，可直接展示</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].enabled</code></span><span class="field-type">bool</span></div><div class="field-description">是否可用。当前返回的项都为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].reason</code></span><span class="field-type">string</span></div><div class="field-description">不可用的原因。当前不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆而不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
</div>

### 业务说明

- 状态每次都实时读取，不缓存。
- `actions` 只列当前状态下允许的调整，规则见本模块开头的表。
