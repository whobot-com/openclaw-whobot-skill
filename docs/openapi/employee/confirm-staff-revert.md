---
layout: openapi
title: 提交版本回退
api_method: POST
api_path: /api/v1/agents/{agent}/revert/confirm
api_summary: 提交版本回退
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "operationRef": "op_0123456789abcdef0",
      "kind": "staff_revert",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "employeeRef": "emp_9001",
      "staffId": "200000000000001",
      "name": "售前顾问",
      "baseVersion": 2,
      "targetVersion": 1,
      "version": 3,
      "revertedTo": 1,
      "note": "撤销到第 1 版",
      "fee": {
        "amount": "0.0000",
        "currency": "CNY",
        "free": true
      }
    }
  }
---


# 提交版本回退

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/revert/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交回退，登记为一条 <code>staff_revert</code> 操作。回退成功后生成一个新版本，内容等于目标版本，原来的版本保留。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-revert.html">预览版本回退</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>unknown</code> 时，用 <code>operationRef</code> 查询最终结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-versions.html">查询版本列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退完成后可重新读取版本列表</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "operationRef": "op_0123456789abcdef0",
    "kind": "staff_revert",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "baseVersion": 2,
    "targetVersion": 1,
    "version": 3,
    "revertedTo": 1,
    "note": "撤销到第 1 版",
    "fee": {
      "amount": "0.0000",
      "currency": "CNY",
      "free": true
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，与 预览版本回退 预览时相同。实际回退哪个员工以确认令牌里绑定的为准（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览版本回退 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次提交的结果。<code>succeeded</code> 回退已完成 / <code>unknown</code> 结果不确定，回退可能已经生效，不要重新预览再提交，用 查询操作详情 查询</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，<code>op_</code> 开头，作为 查询操作详情 路径里的操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">操作类型，固定为 <code>staff_revert</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">该员工在生成与调优系统里的引用，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">该员工在管理平台的编号，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>baseVersion</code></span><span class="field-type">int</span></div><div class="field-description">回退前的版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>targetVersion</code></span><span class="field-type">int</span></div><div class="field-description">撤销到的目标版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>version</code></span><span class="field-type">int</span></div><div class="field-description">回退后生成的新版本号，大于 <code>baseVersion</code>。<code>unknown</code> 时为 0</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>revertedTo</code></span><span class="field-type">int</span></div><div class="field-description">实际撤销到的版本号，等于 <code>targetVersion</code>。<code>unknown</code> 时为 0</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>note</code></span><span class="field-type">string</span></div><div class="field-description">新版本的变更说明，如“撤销到第 1 版”。<code>unknown</code> 时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">回退的费用，固定免费</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>0.0000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.free</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是回退的令牌、提交者与预览者不是同一个安装、用户、企业，或员工的当前版本、可回退的目标在预览之后已经变化。没有覆盖任何内容，需要从 查询版本列表 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交时员工已不在培训中，或已没有可以撤销到的版本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>，需要用户重新登录授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的回退结果与确认的内容对不上（费用不是免费、看不到原来的版本等），这次操作记为失败</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，只回退一次。第一次已成功时原样返回结果；第一次已失败时返回同样的错误；第一次结果不确定时，服务端先向上游查询这次操作的结果，查不到才会用同一个操作编号再提交（上游据此去重）。
- 回退不删除任何版本：例子里从第 2 版撤销到第 1 版，得到的是内容等于第 1 版的第 3 版，第 2 版仍在版本列表里。
- 失败后确认令牌即作废，要重试需回到 预览版本回退 重新预览。
