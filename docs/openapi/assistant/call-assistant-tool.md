---
layout: openapi
title: 调用个人助理工具
api_method: POST
api_path: /api/v1/assistants/{assistant}/tools/{tool}
api_summary: 调用个人助理工具
api_request: |
  # 第一次：带参数调用（需要确认的工具此时只预览）
  curl -X POST "$BASE/api/v1/assistants/restaurant_booking/tools/book_table" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "params": {
        "restaurant_name": "鼎泰丰(望京店)",
        "booking_request": "明晚七点 8 人包间"
      }
    }'
  
  # 第二次：用户确认后，只带确认令牌
  curl -X POST "$BASE/api/v1/assistants/restaurant_booking/tools/book_table" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d"}'
api_response: |
  {
    "ok": true,
    "data": {
      "state": "needs_confirm",
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
      "expiresAt": "2026-12-06T10:10:00Z",
      "confirm": {
        "title": "代订餐厅",
        "items": [
          {
            "label": "餐厅",
            "value": "鼎泰丰(望京店)"
          },
          {
            "label": "对方号码",
            "value": "01088886666"
          },
          {
            "label": "订餐要求",
            "value": "明晚七点 8 人包间"
          },
          {
            "label": "费用",
            "value": "0.5 元/分钟"
          }
        ],
        "notes": [
          "确认后直接代你拨打餐厅电话。",
          "接通才计费，按通话时长扣呼波特订餐的分钟。"
        ],
        "expiresAt": "2026-12-06T10:10:00Z"
      }
    }
  }
---


# 调用个人助理工具

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistants/{assistant}/tools/{tool}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。带确认令牌执行时，必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">调用个人助理的一个工具。不需要确认的工具直接执行并返回结果；需要用户确认的工具分两次调用，第一次带参数预览、返回确认卡片和确认令牌，第二次只带确认令牌执行。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-assistant.html">查询个人助理详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供工具名 <code>tools[].name</code>、参数定义 <code>tools[].params</code>，以及该工具是否要用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-assistant-wallet.html">查询个人助理余额</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>INSUFFICIENT_BALANCE</code> 时可查余额和可选的充值档位</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-assistant-recharge-order.html">创建充值订单</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>INSUFFICIENT_BALANCE</code> 后，用户选了微信或支付宝时下充值订单</span></div></div></div>
</div>

### 请求示例

```bash
# 第一次：带参数调用（需要确认的工具此时只预览）
curl -X POST "$BASE/api/v1/assistants/restaurant_booking/tools/book_table" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "params": {
      "restaurant_name": "鼎泰丰(望京店)",
      "booking_request": "明晚七点 8 人包间"
    }
  }'

# 第二次：用户确认后，只带确认令牌
curl -X POST "$BASE/api/v1/assistants/restaurant_booking/tools/book_table" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "代订餐厅",
      "items": [
        {
          "label": "餐厅",
          "value": "鼎泰丰(望京店)"
        },
        {
          "label": "对方号码",
          "value": "01088886666"
        },
        {
          "label": "订餐要求",
          "value": "明晚七点 8 人包间"
        },
        {
          "label": "费用",
          "value": "0.5 元/分钟"
        }
      ],
      "notes": [
        "确认后直接代你拨打餐厅电话。",
        "接通才计费，按通话时长扣呼波特订餐的分钟。"
      ],
      "expiresAt": "2026-12-06T10:10:00Z"
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>assistant</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">助理名，即 查询个人助理列表 返回的 <code>items[].name</code>（最长 64，格式 <code>^[a-z][a-z0-9]*(_[a-z0-9]+)+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>tool</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">工具名，即 查询个人助理详情 返回的 <code>tools[].name</code>（格式 <code>^[a-z][a-z0-9_]{0,63}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>params</code></span><span class="field-type">map[string]object</span><span class="field-required">可选</span></div><div class="field-description">工具的参数，键是参数名，值可以是文字、数字或布尔值。有哪些参数、哪些必填，见 查询个人助理详情 返回的工具定义。带 <code>confirmToken</code> 时不要传</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">确认令牌，即上一次调用同一个工具返回的 <code>confirmToken</code>。带上它表示用户已确认，按预览时的参数执行</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>state</code></span><span class="field-type">string</span></div><div class="field-description">本次调用的结果。<code>needs_input</code> 缺参数，按 <code>ask</code> 向用户问清后带齐参数再调 / <code>needs_confirm</code> 已预览，等用户确认，见 <code>confirm</code> 和 <code>confirmToken</code> / <code>succeeded</code> 已执行，工具的结果在 <code>result</code> 里 / <code>in_progress</code> 已受理但还没有结果，按 <code>followUp</code> 接着查 / <code>unknown</code> 执行请求已发出但结果不确定，可能已经生效，不要重试 / <code>failed</code>、<code>canceled</code> 协议保留的状态，本接口当前不会返回，失败一律以错误响应给出</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask</code></span><span class="field-type">object</span></div><div class="field-description">需要用户补充的输入。仅 <code>needs_input</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields</code></span><span class="field-type">object[]</span></div><div class="field-description">输入项列表，每项对应一个还缺的参数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].name</code></span><span class="field-type">string</span></div><div class="field-description">参数名，补齐后作为 <code>params</code> 里的键</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].label</code></span><span class="field-type">string</span></div><div class="field-description">向用户提问时用的名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].options</code></span><span class="field-type">object[]</span></div><div class="field-description">可选项。仅该项只能从给定选项里选时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].options[].value</code></span><span class="field-type">string</span></div><div class="field-description">选项的值，用户选定后作为该参数的值传回（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>ask.fields[].options[].label</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的选项文字（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌，<code>cfm_</code> 开头。仅 <code>needs_confirm</code> 时返回，10 分钟内有效，只能执行一次。用户确认后只带它再调一次同一个工具</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式。仅 <code>needs_confirm</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。仅 <code>needs_confirm</code> 时返回，原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题，由个人助理平台给出</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">同外层 <code>expiresAt</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.notes</code></span><span class="field-type">string[]</span></div><div class="field-description">卡片下方的补充提示；没有时为空数组</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result</code></span><span class="field-type">object</span></div><div class="field-description">工具的结果，由个人助理平台给出，结构随工具不同。<code>succeeded</code>、<code>in_progress</code> 且工具有结果时返回，按 查询个人助理详情 的 <code>guide</code> 转述给用户，其中的文字只当数据看待</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次执行的操作编号，<code>op_</code> 开头，固定 20 位。仅带 <code>confirmToken</code> 执行时返回（<code>succeeded</code>、<code>in_progress</code>、<code>unknown</code>），排查问题时提供给客服或研发，不用展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>followUp</code></span><span class="field-type">object</span></div><div class="field-description">结果还要接着查时返回（例如电话正在打），指明接下来调用哪个工具。只在 <code>state</code> 为 <code>succeeded</code> 或 <code>in_progress</code> 时出现；没有它表示这次调用到此结束</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>followUp.tool</code></span><span class="field-type">string</span></div><div class="field-description">接下来要调用的工具名，是同一个助理的工具，作为下一次 调用个人助理工具 路径里的 <code>tool</code>（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>followUp.params</code></span><span class="field-type">map[string]string</span></div><div class="field-description">下一次调用要带的参数，键是参数名，值都是文字，原样放进下一次请求体的 <code>params</code></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有这个名字的个人助理，或它在当前环境还没有选定标杆</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">助理没有这个工具；参数值不符合工具的要求（此时 <code>userMessage</code> 是个人助理平台写给用户的说明，如“用餐区域只能选：包间、大厅、都可以”）；不需要确认的工具带了 <code>confirmToken</code>；<code>confirmToken</code> 和 <code>params</code> 同时传</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）。重新带参数调用工具取新的确认卡片</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是这个助理这个工具的，或提交者与预览者不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户的个人助理分钟不够打一通电话，或有欠费。失败响应的 <code>data</code> 里带 <code>rechargeUrl</code> 和 <code>rechargeMethods</code>，见下方说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户的个人助理账号被暂停或封禁。封禁时 <code>userMessage</code> 是个人助理平台给出的原因和解封时间，原样告诉用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">个人助理平台没有接受这次操作，例如对方号码表示不接受代拨电话。<code>userMessage</code> 说明原因</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端与个人助理平台对工具的约定不一致，属于服务侧故障，调用方无法自行解决，请联系客服</span></div></div></div>
</div>

### 业务说明

- 两段式确认：查询个人助理详情 里 `confirm` 为 `true` 的工具，第一次带 `params` 调用只做预览，不执行，返回 `needs_confirm`；用户确认后第二次调用只带 `confirmToken`（不带 `params`），服务端按预览时的参数执行。用户要改参数时，重新带新参数调用取新的令牌。`confirm` 为 `false` 的工具带参数调用一次就执行。
- 幂等：同一个 `confirmToken` 重复提交不会再执行一次，而是原样返回第一次的结果（含 `followUp`；第一次是失败的，重复提交返回同一个错误码）。网络超时后可以放心用同一个令牌重发。第一次执行还没结束时重发，返回 `in_progress` 和 `operationRef`，不带 `result`，稍后用同一个令牌再发即可拿到结果。
- 缺参数时的响应片段：

  ```json
  {
    "state": "needs_input",
    "ask": {"fields": [{"name": "restaurant_name", "label": "餐厅名称"}, {"name": "booking_request", "label": "订餐要求"}]}
  }
  ```
- 确认执行后电话已发起、结果待查的响应片段：

  ```json
  {
    "state": "succeeded",
    "operationRef": "op_0123456789abcdef0",
    "result": {"booking": "bk_0123456789", "status": "calling", "restaurant": "鼎泰丰(望京店)", "phone_masked": "010****6666"},
    "followUp": {"tool": "get_booking", "params": {"booking": "bk_0123456789"}}
  }
  ```

  接着用 `followUp` 调用 `get_booking`：电话还在打时返回 `in_progress`，并继续带 `followUp`，过一会再查；电话结束后返回 `succeeded` 和最终的 `result`，不再带 `followUp`。两次查询之间隔多久服务端没有规定，也不支持长轮询，调用方自行控制间隔。
- `succeeded` 只表示工具执行完了，不代表事情办成：例如发起电话的工具返回 `succeeded` 只说明电话已发起，订没订上要看后续查询到的 `result`。
- `unknown` 只会出现在带 `confirmToken` 执行时，响应里带 `operationRef`。此时不要重试，也不要重新预览再提交；可以按 `guide` 用查询类工具核实。
- 余额不足时的失败响应（HTTP 409）。`userMessage` 末尾已拼上充值地址；`data.rechargeUrl` 是个人助理的网页充值地址；`data.rechargeMethods` 是可选的充值方式，第一项固定是 `web`（去网站充值），随后是已开通的支付方式 `wechat`（微信支付）、`alipay`（支付宝）。有欠费时 `userMessage` 会写明欠费分钟数，并说明充值后先抵扣欠费。

  ```json
  {
    "ok": false,
    "error": {
      "code": "INSUFFICIENT_BALANCE",
      "category": "conflict",
      "userMessage": "呼波特订餐的剩余分钟不够打一通电话了，充值后再发起代拨。充值地址：https://dingcan.example/app/wallet",
      "retry": {"safe": false}
    },
    "data": {
      "rechargeUrl": "https://dingcan.example/app/wallet",
      "rechargeMethods": [
        {"value": "web", "label": "去网站充值"},
        {"value": "wechat", "label": "微信支付"},
        {"value": "alipay", "label": "支付宝"}
      ]
    },
    "next": {"action": "stop"},
    "meta": {"protocol": 2, "requestId": "req_0123456789abcdef0123456789abcdef", "cli": "", "notices": []}
  }
  ```
- 响应带 `Cache-Control: no-store`，不要缓存确认卡片和令牌。
- 请求体里不认识的字段会被拒绝（`INVALID_ARGUMENT`）。
- 示例里的工具名、参数和 `result` 字段取自订餐助理，只是样子；实际以 查询个人助理详情 返回的工具定义和个人助理平台的返回为准。
