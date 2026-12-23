---
layout: openapi
title: 预览创建
api_method: POST
api_path: /api/v1/agents/creation/prepare
api_summary: 预览创建
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/prepare" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "workspaceRef": "ws_ef72a1296403418c",
      "expectedRevision": 3,
      "name": "售前顾问",
      "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
      "businessInfo": {
        "company": "星河口腔",
        "product": "种植牙",
        "must_say": "只能报本公司价格",
        "must_not": "不能承诺包治"
      },
      "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
      "expiresAt": "2026-12-06T10:10:00Z",
      "preparationRef": "spr_7b1e9c3a5d2f4e6a",
      "workspaceRef": "ws_ef72a1296403418c",
      "revision": 4,
      "name": "售前顾问",
      "resolvedMode": "benchmark",
      "adoptedCount": 1,
      "duplicateCount": 0,
      "businessInfo": {
        "company": "星河口腔",
        "product": "种植牙",
        "must_say": "只能报本公司价格",
        "must_not": "不能承诺包治"
      },
      "materials": [
        {
          "uploadRef": "up_3c9d1e5f7a2b4c6d",
          "version": "9f2c4e6a8b0d1f3e",
          "kind": "document"
        }
      ],
      "enterpriseName": "星河口腔医疗有限公司",
      "benchmark": {
        "id": "100000000000001",
        "name": "口腔顾问",
        "source": "platform",
        "generate": ""
      },
      "missingBusinessInfo": [
        "外呼对象",
        "这通电话的目标"
      ],
      "estimatedCost": {
        "amount": "0.6000",
        "currency": "CNY",
        "basis": "yanling_estimate",
        "isEstimate": true
      },
      "confirm": {
        "title": "确认创建数字员工",
        "expiresAt": "2026-12-06T10:10:00Z",
        "items": [
          {
            "label": "企业",
            "value": "星河口腔医疗有限公司"
          },
          {
            "label": "名称",
            "value": "售前顾问"
          },
          {
            "label": "生成方式",
            "value": "参考标杆，并使用企业资料"
          },
          {
            "label": "采用资料",
            "value": "1 份"
          },
          {
            "label": "标杆",
            "value": "口腔顾问"
          },
          {
            "label": "参考来源",
            "value": "标杆配置"
          },
          {
            "label": "目标企业",
            "value": "星河口腔"
          },
          {
            "label": "必须说明",
            "value": "只能报本公司价格"
          },
          {
            "label": "不能承诺",
            "value": "不能承诺包治"
          },
          {
            "label": "待补",
            "value": "外呼对象、这通电话的目标"
          },
          {
            "label": "费用",
            "value": "0.6 元（预估）"
          },
          {
            "label": "费用说明",
            "value": "预估费用仅供参考，以实际消耗计费"
          }
        ]
      }
    }
  }
---


# 预览创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/prepare</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能预览自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交这次创建的完整内容，由生成平台校验并定稿，返回给用户看的确认卡片、预估费用和一次性的确认令牌。不开始生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-capabilities.html">查询创建能力</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认创建功能已开放，以及当前开放哪些创建方式</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-workspace.html">查询草稿详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取草稿的 <code>workspaceRef</code> 和当前 <code>revision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-material.html">查询材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认选用的材料都已处理完成。有材料还在处理时本接口返回 <code>REQUEST_IN_PROGRESS</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="save-staff-draft.html">保存草稿内容</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">信息没收集齐时先保存草稿，齐了再预览</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/prepare" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "workspaceRef": "ws_ef72a1296403418c",
    "expectedRevision": 3,
    "name": "售前顾问",
    "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
    "businessInfo": {
      "company": "星河口腔",
      "product": "种植牙",
      "must_say": "只能报本公司价格",
      "must_not": "不能承诺包治"
    },
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
    "expiresAt": "2026-12-06T10:10:00Z",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "workspaceRef": "ws_ef72a1296403418c",
    "revision": 4,
    "name": "售前顾问",
    "resolvedMode": "benchmark",
    "adoptedCount": 1,
    "duplicateCount": 0,
    "businessInfo": {
      "company": "星河口腔",
      "product": "种植牙",
      "must_say": "只能报本公司价格",
      "must_not": "不能承诺包治"
    },
    "materials": [
      {
        "uploadRef": "up_3c9d1e5f7a2b4c6d",
        "version": "9f2c4e6a8b0d1f3e",
        "kind": "document"
      }
    ],
    "enterpriseName": "星河口腔医疗有限公司",
    "benchmark": {
      "id": "100000000000001",
      "name": "口腔顾问",
      "source": "platform",
      "generate": ""
    },
    "missingBusinessInfo": [
      "外呼对象",
      "这通电话的目标"
    ],
    "estimatedCost": {
      "amount": "0.6000",
      "currency": "CNY",
      "basis": "yanling_estimate",
      "isEstimate": true
    },
    "confirm": {
      "title": "确认创建数字员工",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {
          "label": "企业",
          "value": "星河口腔医疗有限公司"
        },
        {
          "label": "名称",
          "value": "售前顾问"
        },
        {
          "label": "生成方式",
          "value": "参考标杆，并使用企业资料"
        },
        {
          "label": "采用资料",
          "value": "1 份"
        },
        {
          "label": "标杆",
          "value": "口腔顾问"
        },
        {
          "label": "参考来源",
          "value": "标杆配置"
        },
        {
          "label": "目标企业",
          "value": "星河口腔"
        },
        {
          "label": "必须说明",
          "value": "只能报本公司价格"
        },
        {
          "label": "不能承诺",
          "value": "不能承诺包治"
        },
        {
          "label": "待补",
          "value": "外呼对象、这通电话的目标"
        },
        {
          "label": "费用",
          "value": "0.6 元（预估）"
        },
        {
          "label": "费用说明",
          "value": "预估费用仅供参考，以实际消耗计费"
        }
      ]
    }
  }
}
```

### 请求参数

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expectedRevision</code></span><span class="field-type">int</span><span class="field-required">必填</span></div><div class="field-description">草稿当前的版本号。与服务端不一致时返回 <code>CONFIRMATION_MISMATCH</code>（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工名称，必填，不能只有空白（长度 1～20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRefs</code></span><span class="field-type">string[]</span><span class="field-required">必填</span></div><div class="field-description">这次创建选用的材料引用列表（登记材料 的 <code>materialRef</code>，或录音方式 登记录音 的 <code>uploadRef</code>）。只用标杆、参考员工或业务描述创建时传空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">object</span><span class="field-required">必填</span></div><div class="field-description">用户明确给出的企业信息，没有的项不传。只接受下列键</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.company</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">企业名称。数字员工在电话里自称的企业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.brand</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">品牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.industry</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.scene</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.product</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.audience</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.goal</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">这通电话的目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.selling_points</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_say</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">通话中必须说明的内容，会显示在确认卡片上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_not</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">通话中不能承诺的内容，会显示在确认卡片上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span><span class="field-required">可选</span></div><div class="field-description">可选的每通电话业务属性列表，与 businessInfo 企业事实分开。每项包含 field、label 和可选 default；传空数组表示明确没有业务属性</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmarkRef</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">参考的标杆数字员工引用（查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code>）。不能与 <code>referenceAgentRef</code> 同时给</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">参考的本企业数字员工引用（自己名下员工的 <code>agent</code>）。生成时读取它当前版本的话术并按 <code>businessInfo</code> 改写，新建一个员工，原员工不受影响。不能与 <code>benchmarkRef</code> 同时给，也不能同时用录音或 <code>businessText</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessText</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">用户用自己的话描述的业务。只在没有材料、没有标杆、也没有参考员工时使用，生成平台会先据此模拟几通对话再生成；其它情况下传了会被拒绝（最长 4000）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。交给 提交创建 提交，只能用一次</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式（UTC）。最长为签发后 10 分钟，定稿内容本身更早过期时以更早的为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>preparationRef</code></span><span class="field-type">string</span></div><div class="field-description">生成平台对这次定稿内容的引用。调用方一般不需要使用；找回创建进度 可以凭它找回进度</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>revision</code></span><span class="field-type">int</span></div><div class="field-description">定稿时草稿的版本号</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>resolvedMode</code></span><span class="field-type">string</span></div><div class="field-description">生成平台判定的生成方式。已知取值：<code>recording</code> 录音生成 / <code>documents</code> 企业资料生成（没有材料时为按业务描述生成） / <code>benchmark</code> 参考标杆 / <code>agent_reference</code> 参考本企业员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>adoptedCount</code></span><span class="field-type">int</span></div><div class="field-description">实际采用的材料份数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>duplicateCount</code></span><span class="field-type">int</span></div><div class="field-description">因重复而去掉的材料份数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">map[string]string</span></div><div class="field-description">定稿采用的企业信息，键同请求的 <code>businessInfo</code>。没有时为 <code>null</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">定稿采用的每通电话业务属性，与 businessInfo 企业事实分开。没有时为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">变量的英文 snake_case 字段名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的中文名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">生成和试打时使用的示例默认值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials</code></span><span class="field-type">object[]</span></div><div class="field-description">定稿采用的材料。没有材料时为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用，对应请求 <code>materialRefs</code> 里的一项</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].version</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本指纹。材料内容变了它就变，确认令牌随之失效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类型。<code>audio</code> 录音 / <code>document</code> 企业资料。上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materials[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头。仅录音材料返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">当前登录企业的名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“确认创建数字员工”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">同外层 <code>expiresAt</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示。固定有“企业”“名称”“生成方式”；按情况出现“标杆”“参考来源”“参考员工”“目标企业”“有效录音”“采用资料”“重复材料”“说明”“必须说明”“不能承诺”“待补”“费用”“费用说明”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmark</code></span><span class="field-type">object</span></div><div class="field-description">参考的标杆。仅使用了标杆时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmark.id</code></span><span class="field-type">string</span></div><div class="field-description">标杆数字员工的平台 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmark.name</code></span><span class="field-type">string</span></div><div class="field-description">标杆名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmark.source</code></span><span class="field-type">string</span></div><div class="field-description">参考内容的来源，由生成平台给出。已知取值：<code>platform</code> 标杆自身的配置 / <code>public</code> 公开示范</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmark.generate</code></span><span class="field-type">string</span></div><div class="field-description">参考内容的生成依据，由生成平台给出，可能为空字符串。已知取值：<code>docs</code> 按公开资料生成</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reference</code></span><span class="field-type">object</span></div><div class="field-description">参考的本企业员工。仅使用了参考员工时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reference.agent</code></span><span class="field-type">string</span></div><div class="field-description">参考员工的引用，<code>agt_</code> 开头</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reference.name</code></span><span class="field-type">string</span></div><div class="field-description">参考员工的名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>missingBusinessInfo</code></span><span class="field-type">string[]</span></div><div class="field-description">生成平台认为还缺的企业信息（中文名称，如“外呼对象”）。缺了也可以提交，生成后还能再补；一项不缺时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost</code></span><span class="field-type">object</span></div><div class="field-description">生成费用的预估。上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.amount</code></span><span class="field-type">string</span></div><div class="field-description">金额，十进制字符串，如 <code>0.6000</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.currency</code></span><span class="field-type">string</span></div><div class="field-description">币种，如 <code>CNY</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.basis</code></span><span class="field-type">string</span></div><div class="field-description">金额的依据，由生成平台给出，如 <code>yanling_estimate</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>estimatedCost.isEstimate</code></span><span class="field-type">bool</span></div><div class="field-description">是否为预估值。为 <code>true</code> 时实际扣费以实际消耗为准</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>expectedRevision</code> 与草稿当前版本不一致；草稿已固定标杆或参考员工而请求要改绑；或标杆的参考内容已变化。重新读取草稿（查询草稿详情）后再预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">选用的材料里有的还在处理（先用 查询材料 查这份材料，等处理完再预览，服务端不会自动改用其余材料），或这份草稿已有一次创建在进行（用 查询操作列表 / 查询操作详情 查看进度）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">请求的创建方式当前未开放；标杆已下架或需要人工处理；参考员工还没有可参考的话术；或草稿已删除</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>benchmarkRef</code> 指向的标杆不存在，或 <code>referenceAgentRef</code> 指向的员工不存在、不属于当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括：有材料不能用（需排除或替换后再预览）、材料数量超过上限、有效录音不足、缺企业名称或品牌、<code>benchmarkRef</code> 与 <code>referenceAgentRef</code> 同时给出。具体原因在错误的 <code>userMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 业务说明

- 本接口不读草稿里保存的内容，请求体就是这次创建的完整内容。`workspaceRef`、`expectedRevision`、`name`、`materialRefs`、`businessInfo` 五项必须都带。
- 重复预览：内容完全相同、且上一次的令牌还没用过也没过期时，返回同一个 `confirmToken`，不会签发新的。
- 确认令牌绑定定稿内容（名称、材料及其版本、企业信息、标杆或参考员工、预估费用）和提交者。用户改了任何一项，都要重新预览。
- 预览通过后草稿的版本号可能已经变化，以响应里的 `revision` 为准。
- 预览可能比较慢（生成平台要做校验和估价），HTTP 客户端的超时建议不少于 90 秒。
- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 请求体里出现上面没有列出的字段会返回 `INVALID_ARGUMENT`。
- 余额是否足够在提交（提交创建）时才检查，预览通过不代表提交一定成功。
