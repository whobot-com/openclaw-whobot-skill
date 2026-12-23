---
layout: openapi
title: 查询版本列表
api_method: GET
api_path: /api/v1/agents/{agent}/versions
api_summary: 查询版本列表
api_request: |
  curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/versions" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "employeeRef": "emp_9001",
      "staffId": "200000000000001",
      "name": "售前顾问",
      "status": "training",
      "baseVersion": 2,
      "versions": [
        {
          "version": 2,
          "note": "调整第 2 版",
          "createdAt": "2026-12-05T08:00:00Z",
          "revertTarget": false
        },
        {
          "version": 1,
          "note": "生成第 1 版",
          "createdAt": "2026-12-04T08:00:00Z",
          "revertTarget": true
        }
      ],
      "actions": [
        {
          "action": "revert",
          "available": true
        }
      ],
      "authorization": {
        "read": "granted",
        "update": "granted",
        "scope": "staff:update"
      },
      "blocked": ""
    }
  }
---


# 查询版本列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/versions</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:update</code>（有其一即可；只有 <code>staff:create</code> 不行）。只能查自己创建、且属于当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">读取自己名下一个数字员工的版本列表、当前版本，以及当前能否撤销到上一个版本。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工详情的 <code>actions</code> 里有 <code>versions</code> 时可以查版本，同时提供 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-revert.html">预览版本回退</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>actions</code> 里有 <code>revert</code> 时可以预览回退</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../tune/confirm-staff-tune.html">提交调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优成功会生成新版本，出现在本接口的列表里</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/versions" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "status": "training",
    "baseVersion": 2,
    "versions": [
      {
        "version": 2,
        "note": "调整第 2 版",
        "createdAt": "2026-12-05T08:00:00Z",
        "revertTarget": false
      },
      {
        "version": 1,
        "note": "生成第 1 版",
        "createdAt": "2026-12-04T08:00:00Z",
        "revertTarget": true
      }
    ],
    "actions": [
      {
        "action": "revert",
        "available": true
      }
    ],
    "authorization": {
      "read": "granted",
      "update": "granted",
      "scope": "staff:update"
    },
    "blocked": ""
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>succeeded</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">该员工在生成与调优系统里的引用，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">该员工在管理平台的编号，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">员工在生成与调优系统里的状态。<code>training</code> 表示培训中，只有这个状态可以调优和回退；其他取值由上游给出</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>baseVersion</code></span><span class="field-type">int</span></div><div class="field-description">当前版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>versions</code></span><span class="field-type">object[]</span></div><div class="field-description">版本列表，顺序由上游给出（通常新版本在前）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>versions[].version</code></span><span class="field-type">int</span></div><div class="field-description">版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>versions[].note</code></span><span class="field-type">string</span></div><div class="field-description">这一版的变更说明，如“调整第 2 版”“撤销到第 1 版”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>versions[].createdAt</code></span><span class="field-type">string</span></div><div class="field-description">这一版的生成时间，上游给出的时间文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>versions[].revertTarget</code></span><span class="field-type">bool</span></div><div class="field-description">是否是当前可以撤销到的那个版本。列表里最多一项为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions</code></span><span class="field-type">object[]</span></div><div class="field-description">当前可以做的操作。可以回退时含一项 <code>revert</code>，否则为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].action</code></span><span class="field-type">string</span></div><div class="field-description">操作标识，目前只有 <code>revert</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].available</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization</code></span><span class="field-type">object</span></div><div class="field-description">当前令牌对版本功能的授权情况</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization.read</code></span><span class="field-type">string</span></div><div class="field-description">能否查看版本。<code>granted</code> 有 / <code>missing</code> 没有</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization.update</code></span><span class="field-type">string</span></div><div class="field-description">能否回退（是否有 <code>staff:update</code>）。<code>granted</code> 有 / <code>missing</code> 没有</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization.scope</code></span><span class="field-type">string</span></div><div class="field-description">回退需要的授权范围，固定为 <code>staff:update</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>blocked</code></span><span class="field-type">string</span></div><div class="field-description">不能回退的原因，可以回退时为空字符串。<code>insufficient_scope</code> 令牌没有 <code>staff:update</code>，需要重新登录授权 / <code>employee_not_training</code> 员工不在培训中 / <code>nothing_to_revert</code> 没有可以撤销到的版本</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游没有这个数字员工的生成记录，查不到版本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是自己名下数字员工的引用（如传了标杆引用）</span></div></div></div>
</div>

### 业务说明

- 这里的 `status` 与 查询上岗状态 的 `workStatus` 是两套取值：前者来自生成与调优系统（`training`），后者来自管理平台（`prepare`）。判断能否回退看本接口的 `actions` / `blocked`，不要拿 `workStatus` 推断。
- 版本内容（话术）不通过本接口返回，只有版本号和变更说明。
