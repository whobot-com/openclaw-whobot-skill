---
layout: openapi
title: 导出线索包拨打结果
api_method: POST
api_path: /api/v1/packages/{packageRef}/export
api_summary: 导出线索包拨打结果
api_request: |
  curl -X POST "$BASE/api/v1/packages/$PACKAGE_REF/export" -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "packageRef": "pkg_0123456789abcdef",
      "downloadUrl": "https://download.example/result.csv",
      "format": "csv",
      "state": "completed"
    }
  }
---


# 导出线索包拨打结果

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}/export</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要 <code>owned:read</code>。导出前重新校验当前授权、用户、企业、员工和线索包归属。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户明确要求导出时，使用线索包列表返回的引用生成拨打结果 CSV，成功后返回平台下载链接。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-owned-packages.html">查询线索包列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">获取用户选中的线索包引用</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/packages/$PACKAGE_REF/export" -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "packageRef": "pkg_0123456789abcdef",
    "downloadUrl": "https://download.example/result.csv",
    "format": "csv",
    "state": "completed"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">使用列表返回的 <code>items[].packageRef</code>，不要用包名、标签 ID 或员工编号代替（长度 6～2048，格式 <code>^pkg(?:1)?_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span></div><div class="field-description">本次请求的线索包引用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>downloadUrl</code></span><span class="field-type">string</span></div><div class="field-description">平台返回的下载直链，按敏感信息保管，不写入日志或公开转发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>format</code></span><span class="field-type">string</span></div><div class="field-description">文件格式，固定为 <code>csv</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">导出成功为 <code>completed</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PACKAGE_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个线索包，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包已不存在或不在原查询范围内</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_REFERENCE_CONTEXT_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包不属于当前账号，无权操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前授权、用户或企业与查询时不一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前用户无权访问该员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_RESULT_UNKNOWN</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">结果还不确定，可能已经生效，请不要重复操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">无法确认平台是否已经生成文件。停止操作，不自动重复提交</span></div></div></div>
</div>

### 业务说明

平台按员工和标签名称筛选，同名标签可能影响结果范围。下载不经过本接口，不保证链接有效期或撤销授权后已签发链接立即失效。接口不返回任务编号，不能按原操作查询导出结果。
