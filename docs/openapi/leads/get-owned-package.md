---
layout: openapi
title: 查询线索包详情
api_method: GET
api_path: /api/v1/packages/{packageRef}
api_summary: 查询线索包详情
api_request: |
  curl "$BASE/api/v1/packages/pkg_0123456789abcdef" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "packageRef": "pkg_0123456789abcdef",
      "agentId": "3001",
      "labelId": "501",
      "name": "2026-12-06 10:00:00-线索",
      "uploadDate": "2026-12-06",
      "status": "已暂停",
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
  }
---


# 查询线索包详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。必须与取得 <code>packageRef</code> 时是同一次登录授权、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">读取单个线索包的最新状态和累计拨打数据。每次调用都会重新校验归属并向交付平台取最新数据。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-owned-packages.html">查询线索包列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>packageRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-owned-package.html">提交线索包启停</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交暂停或恢复后，用本接口确认线索包的状态是否已经变化</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/packages/pkg_0123456789abcdef" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "packageRef": "pkg_0123456789abcdef",
    "agentId": "3001",
    "labelId": "501",
    "name": "2026-12-06 10:00:00-线索",
    "uploadDate": "2026-12-06",
    "status": "已暂停",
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
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">线索包引用，即 查询线索包列表 响应里的 <code>items[].packageRef</code>（长度 6～2048，格式 <code>^pkg(?:1)?_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span></div><div class="field-description">线索包引用，同请求路径里的 <code>packageRef</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentId</code></span><span class="field-type">string</span></div><div class="field-description">所属数字员工在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>labelId</code></span><span class="field-type">string</span></div><div class="field-description">线索包在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">线索包名称，交付平台给出的文本，只用于展示</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>uploadDate</code></span><span class="field-type">string</span></div><div class="field-description">上传日期，交付平台给出的文本</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">线索包状态，交付平台给出的中文文本，直接展示给用户。目前见到的取值有“进行中”“排队中”“已暂停”“已达标”“已完成”，以后可能出现新的取值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>totalCount</code></span><span class="field-type">int64</span></div><div class="field-description">线索总数。交付平台没有给出时为 null，下同</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>finishedCount</code></span><span class="field-type">int64</span></div><div class="field-description">已处理完的线索数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>progressPercent</code></span><span class="field-type">float64</span></div><div class="field-description">完成进度的百分比，即已处理完的线索数占总数的比例。不是接通率</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>calledCount</code></span><span class="field-type">int64</span></div><div class="field-description">已拨打的通次（同一线索多次拨打会重复计数）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>answerCount</code></span><span class="field-type">int64</span></div><div class="field-description">接通通次（同一线索多次接通会重复计数）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>callClueCount</code></span><span class="field-type">int64</span></div><div class="field-description">已拨打的线索数，按 clue_id 去重</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>clueConnectCount</code></span><span class="field-type">int64</span></div><div class="field-description">接通的线索数，按 clue_id 去重</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>intentCount</code></span><span class="field-type">int64</span></div><div class="field-description">有意向的线索数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>trunkFee</code></span><span class="field-type">float64</span></div><div class="field-description">线路费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>computerFee</code></span><span class="field-type">float64</span></div><div class="field-description">算力费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>effectFee</code></span><span class="field-type">float64</span></div><div class="field-description">效果费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>smsFee</code></span><span class="field-type">float64</span></div><div class="field-description">短信费用</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>totalFee</code></span><span class="field-type">float64</span></div><div class="field-description">费用合计</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>metricBasis</code></span><span class="field-type">string</span></div><div class="field-description">以上数字的统计口径，固定为 <code>package_cumulative</code>，表示这个线索包自上传以来的累计值</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>feeUnit</code></span><span class="field-type">string</span></div><div class="field-description">费用的币种，固定为 <code>CNY</code> 人民币元</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">object</span></div><div class="field-description">排查用的标识</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support.packageId</code></span><span class="field-type">string</span></div><div class="field-description">线索包在交付平台的 ID，同 <code>labelId</code>，排查问题时提供给客服或研发</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PACKAGE_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个线索包，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">在 <code>packageRef</code> 签发时的日期范围内已经找不到这个线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_REFERENCE_CONTEXT_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包不属于当前账号，无权操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>packageRef</code> 不是当前这次登录授权、这个用户、这个企业下签发的。重新调 查询线索包列表 取新的引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包所属的数字员工已不在当前账号名下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">线索包列表刚刚发生了变化，请重新查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端向交付平台分页读取期间线索包列表发生了变化。稍后重新查询</span></div></div></div>
</div>

### 业务说明

- 响应结构与 查询线索包列表 的 `items[]` 单项相同。
- `packageRef` 本身不是凭证，知道引用不等于有权限：每次调用都按当前令牌重新校验数字员工的归属。
