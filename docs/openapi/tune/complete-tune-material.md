---
layout: openapi
title: 完成调优材料上传
api_method: POST
api_path: /api/v1/agents/{agent}/tune/materials/{material}/complete
api_summary: 完成调优材料上传
api_request: |
  curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f/complete" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{}'
api_response: |
  {
    "ok": true,
    "data": {
      "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
      "kind": "document",
      "filename": "价格表.pdf",
      "stage": "parsing",
      "usable": false,
      "reason": "",
      "contentVersion": "",
      "text": "",
      "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
      "nextAction": "query"
    }
  }
---


# 完成调优材料上传

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials/{material}/complete</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能操作自己登记的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">文件传到签名地址之后，告知服务端上传已完成，开始处理这份材料（解析文档或转写录音）。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="register-tune-material.html">登记调优材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>materialRef</code>；文件必须已经上传到 <code>put.url</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-tune-material.html">查询调优材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理是异步的，用它轮询处理阶段</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f/complete" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "parsing",
    "usable": false,
    "reason": "",
    "contentVersion": "",
    "text": "",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "query"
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
<div class="field-row"><div class="field-meta"><span class="field-name"><code>stage</code></span><span class="field-type">string</span></div><div class="field-description">处理阶段，取值见 查询调优材料。处理是异步的，本次响应里可能还在处理中，也可能已经是 <code>ready</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>usable</code></span><span class="field-type">bool</span></div><div class="field-description">能否用于调优</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>reason</code></span><span class="field-type">string</span></div><div class="field-description">不可用或失败的原因，上游给出的展示文本；没有时为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>contentVersion</code></span><span class="field-type">string</span></div><div class="field-description">材料内容的版本标识，处理完成后才有</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>text</code></span><span class="field-type">string</span></div><div class="field-description">从材料里读出的正文，处理完成后才有</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户的提示，上游给出的展示文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>nextAction</code></span><span class="field-type">string</span></div><div class="field-description">上游建议的下一步，取值见 查询调优材料</div></div>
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
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游校验上传的文件不通过（没有传上去、大小与登记的不一致、格式不支持等），原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 业务说明

- 请求体不需要内容，传 `{}` 或不传都可以。
- 上游在开始处理前会核对已上传的文件，所以文件没传完就调用会被拒绝。
- 可以重复调用：查询材料时发现 `stage` 仍是 `uploaded`（例如上次完成请求被登录打断），再调用一次本接口即可。
