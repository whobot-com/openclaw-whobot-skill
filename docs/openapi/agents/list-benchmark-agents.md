---
layout: openapi
title: 查询标杆员工列表
api_method: GET
api_path: /api/v1/benchmark-agents
api_summary: 查询标杆员工列表
api_request: |
  curl "$BASE/api/v1/benchmark-agents?page=1&pageSize=20"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [],
      "page": 1,
      "pageSize": 20,
      "total": 0,
      "hasMore": false
    },
    "meta": {
      "protocol": 2
    }
  }
---


# 查询标杆员工列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/benchmark-agents</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">公开，无需登录</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">分页查询标杆员工，保留返回的员工引用用于后续操作。</div></div></div>
</div>

### 关联接口

无

### 请求示例

```bash
curl "$BASE/api/v1/benchmark-agents?page=1&pageSize=20"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [],
    "page": 1,
    "pageSize": 20,
    "total": 0,
    "hasMore": false
  },
  "meta": {
    "protocol": 2
  }
}
```

### 请求参数

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>keyword</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">员工名称关键词（最长 128）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>industry</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">行业 ID（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>industryName</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">行业完整名称，与行业 ID、关键词、场景互斥（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>scene</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">场景 ID（最长 64）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>need</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">用户原话，按需求匹配排序（最长 300）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">页码，从 1 开始（最小 1，默认 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">每页条数，最多 100（取值 1～100，默认 20）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">本页的数字员工。列表项不含 <code>trialAttributes</code>、<code>leadFields</code>、<code>media.scenes</code>，这些只在详情里返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].agent</code></span><span class="field-type">string</span></div><div class="field-description">数字员工引用，不透明，原样传给后续接口（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].kind</code></span><span class="field-type">string</span></div><div class="field-description">类别。<code>benchmark</code> 标杆数字员工 / <code>mine</code> 自己名下的数字员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].name</code></span><span class="field-type">string</span></div><div class="field-description">数字员工名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].callType</code></span><span class="field-type">string</span></div><div class="field-description">通话方向，<code>outbound</code> 外呼、<code>inbound</code> 呼入。上游给出其它取值时原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].experiencePhone</code></span><span class="field-type">string</span></div><div class="field-description">呼入类标杆的体验号码，完整展示给用户，由用户自己拨打。仅呼入类标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].industry</code></span><span class="field-type">string</span></div><div class="field-description">所属行业的名称。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].scene</code></span><span class="field-type">string</span></div><div class="field-description">适用场景的名称。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].brief</code></span><span class="field-type">string</span></div><div class="field-description">一句话简介。仅标杆返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].status</code></span><span class="field-type">string</span></div><div class="field-description">状态的展示文字。标杆固定为“上架”；自己名下的为“培训中”“工作中”“暂停中”“已完成”之一，上游给出未知状态时原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].actions</code></span><span class="field-type">object[]</span></div><div class="field-description">这个数字员工现在可以做的动作，含义和后续接口见本模块开头的表</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].actions[].name</code></span><span class="field-type">string</span></div><div class="field-description">动作名，如 <code>web_call</code>、<code>phone_call</code>、<code>create_from_benchmark</code>、<code>tune</code>、<code>leads</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].actions[].cost</code></span><span class="field-type">string</span></div><div class="field-description">是否收费。<code>free</code> 免费 / <code>paid</code> 会产生费用，具体金额以对应业务接口的确认卡片为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].support</code></span><span class="field-type">object</span></div><div class="field-description">排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].support.agentId</code></span><span class="field-type">string</span></div><div class="field-description">上游的数字员工 ID，排查问题时提供给客服或研发。业务接口一律用 <code>agent</code>，不用它</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields</code></span><span class="field-type">object[]</span></div><div class="field-description">列表里不返回，见 查询数字员工详情（兼容接口）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].useField</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].showText</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].description</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].attrType</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].isRequired</code></span><span class="field-type">bool</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].isEnum</code></span><span class="field-type">bool</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].enumValues</code></span><span class="field-type">string[]</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].leadFields[].defValue</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes</code></span><span class="field-type">object[]</span></div><div class="field-description">列表里不返回，见 查询数字员工详情（兼容接口）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes[].name</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes[].label</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes[].default</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes[].description</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trialAttributes[].options</code></span><span class="field-type">string[]</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].callCount</code></span><span class="field-type">int64</span></div><div class="field-description">标杆被体验的累计次数，公开的展示数据。仅标杆且大于 0 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media</code></span><span class="field-type">object</span></div><div class="field-description">标杆的公开展示素材。仅标杆且有素材时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.covers</code></span><span class="field-type">string[]</span></div><div class="field-description">封面图地址，只保留 https 地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.videos</code></span><span class="field-type">string[]</span></div><div class="field-description">介绍视频地址，只保留 https 地址</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes</code></span><span class="field-type">object[]</span></div><div class="field-description">列表里不返回，见 查询数字员工详情（兼容接口）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].name</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].description</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].audioUrl</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].duration</code></span><span class="field-type">int</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].lines</code></span><span class="field-type">object[]</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].lines[].role</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回。取值同 查询数字员工详情（兼容接口）：<code>agent</code> 数字员工 / <code>user</code> 客户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].lines[].text</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].lines[].start</code></span><span class="field-type">int</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].media.scenes[].lines[].end</code></span><span class="field-type">int</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].guide</code></span><span class="field-type">string</span></div><div class="field-description">列表里不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span></div><div class="field-description">本页页码</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span></div><div class="field-description">每页条数。带 <code>need</code> 且不指定 <code>industryName</code> 但一条都没匹配上时，等于返回的总条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>total</code></span><span class="field-type">int</span></div><div class="field-description">总条数。<code>benchmark</code> 是筛选后可列出的标杆总数（不含被个人助理选用的）；<code>mine</code> 以当前企业可见范围内返回的总数为准</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>hasMore</code></span><span class="field-type">bool</span></div><div class="field-description">后面是否还有下一页</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>facets</code></span><span class="field-type">object</span></div><div class="field-description">全部标杆的汇总。仅 查询标杆员工列表 且带了 <code>need</code> 或 <code>industryName</code> 时返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>facets.industries</code></span><span class="field-type">object[]</span></div><div class="field-description">各行业的标杆数量，从多到少排列</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>facets.industries[].name</code></span><span class="field-type">string</span></div><div class="field-description">行业名称</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>facets.industries[].count</code></span><span class="field-type">int</span></div><div class="field-description">该行业的标杆数量</div></div>
</div>

### 错误码

无

### 业务说明

保持筛选条件翻页；当前页为空不表示所有页都没有结果。
