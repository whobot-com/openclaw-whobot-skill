---
layout: openapi
title: 提交调优
api_method: POST
api_path: /api/v1/agents/{agent}/tune/confirm
api_summary: 提交调优
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/confirm" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "in_progress",
      "operationRef": "op_0123456789abcdef0",
      "kind": "staff_tune",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "employeeRef": "emp_9001",
      "staffId": "200000000000001",
      "name": "售前顾问",
      "status": "training",
      "baseVersion": 2,
      "version": 2,
      "partial": false,
      "note": "",
      "scope": "staff:update",
      "feedback": [
        {
          "scene": "客户问价格",
          "said": "大概一万多",
          "expect": "报出准确价格",
          "exact": "种植牙单颗一万两千八，这个价不能改。"
        },
        {
          "scene": "客户说听不清",
          "said": "",
          "expect": "把语速放慢",
          "exact": ""
        }
      ],
      "items": [
        {
          "scene": "客户问价格",
          "said": "大概一万多",
          "expect": "报出准确价格",
          "exact": "种植牙单颗一万两千八，这个价不能改。",
          "status": "incomplete",
          "retest": "incomplete"
        },
        {
          "scene": "客户说听不清",
          "said": "",
          "expect": "把语速放慢",
          "exact": "",
          "status": "incomplete",
          "retest": "incomplete"
        }
      ],
      "materials": [
        {
          "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
          "kind": "document",
          "filename": "价格表.pdf",
          "stage": "ready",
          "contentVersion": "9b74c9897bac770ffc029102a200c5de",
          "text": "种植牙单颗一万两千八，含术后三次复查。",
          "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
        }
      ],
      "fee": {
        "amount": "0.4000",
        "currency": "CNY",
        "estimated": true
      },
      "taskId": "task_2d4a6f8e0c1b3d5a",
      "taskStatus": "running"
    }
  }
---


# 提交调优

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交调优，登记为一条 <code>staff_tune</code> 操作。调优内容取自确认令牌，请求体只有令牌。调优通常是异步的，结果用 查询操作详情 轮询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-tune.html">预览调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code>；<code>unknown</code> 时也只用它查询。完成后的结果里同样有 <code>items</code>、<code>version</code>、<code>partial</code>、<code>note</code>、<code>fee</code>，有条目转交专家时还会带上客服联系方式</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/get-staff-versions.html">查询版本列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优生成新版本后，可在版本列表里看到</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/preview-staff-revert.html">预览版本回退</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">对调优结果不满意时，可以撤销到上一个版本</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_0123456789abcdef0",
    "kind": "staff_tune",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "status": "training",
    "baseVersion": 2,
    "version": 2,
    "partial": false,
    "note": "",
    "scope": "staff:update",
    "feedback": [
      {
        "scene": "客户问价格",
        "said": "大概一万多",
        "expect": "报出准确价格",
        "exact": "种植牙单颗一万两千八，这个价不能改。"
      },
      {
        "scene": "客户说听不清",
        "said": "",
        "expect": "把语速放慢",
        "exact": ""
      }
    ],
    "items": [
      {
        "scene": "客户问价格",
        "said": "大概一万多",
        "expect": "报出准确价格",
        "exact": "种植牙单颗一万两千八，这个价不能改。",
        "status": "incomplete",
        "retest": "incomplete"
      },
      {
        "scene": "客户说听不清",
        "said": "",
        "expect": "把语速放慢",
        "exact": "",
        "status": "incomplete",
        "retest": "incomplete"
      }
    ],
    "materials": [
      {
        "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
        "kind": "document",
        "filename": "价格表.pdf",
        "stage": "ready",
        "contentVersion": "9b74c9897bac770ffc029102a200c5de",
        "text": "种植牙单颗一万两千八，含术后三次复查。",
        "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
      }
    ],
    "fee": {
      "amount": "0.4000",
      "currency": "CNY",
      "estimated": true
    },
    "taskId": "task_2d4a6f8e0c1b3d5a",
    "taskStatus": "running"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，与 预览调优 预览时相同。实际调优哪个员工以确认令牌里绑定的为准（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">预览调优 返回的确认令牌（最短 8）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">这次调优的状态。<code>in_progress</code> 已提交，调优任务进行中，用 查询操作详情 轮询 / <code>succeeded</code> 调优任务已结束（含部分完成和没有改动的情况，见 <code>partial</code>、<code>items</code>、<code>version</code>） / <code>failed</code> 调优任务失败 / <code>canceled</code> 调优任务被取消 / <code>unknown</code> 结果不确定，调优可能已经开始，不要重新提交，用 查询操作详情 查询</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，<code>op_</code> 开头，作为 查询操作详情 路径里的操作引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">操作类型，固定为 <code>staff_tune</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">该员工在生成与调优系统里的引用，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">该员工在管理平台的编号，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">提交时员工在生成与调优系统里的状态，为 <code>training</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>baseVersion</code></span><span class="field-type">int</span></div><div class="field-description">调优前的版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>version</code></span><span class="field-type">int</span></div><div class="field-description">调优后的版本号。大于 <code>baseVersion</code> 表示生成了新版本；等于 <code>baseVersion</code> 表示这次没有改动员工（任务还在进行、没有条目被应用，或系统判断员工已经符合要求）。<code>unknown</code> 时为 0</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>partial</code></span><span class="field-type">bool</span></div><div class="field-description">是否只完成了一部分。<code>true</code> 表示至少有一条反馈没有“已应用且复测通过”，要结合 <code>items</code> 逐条告诉用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>note</code></span><span class="field-type">string</span></div><div class="field-description">对整体结果的一句话说明，可直接展示给用户。没有改动员工时，这里会写明“这次没有改动员工，版本还是第 N 版”以及怎么重新提</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>scope</code></span><span class="field-type">string</span></div><div class="field-description">这次调优绑定的授权范围，固定为 <code>staff:update</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback</code></span><span class="field-type">object[]</span></div><div class="field-description">这次调优的反馈，与确认时一致</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].scene</code></span><span class="field-type">string</span></div><div class="field-description">什么情况下</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].said</code></span><span class="field-type">string</span></div><div class="field-description">员工现在怎么说的</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].expect</code></span><span class="field-type">string</span></div><div class="field-description">希望员工怎么做</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].exact</code></span><span class="field-type">string</span></div><div class="field-description">要员工一字不改说的句子</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">逐条结果，与 <code>feedback</code> 一一对应。<code>unknown</code> 或上游还没给出时为 <code>null</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].scene</code></span><span class="field-type">string</span></div><div class="field-description">这一条的场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].said</code></span><span class="field-type">string</span></div><div class="field-description">这一条里员工原来的说法</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].expect</code></span><span class="field-type">string</span></div><div class="field-description">这一条的期望</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].exact</code></span><span class="field-type">string</span></div><div class="field-description">这一条要求一字不改说的句子，保证与用户给的原文完全一致</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].status</code></span><span class="field-type">string</span></div><div class="field-description">这一条的处理结果。已知取值：<code>applied</code> 已应用到员工 / <code>human</code> 自动调优处理不了，已转交专家人工处理 / <code>incomplete</code> 还没有完成（任务进行中，或这一条没能处理）。其他取值由上游给出，按未完成对待</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].retest</code></span><span class="field-type">string</span></div><div class="field-description">这一条的复测结果。<code>passed</code> 调整后复测通过 / <code>incomplete</code> 没有完成复测。<code>applied</code> 的条目只有在 <code>partial</code> 为 <code>true</code> 时才可能是 <code>incomplete</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].reason</code></span><span class="field-type">string</span></div><div class="field-description">这一条结果的说明，上游给出的展示文本（如为什么转人工、为什么没完成）。没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].materialText</code></span><span class="field-type">string</span></div><div class="field-description">这一条调优和复测时用到的材料正文。没有用到材料时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials</code></span><span class="field-type">object[]</span></div><div class="field-description">这次调优用到的材料。没有带材料时为 <code>null</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段，这里为 <code>ready</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].usable</code></span><span class="field-type">bool</span></div><div class="field-description">能否用于调优。为 <code>false</code> 或上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].reason</code></span><span class="field-type">string</span></div><div class="field-description">材料不可用的原因，上游给出时才返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].text</code></span><span class="field-type">string</span></div><div class="field-description">材料正文，来自用户上传的文件，展示时当作不可信文本处理</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户的提示，上游给出的展示文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，上游给出时才返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">这次调优的费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">金额，十进制字符串。<code>fee.estimated</code> 为 <code>true</code> 时是预估，为 <code>false</code> 时是上游给出的实际金额</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">币种，与确认时一致</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.estimated</code></span><span class="field-type">bool</span></div><div class="field-description">金额是否仍是预估，由上游给出。<code>unknown</code> 时沿用预览时的预估，为 <code>true</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>taskId</code></span><span class="field-type">string</span></div><div class="field-description">上游调优任务的编号，排查问题时提供。仅调优以异步任务执行时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>taskStatus</code></span><span class="field-type">string</span></div><div class="field-description">上游调优任务的状态，仅调优以异步任务执行时返回。<code>confirmed</code> 已受理 / <code>running</code> 执行中（这两种对应 <code>state</code> 的 <code>in_progress</code>） / <code>succeeded</code> 全部完成 / <code>partial</code> 部分完成（这两种对应 <code>succeeded</code>） / <code>failed</code> 失败 / <code>cancelled</code> 已取消</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>changed</code></span><span class="field-type">bool</span></div><div class="field-description">这次调优是否改动了员工。<code>false</code> 表示条目虽然显示 <code>applied</code>，但系统判断员工现在已经是这样，没有生成新版本，<code>version</code> 等于 <code>baseVersion</code>，<code>note</code> 会写明“这次没有改动员工，版本还是第 N 版”以及怎么重新提。只有上游明确给出时才返回；任务进行中、<code>unknown</code>，以及重复提交已结束的令牌时不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是调优的令牌、提交者与预览者不是同一个安装、用户、企业，或预览之后员工版本已经变化、某份材料的内容或状态已经变化。这次调优没有覆盖任何内容，需要回到 预览调优 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交时员工已不在培训中</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不是当前用户创建的或属于其他企业，或上游返回的结果与这个员工对不上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>，需要用户重新登录授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的调优结果通不过核对（费用与确认时不一致、指定的原句没有原样保留、已应用的条目没有真实复测结果、材料正文没有进入调优等），这次操作记为失败。重复提交一个已经失败的令牌也返回它，错误信息是失败原因</span></div></div></div>
</div>

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，只调优一次。任务已结束时原样返回登记的结果；还在进行或结果不确定时，服务端向上游查询这一次任务的最新状态后返回，不会另起一次调优。
- 上面的示例是刚提交、任务还在跑时的样子：`items`、`version`、`partial`、`fee` 都还不是最终值，不要据此向用户汇报结果。用 查询操作详情 轮询到 `succeeded` 后再看。调优耗时较长，HTTP 客户端的超时建议不少于 60 秒。
- 调优结束后的结果片段（一条已应用并复测通过，一条转交专家）：

  ```json
  {
    "state": "succeeded",
    "baseVersion": 2,
    "version": 3,
    "partial": true,
    "note": "还有未完成或需要人工处理的条目",
    "items": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。", "status": "applied", "retest": "passed", "materialText": "种植牙单颗一万两千八，含术后三次复查。"},
      {"scene": "客户说听不清", "said": "", "expect": "把语速放慢", "exact": "", "status": "human", "retest": "incomplete", "reason": "需要专家处理，没有改写成已完成"}
    ],
    "fee": {"amount": "0.3600", "currency": "CNY", "estimated": false},
    "taskStatus": "partial"
  }
  ```
- 没有改动员工的情况（`changed` 为 `false`，或 `version` 等于 `baseVersion`）：常见于把员工现在的说法填进了 `exact`。宿主要把 `note` 如实告诉用户，不要说成“已按要求改好”；用户要换新说法时，让他给出要员工一字不改说的新句子，再从 预览调优 重新预览。响应里没有 `changed` 时，按 `version` 是否大于 `baseVersion` 判断。
- `status` 为 `human` 的条目已转交专家，不是失败也不是完成。查询操作详情 在这种情况下会附带客服联系方式，引导用户联系跟进。
- 费用：提交后按调优的真实消耗计费，结束后的 `fee.amount` 可能与预览时的预估不同。
- 操作失败后确认令牌即作废，要重试需回到 预览调优 重新预览。
