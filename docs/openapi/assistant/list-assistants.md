---
layout: openapi
title: 查询个人助理列表
api_method: GET
api_path: /api/v1/assistants
api_summary: 查询个人助理列表
api_request: |
  curl "$BASE/api/v1/assistants"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "name": "restaurant_booking",
          "title": "订餐助理",
          "summary": "替你给餐厅打电话订位",
          "intents": [
            "订餐厅、订位、找餐厅",
            "取消订位"
          ]
        }
      ]
    }
  }
---


# 查询个人助理列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistants</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">不需要凭证。带了 <code>Authorization</code> 也不会被读取。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">列出现在能用的个人助理，以及每个助理的名称、简介和负责的话题。宿主据此把用户要办的事交给对应的助理。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-assistant.html">查询个人助理详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用列表项的 <code>name</code> 取该助理的使用指引和工具</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/assistants"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "name": "restaurant_booking",
        "title": "订餐助理",
        "summary": "替你给餐厅打电话订位",
        "intents": [
          "订餐厅、订位、找餐厅",
          "取消订位"
        ]
      }
    ]
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">个人助理列表，顺序由个人助理平台给出。只包含在当前环境已选定标杆的助理；一个都没有时为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].name</code></span><span class="field-type">string</span></div><div class="field-description">助理名，<code>&lt;对象&gt;_&lt;业务&gt;</code> 的小写形式，如 <code>restaurant_booking</code>。各环境相同，作为 查询个人助理详情 / 调用个人助理工具 路径里的 <code>assistant</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].title</code></span><span class="field-type">string</span></div><div class="field-description">助理的展示名称，如“订餐助理”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].summary</code></span><span class="field-type">string</span></div><div class="field-description">一句话简介，说明这个助理替用户办什么事</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].intents</code></span><span class="field-type">string[]</span></div><div class="field-description">负责的话题，一条一个话题，用的是用户平时的说法。用户要办的事和哪个助理的话题对得上，就交给哪个助理；可能为空数组</div></div>
</div>

### 错误码

无

### 业务说明

- 列表每次请求都从个人助理平台现读，平台后台改了名称、简介、话题，下一次请求就生效。调用方不要缓存。
- 个人助理平台不可用时本接口直接失败（`UPSTREAM_UNAVAILABLE`），不会返回旧数据或空列表。
- 没有对得上话题的助理时，如实告诉用户暂不支持，不要拿标杆数字员工或别的助理代替。
