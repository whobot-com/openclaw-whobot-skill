---
layout: openapi
title: 查询草稿详情
api_method: GET
api_path: /api/v1/agents/creation/workspaces/{workspaceRef}
api_summary: 查询草稿详情
api_request: |
  curl "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
api_response: |
  {
    "ok": true,
    "data": {
      "workspaceRef": "ws_0123456789abcdef",
      "name": "售前顾问",
      "status": "ready",
      "readyCount": 1,
      "revision": 3,
      "businessInfo": {
        "company": "示例科技",
        "industry": "企业服务",
        "product": "智能客服系统",
        "goal": "邀约演示"
      },
      "selectedMaterialRefs": [
        "up_7c1f0a2b9d",
        "up_3e5a7c9b1d"
      ],
      "recordings": [
        {
          "uploadRef": "up_7c1f0a2b9d",
          "recordingRef": "rec_9f1a2b3c4d",
          "filename": "回访录音.mp3",
          "stage": "ready",
          "duplicate": false
        }
      ],
      "nextAction": "none",
      "updatedAt": "2026-12-06T10:05:00Z"
    }
  }
---


# 查询草稿详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能读当前用户在当前企业下的草稿；别人的或不存在的引用都返回 <code>PERMISSION_DENIED</code>，不区分。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">按草稿引用读取一份草稿的最新内容：修订号、已保存的业务信息、选用的材料和录音概况。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-staff-workspaces.html">查询草稿列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户从草稿列表里选定后提供 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/save-staff-draft.html">保存草稿内容</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">把本接口返回的 <code>revision</code> 作为 <code>expectedRevision</code> 保存草稿内容</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/prepare-staff-creation.html">预览创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建前先读一次，拿到最新的 <code>selectedMaterialRefs</code>、<code>businessInfo</code> 和固定的标杆或参考员工</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_0123456789abcdef",
    "name": "售前顾问",
    "status": "ready",
    "readyCount": 1,
    "revision": 3,
    "businessInfo": {
      "company": "示例科技",
      "industry": "企业服务",
      "product": "智能客服系统",
      "goal": "邀约演示"
    },
    "selectedMaterialRefs": [
      "up_7c1f0a2b9d",
      "up_3e5a7c9b1d"
    ],
    "recordings": [
      {
        "uploadRef": "up_7c1f0a2b9d",
        "recordingRef": "rec_9f1a2b3c4d",
        "filename": "回访录音.mp3",
        "stage": "ready",
        "duplicate": false
      }
    ],
    "nextAction": "none",
    "updatedAt": "2026-12-06T10:05:00Z"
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

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>bindingMode</code></span><span class="field-type">string</span></div><div class="field-description">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>benchmarkRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceAgentRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">草稿名称。没有名称时不返回（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">草稿所属企业的名称。上游给出时才返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>readyCount</code></span><span class="field-type">int</span></div><div class="field-description">草稿里处理完成、不重复的有效录音数（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>revision</code></span><span class="field-type">int</span></div><div class="field-description">草稿的修订号（可以是 0），由上游维护。保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回，用来发现草稿被别处改过（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo</code></span><span class="field-type">object</span></div><div class="field-description">草稿上已保存的业务信息，由 保存草稿内容 写入。没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.company</code></span><span class="field-type">string</span></div><div class="field-description">企业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.brand</code></span><span class="field-type">string</span></div><div class="field-description">品牌名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.industry</code></span><span class="field-type">string</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.scene</code></span><span class="field-type">string</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.product</code></span><span class="field-type">string</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.audience</code></span><span class="field-type">string</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.goal</code></span><span class="field-type">string</span></div><div class="field-description">通话目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.selling_points</code></span><span class="field-type">string</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_say</code></span><span class="field-type">string</span></div><div class="field-description">必须说到的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>businessInfo.must_not</code></span><span class="field-type">string</span></div><div class="field-description">不能说的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿上保存的每通电话业务属性。与 businessInfo 企业事实分开；没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>selectedMaterialRefs</code></span><span class="field-type">string[]</span></div><div class="field-description">下一次预览创建选用的材料引用列表，由 保存草稿内容 写入。没有选过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿里的录音概况。没有录音时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].stage</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>recordings[].duplicate</code></span><span class="field-type">bool</span></div><div class="field-description">是否与草稿里已有的录音内容重复。重复的不计入 <code>readyCount</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音（用录音创建时需要补充；只用资料、标杆或参考员工创建时可以忽略） / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>updatedAt</code></span><span class="field-type">string</span></div><div class="field-description">草稿最近一次变更的时间，RFC 3339 格式（UTC）。可用来区分同名草稿。上游没有给出时不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿不属于当前用户或当前企业。猜测的引用也返回这个错误，不透露草稿是否存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>drf1_</code> 写法的引用校验码不对（多半是引用被抄错了）。<code>userMessage</code> 为“草稿引用无效，请从系统返回的列表重新选择”，此时用 查询草稿列表 重新取引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已被删除或不存在</span></div></div></div>
</div>

### 业务说明

- `readyCount` 按 `recordings` 重新计算：只有 `stage` 为 `ready` 且 `duplicate` 为 false 的录音计入。
- 响应不含资料类材料的明细、转写文本和签名地址。要看某份材料的处理状态，用 查询材料 逐个查。
