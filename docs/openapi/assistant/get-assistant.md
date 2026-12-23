---
layout: openapi
title: 查询个人助理详情
api_method: GET
api_path: /api/v1/assistants/{assistant}
api_summary: 查询个人助理详情
api_request: |
  curl "$BASE/api/v1/assistants/restaurant_booking" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "name": "restaurant_booking",
      "title": "订餐助理",
      "summary": "替你给餐厅打电话订位",
      "guide": "你是订餐助理的订位助手，先问清餐厅和订餐要求。\n\n<工具>\n调用方式：whobot restaurant_booking <工具名> --参数名 值（参数值一律按文字给）。必填参数有默认值时也要传：用户没说要换就照默认值传，不传会被要求补。要用户确认的工具先返回确认卡，用户在对话里明确同意后，运行返回的确认命令（whobot restaurant_booking <工具名> --confirm <确认编号>）。\n\n# book_table\n给餐厅打电话订位（要用户确认）\n--restaurant_name：餐厅名称（必填），文字\n--booking_request：订餐要求（必填），文字。时间、人数等\n--seating：用餐区域，文字，只能选：包间、大厅、都可以\n\n# get_booking\n查一通订位电话的结果\n--booking：订位电话（必填），文字\n</工具>",
      "tools": [
        {
          "name": "book_table",
          "summary": "给餐厅打电话订位",
          "confirm": true,
          "params": [
            {
              "name": "restaurant_name",
              "label": "餐厅名称",
              "type": "string",
              "required": true
            },
            {
              "name": "booking_request",
              "label": "订餐要求",
              "description": "时间、人数等",
              "type": "string",
              "required": true
            },
            {
              "name": "seating",
              "label": "用餐区域",
              "type": "string",
              "required": false,
              "options": [
                "包间",
                "大厅",
                "都可以"
              ]
            }
          ]
        },
        {
          "name": "get_booking",
          "summary": "查一通订位电话的结果",
          "confirm": false,
          "params": [
            {
              "name": "booking",
              "label": "订位电话",
              "type": "string",
              "required": true
            }
          ]
        }
      ],
      "agent": "agt_YmVuY2htYXJrOjk1NQ"
    }
  }
---


# 查询个人助理详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistants/{assistant}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">凭证可选。不带 <code>Authorization</code> 时按未登录读取，工具参数不带任何用户的设置。带用户令牌 <code>Authorization: Bearer &lt;access_token&gt;</code> 时需要授权范围 <code>benchmark:call</code>；令牌无效或授权范围不够会直接报错，不会退回成未登录读取。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取一个个人助理的使用指引和工具清单。带用户令牌时，工具参数的默认值是该用户自己的设置。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-assistants.html">查询个人助理列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的助理名 <code>name</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="call-assistant-tool.html">调用个人助理工具</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>tools[].name</code> 和 <code>tools[].params</code> 调用工具</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/assistants/restaurant_booking" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "name": "restaurant_booking",
    "title": "订餐助理",
    "summary": "替你给餐厅打电话订位",
    "guide": "你是订餐助理的订位助手，先问清餐厅和订餐要求。\n\n<工具>\n调用方式：whobot restaurant_booking <工具名> --参数名 值（参数值一律按文字给）。必填参数有默认值时也要传：用户没说要换就照默认值传，不传会被要求补。要用户确认的工具先返回确认卡，用户在对话里明确同意后，运行返回的确认命令（whobot restaurant_booking <工具名> --confirm <确认编号>）。\n\n# book_table\n给餐厅打电话订位（要用户确认）\n--restaurant_name：餐厅名称（必填），文字\n--booking_request：订餐要求（必填），文字。时间、人数等\n--seating：用餐区域，文字，只能选：包间、大厅、都可以\n\n# get_booking\n查一通订位电话的结果\n--booking：订位电话（必填），文字\n</工具>",
    "tools": [
      {
        "name": "book_table",
        "summary": "给餐厅打电话订位",
        "confirm": true,
        "params": [
          {
            "name": "restaurant_name",
            "label": "餐厅名称",
            "type": "string",
            "required": true
          },
          {
            "name": "booking_request",
            "label": "订餐要求",
            "description": "时间、人数等",
            "type": "string",
            "required": true
          },
          {
            "name": "seating",
            "label": "用餐区域",
            "type": "string",
            "required": false,
            "options": [
              "包间",
              "大厅",
              "都可以"
            ]
          }
        ]
      },
      {
        "name": "get_booking",
        "summary": "查一通订位电话的结果",
        "confirm": false,
        "params": [
          {
            "name": "booking",
            "label": "订位电话",
            "type": "string",
            "required": true
          }
        ]
      }
    ],
    "agent": "agt_YmVuY2htYXJrOjk1NQ"
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>assistant</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">助理名，即 查询个人助理列表 返回的 <code>items[].name</code>，如 <code>restaurant_booking</code>（最长 64，格式 <code>^[a-z][a-z0-9]*(_[a-z0-9]+)+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">助理名，同请求路径里的 <code>assistant</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>title</code></span><span class="field-type">string</span></div><div class="field-description">助理的展示名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>summary</code></span><span class="field-type">string</span></div><div class="field-description">一句话简介</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>guide</code></span><span class="field-type">string</span></div><div class="field-description">使用指引，一段给宿主里的模型读的文本。前半部分是运营在个人助理平台写的流程说明（怎么向用户介绍、要问清什么）；后半部分是服务端按工具清单生成的工具用法，包在 <code>&lt;工具&gt;</code> 和 <code>&lt;/工具&gt;</code> 之间。平台没有写流程说明时只有后半部分</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools</code></span><span class="field-type">object[]</span></div><div class="field-description">这个助理的工具清单</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].name</code></span><span class="field-type">string</span></div><div class="field-description">工具名，作为 调用个人助理工具 路径里的 <code>tool</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].summary</code></span><span class="field-type">string</span></div><div class="field-description">工具的用途说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].confirm</code></span><span class="field-type">bool</span></div><div class="field-description">是否要用户确认。<code>true</code> 时 调用个人助理工具 第一次调用只预览并返回确认卡片，用户确认后带确认令牌再调一次才执行</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params</code></span><span class="field-type">object[]</span></div><div class="field-description">工具的参数；没有参数时为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].name</code></span><span class="field-type">string</span></div><div class="field-description">参数名，作为 调用个人助理工具 请求体 <code>params</code> 里的键</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].label</code></span><span class="field-type">string</span></div><div class="field-description">参数的展示名称，向用户提问时用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].description</code></span><span class="field-type">string</span></div><div class="field-description">参数的补充说明，如填写要求。没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].type</code></span><span class="field-type">string</span></div><div class="field-description">参数值会被平台当成什么类型。<code>string</code> 文字 / <code>integer</code> 整数 / <code>boolean</code> 真假值（true 或 false）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].required</code></span><span class="field-type">bool</span></div><div class="field-description">是否必填。必填参数没传时，调用个人助理工具 返回 <code>needs_input</code> 要求补充</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].options</code></span><span class="field-type">string[]</span></div><div class="field-description">可选值，只能从中选一个。没有限制时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tools[].params[].default</code></span><span class="field-type">string</span></div><div class="field-description">默认值。带用户令牌读取时是该用户自己的设置；没有时不返回</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有这个名字的个人助理，或它在当前环境还没有选定标杆。应回到 查询个人助理列表 重新选择</span></div></div></div>
</div>

### 业务说明

- 指引和工具清单每次请求都从个人助理平台现读，不要缓存；调用工具前先取一次详情，按当时的工具名和参数调用。
- 参数有默认值不等于可以不传：必填参数即使有默认值也要传，用户没说要换就照默认值传，否则 调用个人助理工具 会返回 `needs_input`。
- 示例里的工具和参数只是样子，实际以接口返回为准。
