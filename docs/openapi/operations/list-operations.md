---
layout: openapi
title: 查询操作列表
api_method: GET
api_path: /api/v1/operations
api_summary: 查询操作列表
api_request: |
  curl "$BASE/api/v1/operations?limit=10" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "ref": "op_0123456789abcdef0",
          "kind": "staff_tune",
          "owner_user": "1001",
          "owner_corp": "2001",
          "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
          "quote": "2 元（预估）",
          "state": "in_progress",
          "phase": "tuning",
          "result_projection": {
            "operationRef": "op_0123456789abcdef0",
            "kind": "staff_tune",
            "agentRef": "agt_bWluZTozMDAx",
            "name": "售后回访专员",
            "baseVersion": 3
          },
          "created_at": "2026-12-06T02:00:00Z",
          "updated_at": "2026-12-06T02:00:05Z"
        },
        {
          "ref": "op_0123456789abcdef0",
          "kind": "clue_package_control",
          "owner_user": "1001",
          "owner_corp": "2001",
          "params_digest": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
          "quote": "按平台实际计费",
          "state": "accepted",
          "phase": "dispatched",
          "upstream_refs": [
            "501"
          ],
          "result_projection": {
            "packageRef": "pkg_0123456789abcdef",
            "action": "pause"
          },
          "created_at": "2026-12-05T08:30:00Z",
          "updated_at": "2026-12-05T08:30:00Z"
        }
      ]
    }
  }
---


# 查询操作列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只返回当前用户在当前企业下的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">列出当前用户在当前企业下最近的操作，按创建时间从新到旧排列。用于会话中断后找回操作引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].ref</code> 查询单个操作的最新状态</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../staff-submit/recover-staff-creation.html">找回创建进度</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">只想找回创建数字员工的进度时，也可以用草稿等引用直接找回</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/operations?limit=10" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "ref": "op_0123456789abcdef0",
        "kind": "staff_tune",
        "owner_user": "1001",
        "owner_corp": "2001",
        "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        "quote": "2 元（预估）",
        "state": "in_progress",
        "phase": "tuning",
        "result_projection": {
          "operationRef": "op_0123456789abcdef0",
          "kind": "staff_tune",
          "agentRef": "agt_bWluZTozMDAx",
          "name": "售后回访专员",
          "baseVersion": 3
        },
        "created_at": "2026-12-06T02:00:00Z",
        "updated_at": "2026-12-06T02:00:05Z"
      },
      {
        "ref": "op_0123456789abcdef0",
        "kind": "clue_package_control",
        "owner_user": "1001",
        "owner_corp": "2001",
        "params_digest": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
        "quote": "按平台实际计费",
        "state": "accepted",
        "phase": "dispatched",
        "upstream_refs": [
          "501"
        ],
        "result_projection": {
          "packageRef": "pkg_0123456789abcdef",
          "action": "pause"
        },
        "created_at": "2026-12-05T08:30:00Z",
        "updated_at": "2026-12-05T08:30:00Z"
      }
    ]
  }
}
```

### 请求参数

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>limit</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">最多返回多少条（取值 1～100，默认 20）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">操作列表，按创建时间从新到旧</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].ref</code></span><span class="field-type">string</span></div><div class="field-description">操作引用，即各提交接口返回的 <code>operationRef</code>。作为 查询操作详情 / 预览重试 / 提交重试 路径里的 <code>operationRef</code>（长度 8～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].kind</code></span><span class="field-type">string</span></div><div class="field-description">操作的种类，取值见本模块“使用场景”里的种类表，如 <code>staff_create</code>、<code>staff_tune</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].owner_user</code></span><span class="field-type">string</span></div><div class="field-description">提交这个操作的用户的标识。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].owner_corp</code></span><span class="field-type">string</span></div><div class="field-description">提交这个操作时所在企业的标识。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].params_digest</code></span><span class="field-type">string</span></div><div class="field-description">提交参数的摘要。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].quote</code></span><span class="field-type">string</span></div><div class="field-description">确认时展示给用户的费用说明，如“免费”“按平台实际计费”“2 元（预估）”，可能为空字符串</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].state</code></span><span class="field-type">string</span></div><div class="field-description">操作的状态，取值与处理方式见“使用场景”里的状态表，如 <code>in_progress</code>、<code>succeeded</code>、<code>failed</code>、<code>unknown</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].phase</code></span><span class="field-type">string</span></div><div class="field-description">细分阶段，取值随 <code>kind</code> 不同，见 查询操作详情 的业务说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].upstream_refs</code></span><span class="field-type">string[]</span></div><div class="field-description">上游系统里对应记录的标识。服务端台账字段，调用方不需要使用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].result_projection</code></span><span class="field-type">object</span></div><div class="field-description">操作的结果或进展，结构随 <code>kind</code> 不同，见 查询操作详情 的业务说明。列表里除 <code>staff_create</code> 外都是上次记录下来的内容，可能不是最新的</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].support</code></span><span class="field-type">map[string]string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].contactTitle</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回，只在 查询操作详情 里出现</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].contactUrl</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回，只在 查询操作详情 里出现</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].contactNote</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回，只在 查询操作详情 里出现</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].created_at</code></span><span class="field-type">string</span></div><div class="field-description">操作的创建时间，即提交的时间，UTC，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].updated_at</code></span><span class="field-type">string</span></div><div class="field-description">操作记录最近一次更新的时间，UTC，RFC 3339 格式</div></div>
</div>

### 错误码

无

### 业务说明

- 列表按用户和企业筛选，不区分安装：同一个账号在别的设备上提交的操作也会列出来。查询操作详情 还要核对安装，别的设备提交的操作通常查不了详情。
- 列表里只有 `staff_create` 会在查询时向上游核实最新进展，其它种类返回的是上次记录下来的状态。要拿某个操作的准确状态，用它的 `ref` 调 查询操作详情。
- 上传线索（`upl_` 开头的引用）不在这个列表里。
- 没有分页，只能通过 `limit` 取最近的若干条，最多 100 条。
- 带 `owner_`、`params_digest`、`upstream_refs` 的几个字段是服务端的台账信息，宿主不要展示给用户，也不要依赖它们。
