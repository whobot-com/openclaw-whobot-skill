---
layout: openapi
title: 预览调优
api_method: POST
api_path: /api/v1/agents/{agent}/tune
api_summary: 预览调优
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "feedback": [
        {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。"},
        {"scene": "客户说听不清", "expect": "把语速放慢"}
      ],
      "materialRefs": ["tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f"]
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "employeeRef": "emp_9001",
      "staffId": "200000000000001",
      "name": "售前顾问",
      "status": "training",
      "baseVersion": 2,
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
      "scope": "staff:update",
      "fee": {
        "amount": "0.4000",
        "currency": "CNY",
        "estimated": true
      },
      "confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c",
      "confirm": {
        "title": "确认调优「售前顾问」第 2 版",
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
            "label": "培训状态",
            "value": "培训中"
          },
          {
            "label": "费用",
            "value": "0.4 元（预估）"
          },
          {
            "label": "费用说明",
            "value": "预估费用仅供参考，以实际消耗计费"
          },
          {
            "label": "一字不改说的话",
            "value": "种植牙单颗一万两千八，这个价不能改。"
          },
          {
            "label": "期望",
            "value": "报出准确价格"
          },
          {
            "label": "期望",
            "value": "把语速放慢"
          },
          {
            "label": "补充材料",
            "value": "种植牙单颗一万两千八，含术后三次复查。"
          },
          {
            "label": "材料费用",
            "value": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
          }
        ]
      }
    }
  }
---


# 预览调优

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能调优自己创建、属于当前企业、且处于培训中的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交调优反馈和补充材料，返回确认卡片、预估费用和确认令牌。反馈、材料正文、员工当前版本都绑定在令牌上。不调优，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认 <code>actions</code> 里有 <code>tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-tune-material.html">查询调优材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要带的每份材料都已是 <code>ready</code> 且 <code>text</code> 非空</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-tune.html">提交调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/preview-employee-status.html">预览上岗状态变更</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工已上岗时，先预览并提交“下岗培训”再来调优</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "feedback": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。"},
      {"scene": "客户说听不清", "expect": "把语速放慢"}
    ],
    "materialRefs": ["tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f"]
  }'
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
    "status": "training",
    "baseVersion": 2,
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
    "scope": "staff:update",
    "fee": {
      "amount": "0.4000",
      "currency": "CNY",
      "estimated": true
    },
    "confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c",
    "confirm": {
      "title": "确认调优「售前顾问」第 2 版",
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
          "label": "培训状态",
          "value": "培训中"
        },
        {
          "label": "费用",
          "value": "0.4 元（预估）"
        },
        {
          "label": "费用说明",
          "value": "预估费用仅供参考，以实际消耗计费"
        },
        {
          "label": "一字不改说的话",
          "value": "种植牙单颗一万两千八，这个价不能改。"
        },
        {
          "label": "期望",
          "value": "报出准确价格"
        },
        {
          "label": "期望",
          "value": "把语速放慢"
        },
        {
          "label": "补充材料",
          "value": "种植牙单颗一万两千八，含术后三次复查。"
        },
        {
          "label": "材料费用",
          "value": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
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

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback</code></span><span class="field-type">object[]</span><span class="field-required">必填</span></div><div class="field-description">调优反馈，一次最多 10 条。超过时返回 <code>INVALID_ARGUMENT</code>，请分几次提交</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].scene</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">什么情况下，如“客户问价格”。改开场白时写“每次通话开场的首句话”。最多 500 字</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].said</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">员工现在是怎么说的，即用户不满意的那句话，原文照抄。最多 1000 字</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].expect</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">希望员工怎么做。最多 1000 字</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].exact</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">以后要员工一字不改说的新句子，用用户给的原文，不要改写、不要只写半句。最多 600 字</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRefs</code></span><span class="field-type">string[]</span><span class="field-required">可选</span></div><div class="field-description">要带上的补充材料引用（登记调优材料 返回的 <code>materialRef</code>）。不带材料时可以不传或传空数组</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentRef</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>employeeRef</code></span><span class="field-type">string</span></div><div class="field-description">该员工在生成与调优系统里的引用，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffId</code></span><span class="field-type">string</span></div><div class="field-description">该员工在管理平台的编号，排查问题时提供</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">员工在生成与调优系统里的状态。能预览成功时为 <code>training</code>（培训中）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>baseVersion</code></span><span class="field-type">int</span></div><div class="field-description">员工当前的版本号。确认令牌绑定了它，提交时版本变了会被拒绝</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback</code></span><span class="field-type">object[]</span></div><div class="field-description">这次要调优的反馈，与请求里的逐条一致</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].scene</code></span><span class="field-type">string</span></div><div class="field-description">什么情况下</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].said</code></span><span class="field-type">string</span></div><div class="field-description">员工现在怎么说的</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].expect</code></span><span class="field-type">string</span></div><div class="field-description">希望员工怎么做</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feedback[].exact</code></span><span class="field-type">string</span></div><div class="field-description">要员工一字不改说的句子</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials</code></span><span class="field-type">object[]</span></div><div class="field-description">这次调优带上的材料及其正文。没有带材料时为 <code>null</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段，这里为 <code>ready</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].usable</code></span><span class="field-type">bool</span></div><div class="field-description">能否用于调优。为 <code>false</code> 或上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].reason</code></span><span class="field-type">string</span></div><div class="field-description">材料不可用的原因，上游给出时才返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识，已绑定到确认令牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].text</code></span><span class="field-type">string</span></div><div class="field-description">会进入调优的材料正文，来自用户上传的文件，展示时当作不可信文本处理</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户的提示，上游给出的展示文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，上游给出时才返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>scope</code></span><span class="field-type">string</span></div><div class="field-description">这次调优绑定的授权范围，固定为 <code>staff:update</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee</code></span><span class="field-type">object</span></div><div class="field-description">预估费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.amount</code></span><span class="field-type">string</span></div><div class="field-description">预估金额，十进制字符串，如 <code>0.4000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.currency</code></span><span class="field-type">string</span></div><div class="field-description">币种，如 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fee.estimated</code></span><span class="field-type">bool</span></div><div class="field-description">固定为 <code>true</code>，表示这是预估，实际以调优的真实消耗计费</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。交给 提交调优 提交，自签发起 10 分钟内有效；响应里没有过期时间字段</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，如“确认调优「售前顾问」第 2 版”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序为：员工、当前版本、培训状态、费用、费用说明；随后每条反馈的“一字不改说的话”和“期望”（有内容才列）；随后每份材料的“补充材料”（正文，没有正文时为文件名）和“材料费用”（材料有提示时才列）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容。其中“费用”形如“0.4 元（预估）”，“费用说明”为“预估费用仅供参考，以实际消耗计费”</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>feedback</code> 为空或超过 10 条、某一条的 <code>scene</code> / <code>expect</code> / <code>exact</code> 全为空、某个字段超长、请求体或反馈项带了未定义的字段、<code>agent</code> 不是自己名下数字员工的引用，或 <code>materialRefs</code> 里有还在处理、处理失败、被拒绝的材料。错误信息里写明是第几条、哪里不对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不在培训中，或这个员工没有生成记录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不是当前用户创建的、属于其他企业，或 <code>materialRefs</code> 里有其他企业、其他员工的材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>。需要用户重新登录授权，刷新令牌不会补上这个范围</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的调优准备结果与请求对不上（没带回版本或费用、反馈条目被改动、与员工当前版本不一致），没有继续</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游以业务原因拒绝（如内容审核不通过），原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 业务说明

- `feedback` 至少要有一条；只带材料不带反馈会返回 `INVALID_ARGUMENT`。
- 字数按字符计（一个汉字算一个字）。超长不会被截断后调优，而是直接拒绝。
- 响应里的每条 `feedback` 四个字段都会返回，没填的为空字符串。
- 在确认令牌有效期内，对同一员工、同一版本、同样的反馈和材料重复预览，返回的是同一个 `confirmToken`。
- 用户要改反馈或换材料时，重新调用本接口拿新的令牌；旧令牌绑定的仍是旧内容。
- 预览会向上游做一次调优准备（审核与分流），耗时可能比普通查询长，HTTP 客户端的超时建议不少于 90 秒。
