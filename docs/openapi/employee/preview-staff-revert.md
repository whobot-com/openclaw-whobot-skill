---
layout: openapi
title: 预览版本回退
api_method: POST
api_path: /api/v1/agents/{agent}/revert
api_summary: 预览版本回退
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "employeeRef": "emp_9001",
      "staffId": "200000000000001",
      "name": "售前顾问",
      "baseVersion": 2,
      "targetVersion": 1,
      "targetNote": "生成第 1 版",
      "fee": {
        "amount": "0.0000",
        "currency": "CNY",
        "free": true
      },
      "confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e",
      "confirm": {
        "title": "确认把「售前顾问」撤销到第 1 版",
        "items": [
          {
            "label": "员工",
            "value": "售前顾问"
          },
          {
            "label": "当前版本",
            "value": "2"
          },
          {
            "label": "目标版本",
            "value": "1"
          },
          {
            "label": "变更",
            "value": "生成第 1 版"
          },
          {
            "label": "费用",
            "value": "免费"
          }
        ]
      }
    }
  }
---


# 预览版本回退

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/revert</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>（<code>staff:read</code>、<code>staff:create</code> 都不够）。只能操作自己创建、且属于当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览把数字员工撤销到上一个可回退的版本，返回确认卡片和确认令牌。目标版本由服务端按版本列表确定，回退免费，不改变员工。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-versions.html">查询版本列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认 <code>actions</code> 里有 <code>revert</code>，并让用户看到会撤销到哪个版本（<code>revertTarget</code> 为 <code>true</code> 的那一项）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-revert.html">提交版本回退</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert" \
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
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "baseVersion": 2,
    "targetVersion": 1,
    "targetNote": "生成第 1 版",
    "fee": {
      "amount": "0.0000",
      "currency": "CNY",
      "free": true
    },
    "confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e",
    "confirm": {
      "title": "确认把「售前顾问」撤销到第 1 版",
      "items": [
        {
          "label": "员工",
          "value": "售前顾问"
        },
        {
          "label": "当前版本",
          "value": "2"
        },
        {
          "label": "目标版本",
          "value": "1"
        },
        {
          "label": "变更",
          "value": "生成第 1 版"
        },
        {
          "label": "费用",
          "value": "免费"
        }
      ]
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">该员工在生成与调优系统里的引用，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">该员工在管理平台的编号，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>baseVersion</code></span><span class="field-type">int</span></div><div class="field-description">当前版本号。确认令牌绑定了它，提交时版本变了会被拒绝</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>targetVersion</code></span><span class="field-type">int</span></div><div class="field-description">要撤销到的版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>targetNote</code></span><span class="field-type">string</span></div><div class="field-description">目标版本的变更说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">回退的费用，固定免费</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>0.0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.free</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。交给 提交版本回退 提交，10 分钟内有效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，如“确认把「售前顾问」撤销到第 1 版”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，依次为：员工、当前版本、目标版本、变更、费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不在培训中、没有可以撤销到的版本，或这个员工没有生成记录。错误信息里写明是哪一种</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>。需要用户重新登录授权，刷新令牌不会补上这个范围</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是自己名下数字员工的引用，或请求体带了任何字段（不能指定目标版本或内容）</span></div></div></div>
</div>

### 业务说明

- 请求体是空对象 `{}`，也可以不带请求体。
- 在确认令牌有效期内，对同一员工、同一当前版本和目标版本重复预览，返回的是同一个 `confirmToken`。
- 响应里没有过期时间字段；令牌自签发起 10 分钟内有效。
- 回退虽然免费，仍然必须经用户确认后才能提交。
