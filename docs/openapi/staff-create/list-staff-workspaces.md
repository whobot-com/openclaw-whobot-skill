---
layout: openapi
title: 查询草稿列表
api_method: GET
api_path: /api/v1/agents/creation/workspaces
api_summary: 查询草稿列表
api_request: |
  curl "$BASE/api/v1/agents/creation/workspaces?page=1&pageSize=20" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "workspaceRef": "ws_0123456789abcdef",
          "name": "售前顾问",
          "status": "ready",
          "readyCount": 1,
          "revision": 3,
          "businessInfo": {
            "company": "示例科技",
            "product": "智能客服系统"
          },
          "selectedMaterialRefs": [
            "up_7c1f0a2b9d"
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
          "updatedAt": "2026-12-05T08:30:00Z"
        }
      ],
      "page": 1,
      "pageSize": 20,
      "total": 1
    }
  }
---


# 查询草稿列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只返回当前用户在当前企业下的草稿，与在哪个安装上创建的无关。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">分页列出当前用户在当前企业下的草稿，用于让用户选一份接着做。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-staff-workspace.html">查询草稿详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户选定后，用 <code>items[].workspaceRef</code> 读取这份草稿的最新内容</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-material.html">登记材料</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">在选定的草稿上继续登记材料</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-staff-workspace.html">创建草稿</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">没有可继续的草稿，或用户想重新开始时新建一份</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/workspaces?page=1&pageSize=20" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "workspaceRef": "ws_0123456789abcdef",
        "name": "售前顾问",
        "status": "ready",
        "readyCount": 1,
        "revision": 3,
        "businessInfo": {
          "company": "示例科技",
          "product": "智能客服系统"
        },
        "selectedMaterialRefs": [
          "up_7c1f0a2b9d"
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
        "updatedAt": "2026-12-05T08:30:00Z"
      }
    ],
    "page": 1,
    "pageSize": 20,
    "total": 1
  }
}
```

### 请求参数

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">页码（最小 1，默认 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">每页条数（取值 1～100，默认 20）</div></div>
</div>

**Header**

<div class="field-list">
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">本页的草稿</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].bindingMode</code></span><span class="field-type">string</span></div><div class="field-description">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].benchmarkRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].referenceAgentRef</code></span><span class="field-type">string</span></div><div class="field-description">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].name</code></span><span class="field-type">string</span></div><div class="field-description">草稿名称。没有名称时不返回（长度 1～128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].enterpriseName</code></span><span class="field-type">string</span></div><div class="field-description">草稿所属企业的名称。上游给出时才返回（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].status</code></span><span class="field-type">string</span></div><div class="field-description">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].readyCount</code></span><span class="field-type">int</span></div><div class="field-description">草稿里处理完成、不重复的有效录音数（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].revision</code></span><span class="field-type">int</span></div><div class="field-description">草稿的修订号，保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回（最小 0）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo</code></span><span class="field-type">object</span></div><div class="field-description">草稿上已保存的业务信息。没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.company</code></span><span class="field-type">string</span></div><div class="field-description">企业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.brand</code></span><span class="field-type">string</span></div><div class="field-description">品牌名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.industry</code></span><span class="field-type">string</span></div><div class="field-description">行业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.scene</code></span><span class="field-type">string</span></div><div class="field-description">业务场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.product</code></span><span class="field-type">string</span></div><div class="field-description">产品或服务</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.audience</code></span><span class="field-type">string</span></div><div class="field-description">外呼对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.goal</code></span><span class="field-type">string</span></div><div class="field-description">通话目标</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.selling_points</code></span><span class="field-type">string</span></div><div class="field-description">卖点</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.must_say</code></span><span class="field-type">string</span></div><div class="field-description">必须说到的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].businessInfo.must_not</code></span><span class="field-type">string</span></div><div class="field-description">不能说的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].variables</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿上保存的每通电话业务属性。与 businessInfo 企业事实分开；没有保存过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].variables[].field</code></span><span class="field-type">string</span></div><div class="field-description">变量的英文 snake_case 字段名（最长 40，格式 <code>^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].variables[].label</code></span><span class="field-type">string</span></div><div class="field-description">展示给用户的中文名称（最长 20）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].variables[].default</code></span><span class="field-type">string</span></div><div class="field-description">生成和试打时使用的示例默认值（最长 200）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].selectedMaterialRefs</code></span><span class="field-type">string[]</span></div><div class="field-description">下一次预览创建选用的材料引用列表。没有选过时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings</code></span><span class="field-type">object[]</span></div><div class="field-description">草稿里的录音概况。没有录音时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings[].uploadRef</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings[].recordingRef</code></span><span class="field-type">string</span></div><div class="field-description">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings[].filename</code></span><span class="field-type">string</span></div><div class="field-description">文件名（长度 1～256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings[].stage</code></span><span class="field-type">string</span></div><div class="field-description">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].recordings[].duplicate</code></span><span class="field-type">bool</span></div><div class="field-description">是否与草稿里已有的录音内容重复</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].nextAction</code></span><span class="field-type">string</span></div><div class="field-description">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音 / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].updatedAt</code></span><span class="field-type">string</span></div><div class="field-description">草稿最近一次变更的时间，RFC 3339 格式（UTC）。同名草稿靠它区分</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span></div><div class="field-description">当前页码（最小 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span></div><div class="field-description">每页条数（取值 1～100）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>total</code></span><span class="field-type">int</span></div><div class="field-description">草稿总数，由上游给出，用来判断还有没有下一页（最小 0）</div></div>
</div>

### 错误码

无

### 业务说明

- 有多份草稿时把列表交给用户选，用名称和 `updatedAt` 帮用户辨认，不要自动选第一份。
- `total` 大于 `page × pageSize` 时还有下一页。
