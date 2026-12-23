---
layout: openapi
title: 预览雇佣
api_method: POST
api_path: /api/v1/agents/creation/operations/{operationRef}/hire-preview
api_summary: 预览雇佣
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/operations/op_0123456789abcdef0/hire-preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "pricingMode": "effect",
      "brandName": "星河口腔",
      "agentPosition": "种植牙售前顾问"
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "operationRef": "op_0123456789abcdef0",
      "confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f",
      "title": "确认创建数字员工",
      "items": [
        {
          "label": "数字员工名",
          "value": "种植牙售前顾问"
        },
        {
          "label": "品牌名",
          "value": "星河口腔"
        },
        {
          "label": "计费方式",
          "value": "按效果付费 ¥6/意向"
        },
        {
          "label": "标杆",
          "value": "口腔顾问"
        }
      ],
      "notes": [
        "创建后员工进入培训中",
        "培训中不收意向费、坐席费；在管理平台正式上岗后，按所选计费方式（按效果付费 ¥6/意向）收费",
        "按服务付费时，仅外呼收取 0.10 元/分钟的服务费，呼入不收此项。正式上岗后，三种计费方式都另收通话的算力费（0.07 元/接通分钟）和电话费（0.12–0.15 元/分钟，使用自备线路的不收电话费）",
        "员工配置有效期至 12-07 18:00，过期需要重新生成并重新收费"
      ],
      "expiresAt": "2026-12-06T10:40:00Z"
    }
  }
---


# 预览雇佣

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/operations/{operationRef}/hire-preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。操作必须是自己（同一个安装、用户、企业）提交的创建操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">生成完成后，校验用户选的计费方式、品牌名和数字员工名，返回给用户看的确认卡片、收费说明和一次性的确认令牌。不建员工，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-creation.html">提交创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认操作已到 <code>state</code> 为 <code>needs_input</code>、<code>phase</code> 为 <code>awaiting_hire</code>，（自动雇佣被拒后）。请求体各字段都可省略：不传计费方式由平台决定，不传品牌不填，员工名默认取生成时给的岗位名</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-staff-hire.html">提交雇佣</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交到同一个操作</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/operations/op_0123456789abcdef0/hire-preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "pricingMode": "effect",
    "brandName": "星河口腔",
    "agentPosition": "种植牙售前顾问"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "operationRef": "op_0123456789abcdef0",
    "confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f",
    "title": "确认创建数字员工",
    "items": [
      {
        "label": "数字员工名",
        "value": "种植牙售前顾问"
      },
      {
        "label": "品牌名",
        "value": "星河口腔"
      },
      {
        "label": "计费方式",
        "value": "按效果付费 ¥6/意向"
      },
      {
        "label": "标杆",
        "value": "口腔顾问"
      }
    ],
    "notes": [
      "创建后员工进入培训中",
      "培训中不收意向费、坐席费；在管理平台正式上岗后，按所选计费方式（按效果付费 ¥6/意向）收费",
      "按服务付费时，仅外呼收取 0.10 元/分钟的服务费，呼入不收此项。正式上岗后，三种计费方式都另收通话的算力费（0.07 元/接通分钟）和电话费（0.12–0.15 元/分钟，使用自备线路的不收电话费）",
      "员工配置有效期至 12-07 18:00，过期需要重新生成并重新收费"
    ],
    "expiresAt": "2026-12-06T10:40:00Z"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">创建操作的引用，即 提交创建 返回的 <code>operationRef</code>（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pricingMode</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">选填，不传由平台按标杆决定。传了必须是该操作 <code>result_projection.hire.pricingOptions</code> 里列出的一种。<code>effect</code> 按效果付费（按意向，部分员工另按加微计费） / <code>seat</code> 按坐席付费（按坐席每月计费）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>brandName</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">品牌名，选填，不传不填（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentPosition</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">数字员工名。不传或为空时用 <code>result_projection.hire.defaultPosition</code>（最长 40）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>needs_confirm</code>，表示等待用户确认</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">创建操作的引用，同请求路径</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。只能交给同一个操作的 提交雇佣，只能用一次</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式（UTC）。最长为签发后 10 分钟，员工配置更早过期时以更早的为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，固定为“确认创建数字员工”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示：数字员工名、品牌名、计费方式（品牌名、计费方式只在请求里传了才有）；有参考标杆时再加“标杆”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容。“计费方式”为方式名加单价，如“按效果付费 ¥6/意向”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notes</code></span><span class="field-type">string[]</span></div><div class="field-description">卡片下方的收费说明，逐条展示给用户，不要省略：员工建出后进入培训中；培训中不收意向费、坐席费，正式上岗后开始收费；另收的通话算力费和电话费；员工配置的有效期</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该操作不是创建数字员工的操作，或还没到等待雇佣这一步（仍在生成、已经建好、已失败等）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PRICING_MODE_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持所选计费方式，请换一种。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>pricingMode</code> 不在该操作可选的计费方式里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>STAFF_CONFIG_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">员工配置已超过 24 小时失效，需要重新创建，会重新收费。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成出来的员工配置已过期，不能再雇佣。需要重新生成（重新收费）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作不存在，或不是当前安装、用户、企业提交的</span></div></div></div>
</div>

### 业务说明

- 这一步对用户展示为“创建数字员工”，卡片标题也是“确认创建数字员工”；“雇佣”是接口上的叫法。
- 本接口的卡片是平铺的：`title`、`items`、`notes` 直接在 `data` 下，没有包在 `confirm` 里，这一点与 预览创建 不同。
- 本接口会先向生成平台核对操作的最新状态，所以即使调用方没有先调 查询操作详情，状态也是准的。要指定计费方式时，可选项从 查询操作详情 的 `result_projection.hire.pricingOptions` 里取，每项有 `mode`（传给 `pricingMode`）、`label`（方式名）、`price`（单价文本）；一般不传。
- 重复预览：参数完全相同、且上一次的令牌还没用过也没过期时，返回同一个 `confirmToken`。
- 确认令牌绑定操作、员工配置、计费方式、品牌名和数字员工名。用户改了任何一项，都要重新预览。
- `notes` 里的到期时间按北京时间显示，格式为“月-日 时:分”。
- `brandName` 去掉首尾空白后不能为空。
