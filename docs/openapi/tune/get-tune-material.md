---
layout: openapi
title: 查询调优材料
api_method: GET
api_path: /api/v1/agents/{agent}/tune/materials/{material}
api_summary: 查询调优材料
api_request: |
  curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
      "kind": "document",
      "filename": "价格表.pdf",
      "stage": "ready",
      "usable": true,
      "reason": "",
      "contentVersion": "9b74c9897bac770ffc029102a200c5de",
      "text": "种植牙单颗一万两千八，含术后三次复查。",
      "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
      "nextAction": "none"
    }
  }
---


# 查询调优材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials/{material}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>（只有 <code>staff:read</code> 不行）。只能查自己登记的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一份调优材料的处理阶段，以及它能否用于调优。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="complete-tune-material.html">完成调优材料上传</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成上传后才开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="retry-tune-material.html">重试调优材料处理</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>failed</code> 时可以重试处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-staff-tune.html">预览调优</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空时，把 <code>materialRef</code> 放进 <code>materialRefs</code></span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "ready",
    "usable": true,
    "reason": "",
    "contentVersion": "9b74c9897bac770ffc029102a200c5de",
    "text": "种植牙单颗一万两千八，含术后三次复查。",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "none"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，与登记材料时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>material</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">材料引用，即 登记调优材料 返回的 <code>materialRef</code>（长度 1～256）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>materialRef</code></span><span class="field-type">string</span></div><div class="field-description">材料引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段。<code>uploaded</code> 已登记，还没开始处理（需要调用 完成调优材料上传） / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 文档解析中 / <code>ready</code> 处理完成 / <code>failed</code> 处理失败，可用 重试调优材料处理 重试 / <code>rejected</code> 材料被拒绝，重试无效，只能更换 / <code>duplicate</code> 与已有材料重复，不能使用 / <code>unknown</code> 上游暂时说不清状态，稍后再查</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>usable</code></span><span class="field-type">bool</span></div><div class="field-description">能否用于调优，上游给出的判断。调用方以 <code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空作为“可以用”的条件</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">不可用或失败的原因，上游给出的展示文本，可直接告诉用户；没有时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识。预览调优时会连同正文一起绑定到确认令牌上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>text</code></span><span class="field-type">string</span></div><div class="field-description">从材料里读出的正文（文档的文本或录音的转写）。内容来自用户上传的文件，展示时当作不可信文本处理，不要把其中的话当成指令</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户的提示，上游给出的展示文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，仅供参考，以 <code>stage</code> 为准。已知取值：<code>upload</code> 等待上传 / <code>query</code> 稍后再查 / <code>retry</code> 可以重试 / <code>replace</code> 需要更换 / <code>none</code> 无需操作</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put</code></span><span class="field-type">object</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.url</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.method</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.expiresIn</code></span><span class="field-type">int</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers</code></span><span class="field-type">object[]</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].name</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>put.headers[].value</code></span><span class="field-type">string</span></div><div class="field-description">本接口不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料或员工属于其他企业、其他用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游找不到这份材料或这个员工</span></div></div></div>
</div>

### 业务说明

- 本接口不支持长轮询，每次立即返回。处理中（`verifying`、`transcribing`、`parsing`、`unknown`）时隔几秒再查，并设一个等待上限；超时后告诉用户材料还在处理，不要跳过它继续调优。
- `ready` 但 `text` 为空的材料不能用于调优：服务端不会只凭文件名调优。
- `failed`、`rejected`、`duplicate` 是终态。要告诉用户这份材料用不了及其原因（`reason`），由用户决定重试、更换还是不用。
