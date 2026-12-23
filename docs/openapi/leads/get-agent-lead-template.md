---
layout: openapi
title: 下载线索模板
api_method: GET
api_path: /api/v1/agents/{agent}/lead-template
api_summary: 下载线索模板
api_request: |
  curl "$BASE/api/v1/agents/agt_bWluZTozMDAx/lead-template" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -o lead-template.xlsx
api_response: |
  
---


# 下载线索模板

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/lead-template</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:upload</code>。只能下载自己名下数字员工的模板。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">下载某个数字员工专用的线索 Excel 模板。表头第一列是“电话号码”，其后是该数字员工的各项业务属性；返回的是文件，不是 JSON。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取自己名下数字员工的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="submit-agent-lead-upload.html">上传线索</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按模板填好后，用 multipart 方式把文件上传</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZTozMDAx/lead-template" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -o lead-template.xlsx
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段（<code>agt_</code> 开头）。也接受交付平台的数字员工 ID（纯数字）（长度 1～256）</div></div>
</div>

### 响应参数

无

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下（包括传入标杆数字员工的引用）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工是呼入类型，不能导入外呼线索</span></div></div></div>
</div>

### 业务说明

- 模板只有一个工作表，名为“线索”。第一行是表头：第一列固定为“电话号码”，后面依次是该数字员工各业务属性的展示名。
- 电话号码列已设为文本格式，避免 Excel 把号码开头的 0 吃掉。取值是枚举的业务属性，对应列带下拉选项。
- 模板随数字员工的业务属性变化。不同数字员工的模板不能混用，业务属性调整后要重新下载。
- 调用方要按响应头判断成功与否：`Content-Type` 是 JSON 时说明失败，不要把错误响应存成 xlsx。
