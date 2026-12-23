---
layout: openapi
title: 切换当前企业
api_method: POST
api_path: /api/v1/enterprises/current
api_summary: 切换当前企业
api_request: |
  curl -X POST "$BASE/api/v1/enterprises/current" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"corpId": "2017"}'
api_response: |
  {
    "ok": true,
    "data": {
      "corpId": "2017",
      "name": "某某医疗器械",
      "switched": true,
      "say": "已切换到「某某医疗器械」。这台电脑上的 whobot（包括同时在进行的其他任务）都会改用「某某医疗器械」，不只是当前这次对话；退出后重新登录会回到登录时的企业「某某口腔」。"
    }
  }
---


# 切换当前企业

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/enterprises/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能切换到 查询可切换的企业 列出的企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">把当前授权切换到账号下的另一个企业。不需要短信验证，令牌不变，之后的请求都在新企业下执行。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-enterprises.html">查询可切换的企业</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>corpId</code>，并提供切换前要给用户看的 <code>notice</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../me/get-current-account.html">查询当前账户</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后 <code>account.corpId</code>、<code>account.corpName</code> 变为新企业</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-account-balance.html">查询账户余额</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后查到的是新企业的余额</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后 <code>scope=mine</code> 列出的是新企业名下的数字员工，原企业的 <code>agent</code> 引用在新企业里不能用</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/list-operations.html">查询操作列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作进度按企业归属，切换后只能看到新企业的操作</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/enterprises/current" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"corpId": "2017"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "corpId": "2017",
    "name": "某某医疗器械",
    "switched": true,
    "say": "已切换到「某某医疗器械」。这台电脑上的 whobot（包括同时在进行的其他任务）都会改用「某某医疗器械」，不只是当前这次对话；退出后重新登录会回到登录时的企业「某某口腔」。"
  }
}
```

### 请求参数

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>corpId</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要切换到的企业 ID，来自 查询可切换的企业 的 <code>items[].corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>corpId</code></span><span class="field-type">string</span></div><div class="field-description">切换后的当前企业 ID，同请求里的 <code>corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>name</code></span><span class="field-type">string</span></div><div class="field-description">切换后的当前企业名称（最长 256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>switched</code></span><span class="field-type">bool</span></div><div class="field-description">是否真的发生了切换。目标就是当前企业时为 false，什么都不会改</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>say</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的结果说明，原样告诉用户。切换成功时说明影响范围，以及重新登录后会回到哪个企业（长度 1～512）</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ENTERPRISE_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个企业不在你可以切换的企业里，请重新查看企业列表。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>corpId</code> 不是账号下的企业，或是个人空间。回到 查询可切换的企业 让用户重新选</span></div></div></div>
</div>

### 业务说明

- 令牌不变：已有的访问令牌、刷新令牌继续有效，刷新后仍留在切换后的企业。
- 不是永久的：退出后重新登录，回到登录时的企业。切回登录时的企业时，`say` 不再附带这句提醒。
- 幂等：目标就是当前企业时返回 `switched: false`，`say` 为“当前已经是「…」，不用切换。”，可以放心重试。切换请求失败时当前企业保持不变，直接重试即可。
- 切换不检查原企业里是否有进行中的操作，照样切换。原企业的操作进度、已拿到的确认令牌、自己名下数字员工进行中的网页通话，在新企业里都看不到、用不了，要处理需切回原企业。
