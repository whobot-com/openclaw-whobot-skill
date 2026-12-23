---
layout: openapi
title: 查询创建能力
api_method: GET
api_path: /api/v1/agents/creation/capabilities
api_summary: 查询创建能力
api_request: |
  curl "$BASE/api/v1/agents/creation/capabilities" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "flowVersion": "staff-creation-v1",
      "staffCreateAvailable": true,
      "requiredScopes": {
        "read": "staff:read",
        "create": "staff:create"
      },
      "draftBinding": {
        "version": 1
      },
      "referenceFormats": {
        "draft": [
          "ws",
          "drf1"
        ]
      },
      "contractVersion": "staff-creation-v1",
      "creationEnabled": true,
      "feeNotice": "创建按实际用量扣费",
      "processingNotice": "转写可能产生费用",
      "authorization": {
        "create": "granted",
        "read": "granted"
      },
      "limits": {
        "minReadyRecordings": 1,
        "audioFormats": [
          "mp3",
          "wav"
        ],
        "audioMaxMb": 20,
        "minAudioSeconds": 30,
        "documentFormats": [
          "pdf",
          "docx",
          "txt",
          "png"
        ],
        "documentMaxMb": 20,
        "imageMaxMb": 10,
        "maxDocuments": 10,
        "maxRecordings": 20
      },
      "modes": [
        {
          "id": "recording",
          "enabled": true
        },
        {
          "id": "documents",
          "enabled": true
        },
        {
          "id": "benchmark",
          "enabled": true
        },
        {
          "id": "agent_reference",
          "enabled": false,
          "reason": "contract_unsupported",
          "guidance": "当前上游契约不支持该创建方式，请升级后再试。不会改成录音创建。"
        }
      ],
      "nextAction": "none"
    }
  }
---


# 查询创建能力

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/capabilities</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">不需要凭证。带上用户令牌（<code>Authorization: Bearer &lt;access_token&gt;</code>）时，响应的 <code>authorization</code> 会说明该令牌是否具备 <code>staff:read</code>、<code>staff:create</code>；不带或令牌无效时按匿名返回，不报错。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前环境是否开放创建数字员工、开放了哪些创建方式、材料的格式和大小限制，以及当前令牌是否具备创建所需的授权。只读，不创建任何东西。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-benchmark.html">检查标杆能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户要照标杆创建，且 <code>modes</code> 里 <code>benchmark</code> 开着时，先检查标杆</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="check-staff-reference.html">检查参考员工能否用于创建</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户要照本企业已有的数字员工创建，且 <code>modes</code> 里 <code>agent_reference</code> 开着时，先检查参考员工</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>creationEnabled</code> 为 true 且 <code>authorization.create</code> 为 <code>granted</code> 时可以建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-material.html">登记材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记材料前按 <code>limits</code> 在本地先检查文件格式、大小和份数</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/capabilities" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "flowVersion": "staff-creation-v1",
    "staffCreateAvailable": true,
    "requiredScopes": {
      "read": "staff:read",
      "create": "staff:create"
    },
    "draftBinding": {
      "version": 1
    },
    "referenceFormats": {
      "draft": [
        "ws",
        "drf1"
      ]
    },
    "contractVersion": "staff-creation-v1",
    "creationEnabled": true,
    "feeNotice": "创建按实际用量扣费",
    "processingNotice": "转写可能产生费用",
    "authorization": {
      "create": "granted",
      "read": "granted"
    },
    "limits": {
      "minReadyRecordings": 1,
      "audioFormats": [
        "mp3",
        "wav"
      ],
      "audioMaxMb": 20,
      "minAudioSeconds": 30,
      "documentFormats": [
        "pdf",
        "docx",
        "txt",
        "png"
      ],
      "documentMaxMb": 20,
      "imageMaxMb": 10,
      "maxDocuments": 10,
      "maxRecordings": 20
    },
    "modes": [
      {
        "id": "recording",
        "enabled": true
      },
      {
        "id": "documents",
        "enabled": true
      },
      {
        "id": "benchmark",
        "enabled": true
      },
      {
        "id": "agent_reference",
        "enabled": false,
        "reason": "contract_unsupported",
        "guidance": "当前上游契约不支持该创建方式，请升级后再试。不会改成录音创建。"
      }
    ],
    "nextAction": "none"
  }
}
```

### 请求参数

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>draftBinding</code></span><span class="field-type">object</span></div><div class="field-description">草稿固定能力。上游支持在建草稿时固定标杆或参考员工时才返回；没有它时 创建草稿 不能传 <code>benchmarkRef</code>、<code>referenceAgentRef</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>draftBinding.version</code></span><span class="field-type">int</span></div><div class="field-description">草稿固定能力的版本。<code>1</code> 当前唯一的版本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>referenceFormats</code></span><span class="field-type">object</span></div><div class="field-description">服务端支持的引用写法</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>flowVersion</code></span><span class="field-type">string</span></div><div class="field-description">创建流程的版本标识，当前固定为 <code>staff-creation-v1</code>（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>staffCreateAvailable</code></span><span class="field-type">bool</span></div><div class="field-description">当前环境能否创建数字员工。与 <code>creationEnabled</code> 始终相同</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>requiredScopes</code></span><span class="field-type">object</span></div><div class="field-description">创建流程用到的授权范围</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>requiredScopes.read</code></span><span class="field-type">string</span></div><div class="field-description">读接口需要的授权范围。<code>staff:read</code> 查询草稿、材料、创建进度</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>requiredScopes.create</code></span><span class="field-type">string</span></div><div class="field-description">写接口需要的授权范围。<code>staff:create</code> 建草稿、传材料、提交创建</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits</code></span><span class="field-type">object</span></div><div class="field-description">材料的限制。上游没有给出限制时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.minReadyRecordings</code></span><span class="field-type">int</span></div><div class="field-description">用录音创建时，至少需要几通处理完成的有效录音（取值 1～100）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.audioFormats</code></span><span class="field-type">string[]</span></div><div class="field-description">支持的录音格式，文件扩展名，如 <code>mp3</code>、<code>wav</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.audioMaxMb</code></span><span class="field-type">int</span></div><div class="field-description">单个录音文件的大小上限，单位 MB（取值 1～2048）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.minAudioSeconds</code></span><span class="field-type">int</span></div><div class="field-description">单通录音的最短时长，单位秒（取值 1～3600）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.documentFormats</code></span><span class="field-type">string[]</span></div><div class="field-description">支持的资料格式，文件扩展名，如 <code>pdf</code>、<code>docx</code>、<code>png</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.documentMaxMb</code></span><span class="field-type">int</span></div><div class="field-description">单个资料文件的大小上限，单位 MB（取值 1～2048）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.imageMaxMb</code></span><span class="field-type">int</span></div><div class="field-description">单张图片的大小上限，单位 MB（取值 1～2048）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.maxDocuments</code></span><span class="field-type">int</span></div><div class="field-description">一份草稿最多可以用几份资料（取值 1～200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limits.maxRecordings</code></span><span class="field-type">int</span></div><div class="field-description">一份草稿最多可以用几通录音（取值 1～200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。本接口固定返回 <code>none</code>。枚举的其余取值用于创建流程的其它接口：<code>none</code> 无需额外动作 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>upload_more</code> 需要补充材料 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contractVersion</code></span><span class="field-type">string</span></div><div class="field-description">上游创建契约的版本。正常为上游给出的版本号（如 <code>staff-creation-v1</code>）；<code>legacy</code> 表示上游只支持旧的录音创建；<code>unavailable</code> 表示创建服务没有配置（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>creationEnabled</code></span><span class="field-type">bool</span></div><div class="field-description">是否至少有一种创建方式开放。为 false 时不要进入创建流程</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>modes</code></span><span class="field-type">object[]</span></div><div class="field-description">各创建方式的开放情况</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>modes[].id</code></span><span class="field-type">string</span></div><div class="field-description">创建方式的标识。目前有 <code>recording</code>（录音）、<code>documents</code>（资料）、<code>recording_documents</code>（录音加资料）、<code>benchmark</code>（标杆）、<code>benchmark_documents</code>、<code>benchmark_recording</code>、<code>benchmark_recording_documents</code>（标杆加材料）、<code>agent_reference</code>（参考员工）、<code>agent_reference_documents</code>（参考员工加资料）（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>modes[].enabled</code></span><span class="field-type">bool</span></div><div class="field-description">这种方式当前是否开放</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>modes[].reason</code></span><span class="field-type">string</span></div><div class="field-description">未开放的原因代码，如 <code>contract_unsupported</code>（上游契约不支持）、<code>not_configured</code>（服务未配置），或上游给出的其它代码。开放时不返回（长度 1～64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>modes[].guidance</code></span><span class="field-type">string</span></div><div class="field-description">未开放时给用户看的说明。开放时不返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feeNotice</code></span><span class="field-type">string</span></div><div class="field-description">创建费用的提示语，在用户确认创建前展示（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>processingNotice</code></span><span class="field-type">string</span></div><div class="field-description">材料处理费用的提示语，在用户上传材料前展示（长度 1～512）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization</code></span><span class="field-type">object</span></div><div class="field-description">当前请求的授权情况</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization.create</code></span><span class="field-type">string</span></div><div class="field-description">是否具备 <code>staff:create</code>。<code>granted</code> 具备 / <code>missing</code> 已登录但没有这个授权范围，需要重新授权 / <code>anonymous</code> 没带令牌或令牌无效</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>authorization.read</code></span><span class="field-type">string</span></div><div class="field-description">是否具备 <code>staff:read</code>。<code>granted</code> 具备（有 <code>staff:create</code> 时也算具备） / <code>missing</code> 已登录但没有这个授权范围 / <code>anonymous</code> 没带令牌或令牌无效</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的创建能力自相矛盾或不完整（如声明开放却没有任何一种方式开着）。此时不要进入创建流程</span></div></div></div>
</div>

### 业务说明

- `limits`、`modes`、两条提示语都来自上游的创建服务，每次调用现取，不同环境可能不同。示例里的数值只是样例，客户端要以实际响应为准，不要写死。
- 某种创建方式没开时，不要悄悄换成另一种方式，把 `modes[].guidance` 告诉用户。
- 创建服务没有配置时本接口仍然返回成功，`creationEnabled` 为 false、`contractVersion` 为 `unavailable`。
