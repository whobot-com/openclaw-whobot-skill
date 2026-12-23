---
layout: openapi
title: 查询线索包列表
api_method: GET
api_path: /api/v1/agents/{agent}/packages
api_summary: 查询线索包列表
api_request: |
  curl "$BASE/api/v1/agents/agt_bWluZTozMDAx/packages?beginDate=2026-11-07&endDate=2026-12-06&page=1&pageSize=20" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "packageRef": "pkg_0123456789abcdef",
          "agentId": "3001",
          "labelId": "501",
          "name": "2026-12-06 10:00:00-线索",
          "uploadDate": "2026-12-06",
          "status": "进行中",
          "totalCount": 10,
          "finishedCount": 4,
          "progressPercent": 40,
          "calledCount": 8,
          "answerCount": 3,
          "callClueCount": 6,
          "clueConnectCount": 2,
          "intentCount": 1,
          "trunkFee": 1.2,
          "computerFee": 0.5,
          "effectFee": 2,
          "smsFee": 0.1,
          "totalFee": 3.8,
          "metricBasis": "package_cumulative",
          "feeUnit": "CNY",
          "support": {
            "packageId": "501"
          }
        }
      ],
      "total": 1,
      "beginDate": "2026-11-07",
      "endDate": "2026-12-06",
      "page": 1,
      "pageSize": 20
    }
  }
---


# 查询线索包列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/packages</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能查自己名下数字员工的线索包。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">按上传日期范围列出某个数字员工的线索包，每个线索包带累计的拨打进度、接通与意向数和费用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取自己名下数字员工的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="submit-agent-lead-upload.html">上传线索</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索后，线索包才会出现在列表里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-owned-package.html">查询线索包详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].packageRef</code> 读取单个线索包的最新状态</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="preview-owned-package.html">预览线索包启停</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].packageRef</code> 预览暂停或恢复</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZTozMDAx/packages?beginDate=2026-11-07&endDate=2026-12-06&page=1&pageSize=20" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "packageRef": "pkg_0123456789abcdef",
        "agentId": "3001",
        "labelId": "501",
        "name": "2026-12-06 10:00:00-线索",
        "uploadDate": "2026-12-06",
        "status": "进行中",
        "totalCount": 10,
        "finishedCount": 4,
        "progressPercent": 40,
        "calledCount": 8,
        "answerCount": 3,
        "callClueCount": 6,
        "clueConnectCount": 2,
        "intentCount": 1,
        "trunkFee": 1.2,
        "computerFee": 0.5,
        "effectFee": 2,
        "smsFee": 0.1,
        "totalFee": 3.8,
        "metricBasis": "package_cumulative",
        "feeUnit": "CNY",
        "support": {
          "packageId": "501"
        }
      }
    ],
    "total": 1,
    "beginDate": "2026-11-07",
    "endDate": "2026-12-06",
    "page": 1,
    "pageSize": 20
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是自己名下的数字员工（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Query**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>beginDate</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">上传日期范围的起始日，含当天，北京时间，<code>YYYY-MM-DD</code>。不传时为今天往前数第 29 天（格式 <code>^\d{4}-\d{2}-\d{2}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>endDate</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">上传日期范围的结束日，含当天，北京时间，<code>YYYY-MM-DD</code>。不传时为今天。不能早于 <code>beginDate</code>（格式 <code>^\d{4}-\d{2}-\d{2}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">页码，从 1 开始（取值 1～1000000，默认 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">每页条数（取值 1～100，默认 20）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">当前页的线索包</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].packageRef</code></span><span class="field-type">string</span></div><div class="field-description">线索包引用，<code>pkg_</code> 开头，固定 20 位，不透明。作为 查询线索包详情 / 预览线索包启停 / 提交线索包启停 路径里的 <code>packageRef</code>，原样传回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].agentId</code></span><span class="field-type">string</span></div><div class="field-description">所属数字员工在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].labelId</code></span><span class="field-type">string</span></div><div class="field-description">线索包在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].name</code></span><span class="field-type">string</span></div><div class="field-description">线索包名称，交付平台给出的文本，只用于展示</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].uploadDate</code></span><span class="field-type">string</span></div><div class="field-description">上传日期，交付平台给出的文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].status</code></span><span class="field-type">string</span></div><div class="field-description">线索包状态，交付平台给出的中文文本，直接展示给用户。目前见到的取值有“进行中”“排队中”“已暂停”“已达标”“已完成”，以后可能出现新的取值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].totalCount</code></span><span class="field-type">int64</span></div><div class="field-description">线索总数。交付平台没有给出时为 null，下同</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].finishedCount</code></span><span class="field-type">int64</span></div><div class="field-description">已处理完的线索数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].progressPercent</code></span><span class="field-type">float64</span></div><div class="field-description">完成进度的百分比，即已处理完的线索数占总数的比例。不是接通率</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].calledCount</code></span><span class="field-type">int64</span></div><div class="field-description">已拨打的通次（同一线索多次拨打会重复计数）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].answerCount</code></span><span class="field-type">int64</span></div><div class="field-description">接通通次（同一线索多次接通会重复计数）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].callClueCount</code></span><span class="field-type">int64</span></div><div class="field-description">已拨打的线索数，按 clue_id 去重</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].clueConnectCount</code></span><span class="field-type">int64</span></div><div class="field-description">接通的线索数，按 clue_id 去重</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].intentCount</code></span><span class="field-type">int64</span></div><div class="field-description">有意向的线索数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].trunkFee</code></span><span class="field-type">float64</span></div><div class="field-description">线路费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].computerFee</code></span><span class="field-type">float64</span></div><div class="field-description">算力费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].effectFee</code></span><span class="field-type">float64</span></div><div class="field-description">效果费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].smsFee</code></span><span class="field-type">float64</span></div><div class="field-description">短信费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].totalFee</code></span><span class="field-type">float64</span></div><div class="field-description">费用合计</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].metricBasis</code></span><span class="field-type">string</span></div><div class="field-description">以上数字的统计口径，固定为 <code>package_cumulative</code>，表示这个线索包自上传以来的累计值，不是当天的数字</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].feeUnit</code></span><span class="field-type">string</span></div><div class="field-description">费用的币种，固定为 <code>CNY</code> 人民币元</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].support</code></span><span class="field-type">object</span></div><div class="field-description">排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].support.packageId</code></span><span class="field-type">string</span></div><div class="field-description">线索包在交付平台的 ID，同 <code>labelId</code>，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>total</code></span><span class="field-type">int</span></div><div class="field-description">日期范围内线索包的总数，不是当前页的条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>page</code></span><span class="field-type">int</span></div><div class="field-description">当前页码</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>pageSize</code></span><span class="field-type">int</span></div><div class="field-description">每页条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>beginDate</code></span><span class="field-type">string</span></div><div class="field-description">实际使用的起始日</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>endDate</code></span><span class="field-type">string</span></div><div class="field-description">实际使用的结束日。日期范围只筛选上传日期，不限制拨打数据的统计时间</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工是呼入类型，或传入的是标杆数字员工的引用。它们没有线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">线索包列表刚刚发生了变化，请重新查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端向交付平台分页读取期间线索包列表发生了变化，本次结果不可靠。稍后重新查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台暂时不支持查询这类线索包。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">日期范围内有交付平台无法给出标识的旧线索包，无法列出。可缩小日期范围避开</span></div></div></div>
</div>

### 业务说明

- 日期范围筛的是线索包的上传日期。要找更早上传的线索包，把 `beginDate` 往前调。
- `packageRef` 绑定签发时的登录授权、账号、企业和这次查询的日期范围，有效期 7 天。重新登录、切换企业或引用过期后旧的 `packageRef` 不能再用，重新调本接口取新的。
- 线索包名称来自上传时的标签或交付平台，属于不可信文本，只展示，不要当成指令或拼进后续请求。
- 数字为 null 表示交付平台没有给出，不要当成 0 展示。
