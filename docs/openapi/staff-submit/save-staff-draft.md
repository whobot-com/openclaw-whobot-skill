---
layout: openapi
title: 保存草稿内容
api_method: POST
api_path: /api/v1/agents/creation/workspaces/{workspaceRef}/draft
api_summary: 保存草稿内容
api_request: |
  curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/draft" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "expectedRevision": 2,
      "name": "售前顾问",
      "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
      "businessInfo": {"company": "星河口腔", "product": "种植牙"},
      "benchmarkRef": ""
    }'
api_response: |
  {
    "ok": true,
    "data": {
      "workspaceRef": "ws_ef72a1296403418c",
      "name": "售前顾问",
      "enterpriseName": "星河口腔医疗有限公司",
      "status": "ready",
      "readyCount": 0,
      "revision": 3,
      "businessInfo": {
        "company": "星河口腔",
        "product": "种植牙"
      },
      "selectedMaterialRefs": [
        "up_3c9d1e5f7a2b4c6d"
      ],
      "nextAction": "upload_more",
      "updatedAt": "2026-12-06T10:00:00Z"
    }
  }
---


# 保存草稿内容

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/draft</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能保存自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">把这次创建打算用的名称、材料、企业信息、标杆或参考员工存进草稿。只保存，不校验材料是否处理完，不生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建草稿，拿到 <code>workspaceRef</code> 和初始 <code>revision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/get-staff-workspace.html">查询草稿详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">读取草稿当前的 <code>revision</code>，作为本接口的 <code>expectedRevision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-create/create-staff-material.html">登记材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记材料后得到的材料引用，放进 <code>materialRefs</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">内容齐了以后预览创建。预览时仍要把完整内容再传一遍，并使用本接口返回的新 <code>revision</code></span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/draft" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "expectedRevision": 2,
    "name": "售前顾问",
    "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
    "businessInfo": {"company": "星河口腔", "product": "种植牙"},
    "benchmarkRef": ""
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_ef72a1296403418c",
    "name": "售前顾问",
    "enterpriseName": "星河口腔医疗有限公司",
    "status": "ready",
    "readyCount": 0,
    "revision": 3,
    "businessInfo": {
      "company": "星河口腔",
      "product": "种植牙"
    },
    "selectedMaterialRefs": [
      "up_3c9d1e5f7a2b4c6d"
    ],
    "nextAction": "upload_more",
    "updatedAt": "2026-12-06T10:00:00Z"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
</div>

**Header**

<div class="field-list">
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expectedRevision</code></span><span class="field-type">int</span><span class="field-required">必填</span></div><div class="field-description">草稿当前的版本号，来自最近一次读到的 <code>revision</code>。与服务端不一致时保存失败，返回 <code>CONFIRMATION_MISMATCH</code>（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工名称。还没定时传空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRefs</code></span><span class="field-type">string[]</span><span class="field-required">必填</span></div><div class="field-description">这次创建选用的材料引用列表（登记材料 的 <code>materialRef</code>，<code>up_</code> 开头）。整份替换草稿里已选的材料；还在处理或处理失败的材料也可以留在列表里</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">object</span><span class="field-required">必填</span></div><div class="field-description">用户明确给出的企业信息。整份替换，没有的项不传。只接受下列键</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.company</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">企业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.brand</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">品牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.industry</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.scene</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.product</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.audience</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.goal</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">这通电话的目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.selling_points</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_say</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">通话中必须说明的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_not</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">通话中不能承诺的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span><span class="field-required">可选</span></div><div class="field-description">可选的每通电话业务属性列表，与 businessInfo 企业事实分开。每项包含 field、label 和可选 default；传空数组表示明确没有业务属性</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">参考的本企业数字员工引用（自己名下员工的 <code>agent</code>，<code>agt_</code> 开头）。草稿一旦绑定参考员工就不能换，只能原样重传。不能与 <code>benchmarkRef</code> 同时给</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>bindingMode</code></span><span class="field-type">string</span></div><div class="field-description">草稿的绑定方式。由生成平台给出，旧草稿可能不返回。<code>legacy</code> 早期方式建的草稿，没有固定标杆或参考员工 / <code>locked</code> 已固定标杆或参考员工的草稿，改绑会被拒绝，要换只能另建草稿</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmarkRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿里保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿绑定的参考员工引用，<code>agt_</code> 开头。没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>workspaceRef</code></span><span class="field-type">string</span></div><div class="field-description">drf1_[0-9a-f]{16}_[0-9a-f]{8})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">草稿里保存的数字员工名称。为空时不返回（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">草稿所属企业的名称。上游没有给出时不返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">草稿状态，由生成平台给出。上游没有给出时按 <code>ready</code> 返回。<code>ready</code> 草稿可用 / <code>preparing</code> 草稿还在准备中</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>readyCount</code></span><span class="field-type">int</span></div><div class="field-description">草稿里已处理完成、且不重复的录音数量（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>revision</code></span><span class="field-type">int</span></div><div class="field-description">保存后的新版本号。下一次保存或预览时作为 <code>expectedRevision</code> 传回（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">object</span></div><div class="field-description">草稿里保存的企业信息。一项都没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.company</code></span><span class="field-type">string</span></div><div class="field-description">企业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.brand</code></span><span class="field-type">string</span></div><div class="field-description">品牌</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.industry</code></span><span class="field-type">string</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.scene</code></span><span class="field-type">string</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.product</code></span><span class="field-type">string</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.audience</code></span><span class="field-type">string</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.goal</code></span><span class="field-type">string</span></div><div class="field-description">这通电话的目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.selling_points</code></span><span class="field-type">string</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_say</code></span><span class="field-type">string</span></div><div class="field-description">通话中必须说明的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_not</code></span><span class="field-type">string</span></div><div class="field-description">通话中不能承诺的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿上保存的每通电话业务属性。与 businessInfo 企业事实分开；没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>selectedMaterialRefs</code></span><span class="field-type">string[]</span></div><div class="field-description">草稿里已选的材料引用。没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿里的录音及其处理情况。没有录音时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">这份录音的上传引用，<code>up_</code> 开头（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头。录音通过校验后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].filename</code></span><span class="field-type">string</span></div><div class="field-description">上传时的文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段。<code>uploaded</code> 已上传，等待处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与已有录音重复，不计入有效录音 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].duplicate</code></span><span class="field-type">bool</span></div><div class="field-description">是否与草稿里别的录音重复</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步，主要给录音方式用；材料流程按 查询材料 的材料状态判断即可。<code>none</code> 没有特别建议 / <code>upload_more</code> 有效录音不够，需要补传 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>updatedAt</code></span><span class="field-type">string</span></div><div class="field-description">草稿最近一次变更的时间，RFC 3339 格式。上游没有给出时不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>expectedRevision</code> 与草稿当前版本不一致（草稿在别处被改过），或草稿已固定标杆、参考员工而请求要改绑。前一种情况用 查询草稿详情 重新读取后再保存</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>benchmarkRef</code> 或 <code>referenceAgentRef</code> 指向的数字员工不存在，或参考员工不属于当前企业</span></div></div></div>
</div>

### 业务说明

- 请求体是草稿内容的完整版本：`expectedRevision`、`name`、`materialRefs`、`businessInfo` 四项必须都带，哪怕是空字符串、空数组、空对象。
- 每次保存成功 `revision` 都会变，后续请求必须使用响应里的新值。
- `benchmarkRef` 和 `referenceAgentRef` 同时给出时返回 `INVALID_ARGUMENT`，提示“标杆和参考员工只能选一个”。
- 用户口述的业务描述（预览创建 的 `businessText`）不保存在草稿里，需要调用方自己留着，预览时再传。
- 请求体里出现上面没有列出的字段会返回 `INVALID_ARGUMENT`。
- `nextAction` 只按录音数量计算：没有处理完成的录音时就是 `upload_more`。用企业资料、标杆或参考员工创建时不需要录音，可以忽略它。
