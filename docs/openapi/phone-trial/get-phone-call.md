---
layout: openapi
title: 查询通话结果
api_method: GET
api_path: /api/v1/phone-calls/{phoneCallRef}
api_summary: 查询通话结果
api_request: |
  curl "$BASE/api/v1/phone-calls/pc_0123456789abcdef0?waitSeconds=25" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "state": "succeeded",
      "phase": "result_ready",
      "call": {
        "support": {
          "callRef": "pc_0123456789abcdef0",
          "clueId": "880000000000001"
        }
      },
      "result": {
        "answerMainStatusText": "已接通",
        "answerStatusText": "已接通",
        "call": {
          "callMakeAtStr": "2026-12-06 18:00:05",
          "callAnswerAtStr": "2026-12-06 18:00:12",
          "callHangupAtStr": "2026-12-06 18:01:35",
          "durationText": "1分23秒",
          "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。",
          "recordUrl": "https://example.invalid/records/880000000000001.mp3",
          "transcript": [
            {
              "role": "assistant",
              "text": "您好，我是呼波特的产品体验官丹丹。"
            },
            {
              "role": "user",
              "text": "你好，你们的产品能做什么？"
            }
          ]
        }
      }
    }
  }
---


# 查询通话结果

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-calls/{phoneCallRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览电话试拨。只能查自己发起的电话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一通已发起电话的进展和最终结果，支持长轮询。结果包含接通状态、通话摘要、录音地址和对话文本。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="create-phone-trial.html">提交电话试拨</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">直接发起拨号时提供 <code>call.support.callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="verify-phone-trial.html">验证并拨号</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">验证后发起拨号时提供 <code>call.support.callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../web-call/preview-web-call.html">预览网页通话</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>fallback.via</code> 为 <code>web</code> 时，用 <code>fallback.agent</code> 改走网页通话</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/phone-calls/pc_0123456789abcdef0?waitSeconds=25" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "phase": "result_ready",
    "call": {
      "support": {
        "callRef": "pc_0123456789abcdef0",
        "clueId": "880000000000001"
      }
    },
    "result": {
      "answerMainStatusText": "已接通",
      "answerStatusText": "已接通",
      "call": {
        "callMakeAtStr": "2026-12-06 18:00:05",
        "callAnswerAtStr": "2026-12-06 18:00:12",
        "callHangupAtStr": "2026-12-06 18:01:35",
        "durationText": "1分23秒",
        "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。",
        "recordUrl": "https://example.invalid/records/880000000000001.mp3",
        "transcript": [
          {
            "role": "assistant",
            "text": "您好，我是呼波特的产品体验官丹丹。"
          },
          {
            "role": "user",
            "text": "你好，你们的产品能做什么？"
          }
        ]
      }
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>phoneCallRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">通话引用，即 提交电话试拨 / 验证并拨号 响应里的 <code>call.support.callRef</code>（长度 3～128，格式 <code>^[A-Za-z0-9_-]{3,128}$</code>）</div></div>
</div>

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>waitSeconds</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">长轮询的最长等待秒数。结果未出时服务端挂起请求，出结果或到时间后返回；传 0 立即返回（取值 0～25，默认 25）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result</code></span><span class="field-type">object</span></div><div class="field-description">最终结果。仅 <code>result_ready</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.answerMainStatusText</code></span><span class="field-type">string</span></div><div class="field-description">接通情况的大类，交付平台给出的展示文本，如“已接通”，直接展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.answerStatusText</code></span><span class="field-type">string</span></div><div class="field-description">接通情况的细分说明，交付平台给出的展示文本，直接展示给用户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call</code></span><span class="field-type">object</span></div><div class="field-description">最近一次接通的通话详情。仅电话接通过时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.callMakeAtStr</code></span><span class="field-type">string</span></div><div class="field-description">拨出时间，交付平台给出的展示文本，格式 YYYY-MM-DD HH:mm:ss</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.callAnswerAtStr</code></span><span class="field-type">string</span></div><div class="field-description">接听时间，格式同上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.callHangupAtStr</code></span><span class="field-type">string</span></div><div class="field-description">挂断时间，格式同上</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.durationText</code></span><span class="field-type">string</span></div><div class="field-description">通话时长的展示文本，如“57秒”“1分0秒”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.summary</code></span><span class="field-type">string</span></div><div class="field-description">通话摘要，由数字员工生成</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.recordUrl</code></span><span class="field-type">string</span></div><div class="field-description">通话录音的地址，可直接播放</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.transcript</code></span><span class="field-type">object[]</span></div><div class="field-description">对话文本，按说话顺序排列</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.transcript[].role</code></span><span class="field-type">string</span></div><div class="field-description">说话方。<code>assistant</code> 数字员工 / <code>user</code> 接电话的人</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>result.call.transcript[].text</code></span><span class="field-type">string</span></div><div class="field-description">这句话的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call</code></span><span class="field-type">object</span></div><div class="field-description">通话句柄，查得到这通电话时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support</code></span><span class="field-type">object</span></div><div class="field-description">查询和排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.callRef</code></span><span class="field-type">string</span></div><div class="field-description">[A-Za-z0-9_-]{17})$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>call.support.clueId</code></span><span class="field-type">string</span></div><div class="field-description">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fallback</code></span><span class="field-type">object</span></div><div class="field-description">电话没打通时的后续建议。仅最终结果是未接通，或这通电话没有拨出时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fallback.via</code></span><span class="field-type">string</span></div><div class="field-description">建议的方式。<code>web</code> 改用网页通话体验同一个数字员工 / <code>retry_later</code> 稍后再试（自己名下的数字员工不支持网页通话时）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>fallback.agent</code></span><span class="field-type">string</span></div><div class="field-description">改用网页通话时使用的数字员工引用，仅 <code>via</code> 为 <code>web</code> 时返回（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 错误码

无

### 业务说明

- 推荐做法：`waitSeconds` 用默认的 25，`phase` 为 `calling` 就立刻再发一次，直到拿到其他阶段。HTTP 客户端的超时要大于 25 秒。
- 结果由交付平台在通话结束后推送给服务端，服务端不会主动去查。轮询频率不影响结果到达的快慢。
- 通话记录保留 24 小时，过期后查询返回 `no_record`。
- 查不到的引用和别人的引用都返回 `no_record`，不区分，避免泄露引用是否存在。
- 未接通时的响应片段：

  ```json
  {
    "state": "succeeded",
    "phase": "result_ready",
    "result": {"answerMainStatusText": "未接通", "answerStatusText": "未接通"},
    "fallback": {"via": "web", "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"}
  }
  ```
