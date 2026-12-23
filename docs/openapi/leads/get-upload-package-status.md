---
layout: openapi
title: 查询上传线索包状态
api_method: GET
api_path: /api/v1/operations/{operationRef}/package-status
api_summary: 查询上传线索包状态
api_request: |
  curl "$BASE/api/v1/operations/upl_n4bQgYhMfWWaL-qg/package-status" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "operationRef": "upl_n4bQgYhMfWWaL-qg",
      "agentId": "3001",
      "label": "2026-12-06 10:00:00-线索",
      "state": "done",
      "packageName": "2026-12-06 10:00:00-线索",
      "runStatus": "已完成",
      "until": "2026-12-13T10:00:00+08:00",
      "notice": "线索包「2026-12-06 10:00:00-线索」已处理完成。"
    }
  }
---


# 查询上传线索包状态

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/package-status</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能查自己上传的线索操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一次上传所进线索包的处理状态，供不能接收推送的客户端按整点检查线索包是否处理完成。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="submit-agent-lead-upload.html">上传线索</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code>，以及决定要不要查的 <code>followUp</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-owned-package.html">查询线索包详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要查看完整的拨打进度和费用，用线索包接口</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/operations/upl_n4bQgYhMfWWaL-qg/package-status" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "upl_n4bQgYhMfWWaL-qg",
    "agentId": "3001",
    "label": "2026-12-06 10:00:00-线索",
    "state": "done",
    "packageName": "2026-12-06 10:00:00-线索",
    "runStatus": "已完成",
    "until": "2026-12-13T10:00:00+08:00",
    "notice": "线索包「2026-12-06 10:00:00-线索」已处理完成。"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">上传线索（上传线索）返回的 <code>operationRef</code>，<code>upl_</code> 开头，固定 20 位（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次上传的操作引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentId</code></span><span class="field-type">string</span></div><div class="field-description">所属数字员工在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>label</code></span><span class="field-type">string</span></div><div class="field-description">上传时的标签，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次检查的结果。<code>running</code> 线索包还在处理（进行中、排队中、已暂停或已达标），继续按整点查询 / <code>done</code> 线索包已处理完成 / <code>missing</code> 交付平台没有这个线索包，线索可能都没有导入成功 / <code>expired</code> 从上传起已满 7 天仍未完成，不再跟进 / <code>quiet</code> 夜间不查询，本次不用告诉用户 / <code>untracked</code> 这次上传没有可跟进的线索包，不用再查</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageName</code></span><span class="field-type">string</span></div><div class="field-description">线索包名称，交付平台给出的文本，只用于展示。<code>untracked</code> 和 <code>quiet</code> 时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runStatus</code></span><span class="field-type">string</span></div><div class="field-description">线索包状态文案，交付平台给出的中文文本，如“进行中”“已暂停”“已达标”“已完成”。<code>untracked</code> 和 <code>quiet</code> 时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>until</code></span><span class="field-type">string</span></div><div class="field-description">跟进截止时间，RFC 3339 格式，北京时间，为上传时间加 7 天。<code>untracked</code> 时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示。<code>done</code> 时告诉用户线索包已处理完成；<code>expired</code> 时说明已跟进 7 天仍未完成、请到线索包查看；其余状态说明当前情况</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有查到这次上传操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传不属于当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游登录凭证失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">交付平台暂时不可用，稍后重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">交付平台返回了无法识别的结果</span></div></div></div>
</div>

### 业务说明

- 只对 上传线索 返回了 `followUp` 的上传有意义。定时任务按北京时间 9:00 到 22:00 每个整点调用；23:00 到次日 9:00 为夜间，不查询并返回 `quiet`，也不打扰用户（22:00 整点那次仍作答）。
- 只有 `done`、`expired` 需要告诉用户并删除定时任务；`missing` 和 `untracked` 告诉用户一次后也删除任务；`running` 和 `quiet` 不产生用户可见的消息。
- 从上传起满 7 天仍未完成，状态为 `expired`；即使之后线索包才完成，这个定时任务也已经结束。能接收推送的客户端由服务端主动通知，不受这个期限限制。
- “已暂停”和“已达标”都不算完成，继续返回 `running`。
