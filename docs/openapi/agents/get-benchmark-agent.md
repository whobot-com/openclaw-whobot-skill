---
layout: openapi
title: 查询标杆员工详情
api_method: GET
api_path: /api/v1/benchmark-agents/{agent}
api_summary: 查询标杆员工详情
api_request: |
  curl "$BASE/api/v1/benchmark-agents/agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
api_response: |
  {
    "ok": true,
    "data": {
      "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
      "name": "示例员工",
      "kind": "benchmark",
      "status": "上架",
      "callType": "outbound",
      "actions": []
    },
    "meta": {
      "protocol": 2
    }
  }
---


# 查询标杆员工详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/benchmark-agents/{agent}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">公开，无需登录</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">获取标杆员工的详情和可执行操作。</div></div></div>
</div>

### 关联接口

无

### 请求示例

```bash
curl "$BASE/api/v1/benchmark-agents/agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "name": "示例员工",
    "kind": "benchmark",
    "status": "上架",
    "callType": "outbound",
    "actions": []
  },
  "meta": {
    "protocol": 2
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">来自相应列表的完整员工引用，不自行拼接（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用，同请求路径里的 <code>agent</code>（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>kind</code></span><span class="field-type">string</span></div><div class="field-description">类别。<code>benchmark</code> 标杆数字员工 / <code>mine</code> 自己名下的数字员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callType</code></span><span class="field-type">string</span></div><div class="field-description">通话方向，<code>outbound</code> 外呼、<code>inbound</code> 呼入。上游给出其它取值时原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>experiencePhone</code></span><span class="field-type">string</span></div><div class="field-description">呼入类标杆的体验号码，完整展示给用户，由用户自己拨打。仅呼入类标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>industry</code></span><span class="field-type">string</span></div><div class="field-description">所属行业的名称。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>scene</code></span><span class="field-type">string</span></div><div class="field-description">适用场景的名称。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>brief</code></span><span class="field-type">string</span></div><div class="field-description">一句话简介。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">状态的展示文字。标杆固定为“上架”；自己名下的为“培训中”“工作中”“暂停中”“已完成”之一，上游给出未知状态时原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions</code></span><span class="field-type">object[]</span></div><div class="field-description">这个数字员工现在可以做的动作，含义和后续接口见本模块开头的表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].name</code></span><span class="field-type">string</span></div><div class="field-description">动作名，如 <code>web_call</code>、<code>phone_call</code>、<code>create_from_benchmark</code>、<code>tune</code>、<code>leads</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>actions[].cost</code></span><span class="field-type">string</span></div><div class="field-description">是否收费。<code>free</code> 免费 / <code>paid</code> 会产生费用，具体金额以对应业务接口的确认卡片为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">object</span></div><div class="field-description">排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support.agentId</code></span><span class="field-type">string</span></div><div class="field-description">上游的数字员工 ID，排查问题时提供给客服或研发。业务接口一律用 <code>agent</code>，不用它</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields</code></span><span class="field-type">object[]</span></div><div class="field-description">上传线索时可以填写的业务字段。仅自己名下、不在培训中的数字员工返回，没有业务字段时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].useField</code></span><span class="field-type">string</span></div><div class="field-description">字段在 JSON 上传里的键名（<code>clues[]</code> 里的属性键）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].showText</code></span><span class="field-type">string</span></div><div class="field-description">字段的展示名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].description</code></span><span class="field-type">string</span></div><div class="field-description">字段说明，目前为“Excel 列名”加该字段在表格里的列名</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].attrType</code></span><span class="field-type">string</span></div><div class="field-description">字段值的类型：<code>string</code>、<code>int</code>（整数字符串）或 <code>date</code>（<code>YYYY-MM-DD HH:mm:ss</code>，北京时间）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].isRequired</code></span><span class="field-type">bool</span></div><div class="field-description">是否必填（有 <code>defValue</code> 时留空会用默认值）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].isEnum</code></span><span class="field-type">bool</span></div><div class="field-description">是否只能从 <code>enumValues</code> 里选值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].enumValues</code></span><span class="field-type">string[]</span></div><div class="field-description">可选取值列表。仅 <code>isEnum</code> 为 true 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>leadFields[].defValue</code></span><span class="field-type">string</span></div><div class="field-description">留空时使用的默认值，没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes</code></span><span class="field-type">object[]</span></div><div class="field-description">试拨或网页通话前要和用户确认的业务属性（如客户称呼）。数字员工没有业务属性时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes[].name</code></span><span class="field-type">string</span></div><div class="field-description">属性名，提交试拨或网页通话时作为业务属性的键</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes[].label</code></span><span class="field-type">string</span></div><div class="field-description">属性的展示名称，用它向用户提问</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes[].default</code></span><span class="field-type">string</span></div><div class="field-description">建议值，用户可以改。没有时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes[].description</code></span><span class="field-type">string</span></div><div class="field-description">怎样向用户询问这个属性的提示。仅标杆且上游给出时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trialAttributes[].options</code></span><span class="field-type">string[]</span></div><div class="field-description">只允许从中选择的取值。当前不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callCount</code></span><span class="field-type">int64</span></div><div class="field-description">详情里不返回，见 查询数字员工列表（兼容接口）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media</code></span><span class="field-type">object</span></div><div class="field-description">标杆的公开展示素材。仅标杆且有素材时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.covers</code></span><span class="field-type">string[]</span></div><div class="field-description">封面图地址，只保留 https 地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.videos</code></span><span class="field-type">string[]</span></div><div class="field-description">介绍视频地址，只保留 https 地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes</code></span><span class="field-type">object[]</span></div><div class="field-description">示例通话录音，每项是一个示例场景</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].name</code></span><span class="field-type">string</span></div><div class="field-description">示例场景的名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].description</code></span><span class="field-type">string</span></div><div class="field-description">示例场景的说明</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].audioUrl</code></span><span class="field-type">string</span></div><div class="field-description">录音地址，可直接播放</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].duration</code></span><span class="field-type">int</span></div><div class="field-description">录音时长，单位秒</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].lines</code></span><span class="field-type">object[]</span></div><div class="field-description">录音对应的对话文本，按时间顺序排列</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].lines[].role</code></span><span class="field-type">string</span></div><div class="field-description">说话方。<code>agent</code> 数字员工 / <code>user</code> 客户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].lines[].text</code></span><span class="field-type">string</span></div><div class="field-description">这句话的内容</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].lines[].start</code></span><span class="field-type">int</span></div><div class="field-description">这句话在录音里的开始时间，单位秒；未知时为 -1</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>media.scenes[].lines[].end</code></span><span class="field-type">int</span></div><div class="field-description">这句话在录音里的结束时间，单位秒；未知时为 -1</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>guide</code></span><span class="field-type">string</span></div><div class="field-description">个人助理的流程说明。本接口当前不返回，个人助理的流程说明从 查询个人助理详情 取</div></div>
</div>

### 错误码

无

### 业务说明

只按当前详情返回的操作判断可用能力。
