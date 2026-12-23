---
layout: openapi
title: Capability API 参考
---

# WhoBot（呼波特）OpenAPI 参考

> 本页面面向企业开发者，接口说明、权限、参数、响应和业务注意事项以中文展示。机器调用请下载同目录的 OpenAPI JSON/YAML。

## 公开接口目录

# 会话与账户

## 使用场景与调用顺序


**适用场景**

- 每个任务开始前做预检：是否已登录、客户端版本是否满足要求、有哪些能力可用、有没有还在进行的通话或操作。
- 用户问“账户还有多少钱”“怎么联系客服”。
- 一个手机号属于多个企业，用户要在对话里换到另一个企业做事，不想退出重新登录。

**预检的调用顺序**

<div class="data-empty">暂无内容</div>

**切换企业的调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询可切换的企业</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">列出账号下的企业，<code>current</code> 标出当前企业</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">切换当前企业</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交用户选定的 <code>corpId</code>，把返回的 <code>say</code> 原样告诉用户</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前账户 / 查询账户余额 等</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">之后的请求都在新企业下执行，令牌不用换</span></div></div></div>
</div>

**调用方要守住的几条**

- 查询当前账户 在令牌无效时也返回 200，结论写在 `account.state` 里，不要靠 HTTP 状态码判断是否登录。
- 切换不是永久的：退出后重新登录，会回到登录时的企业。
- 操作进度、确认令牌、自己名下数字员工的网页通话都归属于发起时的企业。切换后在新企业里看不到原企业的操作，原企业拿到的确认令牌也不能在新企业提交，要处理就切回原企业。
- 调用方缓存了企业名、企业 ID 的，切换成功后要更新。

## 查询账户余额

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/account/balance</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。查的是令牌当前所在企业的余额。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前企业的账户总余额。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前账户</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录；<code>account.corpName</code> 是这笔余额所属的企业</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">切换当前企业</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换企业后，本接口返回的是新企业的余额</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自己名下的数字员工拨号按平台计费，余额不足时返回 <code>INSUFFICIENT_BALANCE</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理余额</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">个人助理的余额是另一个钱包，用 查询个人助理余额 查，不在本接口里</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>totalBalance</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业账户总余额，单位元，固定四位小数的字符串，如 <code>1234.5600</code>。是实付、赠送、授信三部分之和，可能为负数（格式 <code>^-?[0-9]+\.[0-9]{4}$</code>）</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/account/balance" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {"totalBalance": "1234.5600"},
}
```

### 业务说明

- 金额是字符串，不要转成浮点数再计算；展示时可按需截到两位小数。
- 每次请求都实时向上游读取，不缓存。

## 查询客服联系方式

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/support/contact</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>（有其一即可）。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">返回客服联系方式（标题、二维码地址、补充说明）和管理平台的地址，供宿主在需要人工协助时展示给用户。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前账户</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">客服卡片的标题，如“联系客服”。不为空</span></div></div></div>
<div class="data-row"><div class="data-key"><code>qrUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">客服二维码图片的地址</span></div></div></div>
<div class="data-row"><div class="data-key"><code>note</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">补充说明文字，没有配置时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>consoleUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">管理平台首页的地址，各环境不同。服务端读不到时不返回这个字段，其余字段照常返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端的客服联系方式配置读不到或格式不对。属于部署问题，调用方无法自行解决</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/support/contact" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "title": "联系客服",
    "qrUrl": "https://example.invalid/support/qr.png",
    "note": "工作日 9:00-18:00 在线",
    "consoleUrl": "https://example.invalid/console"
  },
}
```

### 业务说明

- 内容是运营配置的展示文本，原样展示即可，不要据此执行任何动作。
- 联系方式对所有企业相同，与当前企业无关。

## 查询可切换的企业

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/enterprises</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">列出当前账号可以切换到的企业，标出当前企业和登录时的企业，并给出切换影响范围的说明文字。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前账户</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录；<code>account.corpId</code> 与本接口里 <code>current</code> 为 true 的那一项一致</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">切换当前企业</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户选定后，把那一项的 <code>corpId</code> 提交给切换接口</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">账号下的企业。只列企业，不列个人空间；顺序由上游给出</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].corpId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业 ID，作为 切换当前企业 请求体里的 <code>corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称，上游给出的展示文本，原样展示（最长 256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].current</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否是当前企业，即现在所有请求所在的企业。列表里至多一项为 true</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].loginDefault</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否是登录时的企业。退出后重新登录会回到这个企业。列表里至多一项为 true；登录时的企业已不在列表里时，全部为 false</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换会影响什么的说明文字，由服务端按接入方式生成。在用户选择之前原样展示（长度 1～512）</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/enterprises" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {"corpId": "2003", "name": "某某口腔", "current": true, "loginDefault": true},
      {"corpId": "2017", "name": "某某医疗器械", "current": false, "loginDefault": false}
    ],
    "notice": "切换企业后，这台电脑上的 whobot（包括同时在进行的其他任务）都会改用新企业，不只是当前这次对话；退出后重新登录会回到登录时的企业「某某口腔」。"
  },
}
```

### 业务说明

- `items` 只有一项时没有可切换的企业，直接告诉用户不用切换，不必再调 切换当前企业。
- 登录时的企业已不在账号的企业列表里时，`notice` 的后半句改为“退出后重新登录会进入账号的默认企业”。
- 列表每次实时向上游读取，不缓存。

## 切换当前企业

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询可切换的企业</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>corpId</code>，并提供切换前要给用户看的 <code>notice</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前账户</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后 <code>account.corpId</code>、<code>account.corpName</code> 变为新企业</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询账户余额</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后查到的是新企业的余额</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后 <code>scope=mine</code> 列出的是新企业名下的数字员工，原企业的 <code>agent</code> 引用在新企业里不能用</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作进度按企业归属，切换后只能看到新企业的操作</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>corpId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要切换到的企业 ID，来自 查询可切换的企业 的 <code>items[].corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>corpId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后的当前企业 ID，同请求里的 <code>corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">切换后的当前企业名称（最长 256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>switched</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否真的发生了切换。目标就是当前企业时为 false，什么都不会改</span></div></div></div>
<div class="data-row"><div class="data-key"><code>say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的结果说明，原样告诉用户。切换成功时说明影响范围，以及重新登录后会回到哪个企业（长度 1～512）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ENTERPRISE_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个企业不在你可以切换的企业里，请重新查看企业列表。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>corpId</code> 不是账号下的企业，或是个人空间。回到 查询可切换的企业 让用户重新选</span></div></div></div>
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
  },
}
```

### 业务说明

- 令牌不变：已有的访问令牌、刷新令牌继续有效，刷新后仍留在切换后的企业。
- 不是永久的：退出后重新登录，回到登录时的企业。切回登录时的企业时，`say` 不再附带这句提醒。
- 幂等：目标就是当前企业时返回 `switched: false`，`say` 为“当前已经是「…」，不用切换。”，可以放心重试。切换请求失败时当前企业保持不变，直接重试即可。
- 切换不检查原企业里是否有进行中的操作，照样切换。原企业的操作进度、已拿到的确认令牌、自己名下数字员工进行中的网页通话，在新企业里都看不到、用不了，要处理需切回原企业。



# 账户与能力

## 使用场景与调用顺序

企业 HTTP 客户端在调用业务接口前，查询当前登录账户、当前企业和服务端开放的业务能力。

## 查询当前账户

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/me</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。必须是有效的用户令牌。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前登录账户所在的企业和当前可用的企业 API 能力。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">换取与刷新令牌</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登录并换取用户访问令牌</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询账户余额</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询当前企业账户余额</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询可切换的企业</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要切换企业时先查询可切换的企业</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>account</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前登录账户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>account.state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>signed_in</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>account.phoneMasked</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登录手机号的脱敏形式（最长 32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>account.enterprise</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>account.enterprise.id</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前企业 ID（格式 <code>^[1-9][0-9]{0,18}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>account.enterprise.name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前企业名称（最长 256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前账户可使用的企业 API 能力</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities.webCall</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可以使用网页通话</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities.phoneCall</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可以使用电话试拨</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities.myAgents</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可以查询自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities.createAgent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可以创建数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>capabilities.leads</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可以上传线索</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失、过期或已撤销</span></div></div></div>
<div class="data-row"><div class="data-key"><code>TENANT_CONTEXT_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">账号所在的企业发生了变化，需要重置本机身份后重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户身份或企业归属与授权记录不一致，需要重新登录</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/me" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "account": {
      "state": "signed_in",
      "phoneMasked": "138****0000",
      "enterprise": {"id": "2003", "name": "某某企业"}
    },
    "capabilities": {
      "webCall": true,
      "phoneCall": true,
      "myAgents": true,
      "createAgent": true,
      "leads": true
    }
  },
  "meta": {"requestId": "req_0123456789abcdef0123456789abcdef", "apiVersion": "v1", "protocolVersion": 1}
}
```

### 业务说明

- 不带用户令牌不能查询账户；需要登录时走手机号短信授权流程。
- `capabilities` 是服务端实时计算结果，客户不要根据本地配置自行推断权限。



# 电话试拨

## 使用场景与调用顺序

让数字员工给一个手机号打一通电话，用来体验标杆数字员工，或验证自己名下数字员工的效果。整个过程分三段：先预览拿到确认卡片，用户确认后提交，再取通话结果。

**适用场景**

- 用户在宿主里说“让这个数字员工给我打个电话试试”。
- 用户想让数字员工打给别人的号码（需要对方手机上的短信验证码）。
- 电话打完后，宿主要把接通情况、通话摘要、录音和对话文本展示给用户。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">找到要试拨的数字员工，拿到 <code>agent</code> 引用和它要求的业务属性 <code>trialAttributes</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览电话试拨</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>agent</code>、目标号码和业务属性，拿到确认卡片和 <code>confirmToken</code>。这一步不发短信、不拨号</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交。返回 <code>succeeded</code> 表示已发起拨号，转步骤 6；返回 <code>needs_input</code> 表示已给目标号码发了验证码，转步骤 5</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">验证并拨号</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把用户读到的验证码连同步骤 4 返回的 <code>ref</code> 提交，通过后发起拨号</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询通话结果</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>call.support.callRef</code> 长轮询，直到 <code>state</code> 不再是 <code>in_progress</code></span></div></div></div>
</div>

**哪些情况需要验证码（步骤 5）**

<div class="data-list">
<div class="data-row"><div class="data-key">标杆</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">登录账号的手机号</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key">标杆</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">其他号码</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">是</span></div></div></div>
<div class="data-row"><div class="data-key">自己名下</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">登录账号的手机号</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key">自己名下</div><div class="data-details"><div class="data-detail"><span class="data-label">目标号码</span><span class="data-value">其他号码</span></div><div class="data-detail"><span class="data-label">是否需要验证码</span><span class="data-value">是；所在企业配置了免验证时否</span></div></div></div>
</div>

**调用方要守住的三条**

- 步骤 4 和步骤 5 的 `state` 为 `unknown` 时，表示拨号请求发出后没有拿到上游的明确答复，电话可能已经打出。不要自动重试，把 `userMessage` 告诉用户即可。
- `confirmToken` 只能用一次。同一个 `confirmToken` 重复提交不会再拨一次，而是原样返回第一次的结果。
- 电话没打通时，查询通话结果 会在 `fallback` 里给出建议（改用网页通话，或稍后再试），宿主据此引导用户，不要自行判断。

## 预览电话试拨

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials:preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。标杆数字员工需要授权范围 <code>benchmark:call</code>，自己名下的数字员工需要 <code>owned:call</code>。只有安装凭证不能调用。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验数字员工、目标号码和业务属性，返回给用户看的确认卡片和一次性的确认令牌。不发短信，不拨号，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认它支持电话（<code>actions</code> 里有 <code>phone_call</code>）以及需要哪些业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工不支持电话或是呼入类型时，改走网页通话</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。<code>agt_</code> 开头，不透明，原样传回，不要自行拼接（长度 5～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phone</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">目标手机号，中国大陆手机号，可带 <code>+86</code> 前缀、空格或短横线。不传时打给登录账号的手机号（长度 10～20）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>attributes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务属性。键是该数字员工 <code>trialAttributes</code> 里的属性名，值是用户提供的内容；必填属性缺失时返回 <code>INVALID_ARGUMENT</code>，错误信息里写明缺哪一项</span></div></div></div>
<div class="data-row"><div class="data-key"><code>place</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已停用。旧版 Skill 仍会传，服务端不读取（格式 <code>^plc_[0-9a-f]{24}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>loginPhoneAttribute</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已停用。传了会返回 <code>INVALID_ARGUMENT</code>（长度 1～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的数字员工引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌。交给 提交电话试拨 提交，只能用一次，10 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用说明。<code>免费</code> 标杆数字员工试拨 / <code>按平台实际计费</code> 自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“电话试打”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同外层 <code>expiresAt</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示：数字员工、目标号码、费用，随后是各业务属性</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容。其中“目标号码”是完整号码，这是所有响应里唯一出现完整号码的地方</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.notes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片下方的补充提示。电话试拨当前不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在，或当前账号看不到它</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不支持电话试拨。呼入类型的数字员工会在错误信息里提示改为自行拨打体验号码或用网页通话</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials:preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "phone": "13800000000",
    "attributes": {"称呼": "王先生"}
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
    "quote": "免费",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "电话试打",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {"label": "数字员工", "value": "产品体验官 · 丹丹"},
        {"label": "目标号码", "value": "13800000000"},
        {"label": "费用", "value": "免费"},
        {"label": "称呼", "value": "王先生"}
      ]
    }
  },
}
```

### 业务说明

- 预览会重新读取数字员工的当前状态，所以预览通过不代表提交时一定能拨：提交时会再校验一次。
- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 目标号码、业务属性、费用都绑定在确认令牌上。用户要改号码或属性时，重新调用本接口拿新的令牌。

## 提交电话试拨

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览电话试拨。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交试拨。目标号码不需要验证时直接发起拨号；需要验证时给目标号码发短信验证码，并返回后续验证用的引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">验证并拨号</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>needs_input</code> 时，用返回的 <code>ref</code> 和用户读到的验证码继续</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询通话结果</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>succeeded</code> 且带 <code>call</code> 时，用 <code>call.support.callRef</code> 查询通话结果</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览电话试拨 返回的确认令牌（长度 8～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次提交的结果。<code>succeeded</code> 已发起拨号 / <code>needs_input</code> 已发送验证码，等待用户输入 / <code>unknown</code> 上游结果不确定，电话可能已经打出，不要自动重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">验证引用，<code>verify_</code> 开头。仅 <code>needs_input</code> 时返回，作为 验证并拨号 路径里的 <code>phoneTrialRef</code>，5 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>brief</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">结果的一句话说明。<code>succeeded</code> 时为“电话试打已发起”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phoneMasked</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">目标号码的脱敏形式，如 <code>138****0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>upstreamReference</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，当前不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话句柄。仅 <code>succeeded</code> 且服务端记下了这通电话时返回；没有它就无法查询通话结果</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询和排查用的标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，作为 查询通话结果 路径里的 <code>phoneCallRef</code>（格式 <code>^pc_[0-9a-f]{32}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.clueId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要用户补充的输入。仅 <code>needs_input</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">输入项列表，目前只有验证码一项</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">输入项的字段名，目前为 <code>code</code>，对应 验证并拨号 请求体的 <code>code</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">展示给用户的输入项名称，如“验证码”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>userMessage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示。<code>unknown</code> 时为“结果还不确定，我不会重复操作”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，当前不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在、不是电话试拨的令牌，或提交者与预览者不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后该标杆数字员工不再支持电话试拨</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_TRIAL_BUSY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">该数字员工的试打资源正在使用，本次尚未拨号，请稍后重新发起试打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工的试拨资源正被占用，本次没有拨号，可稍后重新预览再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">自己名下的数字员工拨号时账户余额不足</span></div></div></div>
<div class="data-row"><div class="data-key"><code>RATE_LIMITED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">429</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">请求太频繁了，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">试拨或短信发送过于频繁，被上游限流</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_input",
    "ref": "verify_5d41402abc4b2a76b9719d911017c592",
    "phoneMasked": "138****0000",
    "ask": {"fields": [{"name": "code", "label": "验证码"}]}
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，不会再发短信或再拨一次，而是原样返回第一次的结果（包括失败）。网络超时后可以放心用同一个令牌重发。
- 直接发起拨号时的响应（`state` 为 `succeeded`）：

  ```json
  {
    "state": "succeeded",
    "brief": "电话试打已发起",
    "phoneMasked": "138****0000",
    "call": {"support": {"callRef": "pc_0123456789abcdef0123456789abcdef", "clueId": "880000000000001"}}
  }
  ```
- `succeeded` 只表示拨号请求已被受理，不代表已响铃或已接通。接通与否以 查询通话结果 的结果为准。
- 失败后确认令牌即作废，要重试需回到 预览电话试拨 重新预览。

## 验证并拨号

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/phone-trials/{phoneTrialRef}/verify</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览电话试拨。必须与提交 提交电话试拨 的是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交目标号码收到的短信验证码。验证通过后发起拨号。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_input</code> 时提供路径里的 <code>phoneTrialRef</code>（即响应的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询通话结果</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>succeeded</code> 且带 <code>call</code> 时，用 <code>call.support.callRef</code> 查询通话结果</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>phoneTrialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">验证引用，即 提交电话试拨 响应里的 <code>ref</code>（格式 <code>^verify_[A-Za-z0-9]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>code</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">短信验证码，4 到 8 位数字。只能放在请求体里，不接受放在路径或查询参数中（格式 <code>^[0-9]{4,8}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次验证的结果。<code>succeeded</code> 验证通过并已发起拨号 / <code>unknown</code> 上游结果不确定，电话可能已经打出，不要自动重试。本接口不会返回 <code>needs_input</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>brief</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">结果的一句话说明。<code>succeeded</code> 时为“电话试打已发起”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phoneMasked</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">目标号码的脱敏形式，如 <code>138****0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>upstreamReference</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，当前不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话句柄。仅 <code>succeeded</code> 且服务端记下了这通电话时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询和排查用的标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，作为 查询通话结果 路径里的 <code>phoneCallRef</code>（格式 <code>^pc_[0-9a-f]{32}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.clueId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>userMessage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示。<code>unknown</code> 时为“结果还不确定，我不会重复操作”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，当前不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>VERIFICATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码已过期，请重新获取。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证引用不存在或已过期（发送验证码后超过 5 分钟）。需要回到 预览电话试拨 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>VERIFICATION_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码不正确，请核对后重新输入。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证码不正确。可让用户核对后用同一个 <code>phoneTrialRef</code> 再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交者与发起这次试拨的不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_TRIAL_BUSY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">该数字员工的试打资源正在使用，本次尚未拨号，请稍后重新发起试打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工的试拨资源正被占用，本次没有拨号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">自己名下的数字员工拨号时账户余额不足</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/phone-trials/verify_5d41402abc4b2a76b9719d911017c592/verify" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"code": "123456"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "brief": "电话试打已发起",
    "phoneMasked": "138****0000",
    "call": {"support": {"callRef": "pc_0123456789abcdef0123456789abcdef", "clueId": "880000000000001"}}
  },
}
```

### 业务说明

- 幂等：同一个引用加同一个验证码重复提交，只会拨一次。
- 验证码是发到目标号码上的，不是登录账号的手机号。宿主提示用户时要说清楚向谁要验证码。

## 查询通话结果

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">直接发起拨号时提供 <code>call.support.callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">验证并拨号</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">验证后发起拨号时提供 <code>call.support.callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>fallback.via</code> 为 <code>web</code> 时，用 <code>fallback.agent</code> 改走网页通话</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>phoneCallRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，即 提交电话试拨 / 验证并拨号 响应里的 <code>call.support.callRef</code>（长度 3～128，格式 <code>^[A-Za-z0-9_-]{3,128}$</code>）</span></div></div></div>
</div>

**Query**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>waitSeconds</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">长轮询的最长等待秒数。结果未出时服务端挂起请求，出结果或到时间后返回；传 0 立即返回（取值 0～25，默认 25）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>result</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">最终结果。仅 <code>result_ready</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.answerMainStatusText</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接通情况的大类，交付平台给出的展示文本，如“已接通”，直接展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.answerStatusText</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接通情况的细分说明，交付平台给出的展示文本，直接展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">最近一次接通的通话详情。仅电话接通过时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.callMakeAtStr</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">拨出时间，交付平台给出的展示文本，格式 YYYY-MM-DD HH:mm:ss</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.callAnswerAtStr</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接听时间，格式同上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.callHangupAtStr</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">挂断时间，格式同上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.durationText</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话时长的展示文本，如“57秒”“1分0秒”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话摘要，由数字员工生成</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.recordUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话录音的地址，可直接播放</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.transcript</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">对话文本，按说话顺序排列</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.transcript[].role</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">说话方。<code>assistant</code> 数字员工 / <code>user</code> 接电话的人</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result.call.transcript[].text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这句话的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话句柄，查得到这通电话时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询和排查用的标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，同请求路径里的 <code>phoneCallRef</code>（格式 <code>^pc_[0-9a-f]{32}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>call.support.clueId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">交付平台的线索 ID，排查问题时提供给客服或研发（格式 <code>^[0-9]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fallback</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">电话没打通时的后续建议。仅最终结果是未接通，或这通电话没有拨出时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fallback.via</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的方式。<code>web</code> 改用网页通话体验同一个数字员工 / <code>retry_later</code> 稍后再试（自己名下的数字员工不支持网页通话时）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fallback.agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">改用网页通话时使用的数字员工引用，仅 <code>via</code> 为 <code>web</code> 时返回（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/phone-calls/pc_0123456789abcdef0123456789abcdef?waitSeconds=25" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "phase": "result_ready",
    "call": {"support": {"callRef": "pc_0123456789abcdef0123456789abcdef", "clueId": "880000000000001"}},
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
          {"role": "assistant", "text": "您好，我是呼波特的产品体验官丹丹。"},
          {"role": "user", "text": "你好，你们的产品能做什么？"}
        ]
      }
    }
  },
}
```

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



# 网页通话

## 使用场景与调用顺序

让用户在浏览器或宿主卡片里，用麦克风直接和数字员工通话，不经过手机。用来体验标杆数字员工，或验证自己名下数字员工的效果。整个过程分三段：先预览拿到确认卡片，用户确认后提交拿到通话链接，通话结束后取结果。

**适用场景**

- 用户想马上听听某个数字员工的效果，不想接电话，或数字员工是呼入类型、不能打电话给用户。
- 电话试拨没打通，查询通话结果 的 `fallback.via` 为 `web`，改用网页通话体验同一个数字员工。


<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">找到数字员工，拿到 <code>agent</code> 引用，确认它的 <code>actions</code> 里有 <code>web_call</code>，以及需要哪些业务属性 <code>trialAttributes</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>agent</code> 和业务属性，拿到确认卡片和 <code>confirmToken</code>。这一步不创建通话</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，拿到通话链接 <code>launchUrl</code> 和通话引用 <code>callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">让用户用系统浏览器打开 <code>launchUrl</code>（链接原样给出，不改写、不缩短）。通话页自己完成兑换凭证、建立通话、上报接通和结束，调用方不用管</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">带 <code>waitSeconds</code> 长轮询，直到拿到最终状态或 <code>handoff</code></span></div></div></div>
<div class="data-row"><div class="data-key">-</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">取消当前网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用户不想打了，随时可以取消</span></div></div></div>
<div class="data-row"><div class="data-key">-</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询指定网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">手里有 <code>callRef</code>，事后回来看这通通话的结果</span></div></div></div>
</div>


调用方自己用 SIP over WebSocket 建立通话，等于自己充当通话页。

<div class="data-list">
<div class="data-row"><div class="data-key">1 ～ 4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）、预览网页通话、提交网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">同路径一，拿到 <code>launchUrl</code> 和 <code>callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">兑换通话凭证</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">从 <code>launchUrl</code> 里取出一次性票据（<code>#launch=</code> 后面的部分）和页面 Origin，兑换 SIP 凭证和页面控制令牌 <code>pageControlToken</code>。不带用户令牌</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">标记通话已接通</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">SIP 通话建立时上报一次</span></div></div></div>
<div class="data-row"><div class="data-key">8a</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">标记通话已结束</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">已接通的通话挂断后上报。服务端从这一刻起等通话结果</span></div></div></div>
<div class="data-row"><div class="data-key">8b</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">关闭未接通的通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">没接通（用户没开始、麦克风被拒、SIP 失败）时关闭这通通话</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询指定网页通话</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>callRef</code> 取结果；也可以用 查询当前网页通话 长轮询</span></div></div></div>
</div>

**状态值与处理方式**

提交网页通话 ～ 查询指定网页通话 的 `state` 和 标记通话已接通 ～ 关闭未接通的通话 的 `status` 用的是同一组值：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>prepared</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">通话已创建，链接还没被打开（票据还没兑换）</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">等用户打开链接，继续轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>redeemed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">票据已兑换，通话页已拿到凭证。不代表已接通；带 <code>endedAt</code> 时表示已挂断、结果还在整理</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">继续轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>canceling</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">正在取消</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">继续轮询，很快会变成 <code>canceled</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>canceled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已取消，没有结果。（被新通话顶替的旧通话不会以这个状态出现：旧的 <code>callRef</code> 直接查不到）</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>completed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">通话结果已出，带 <code>answered</code>、<code>durationSeconds</code>、<code>summary</code></span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，展示结果</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expired</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">没有结果：链接到期仍没人打开，或挂断后 30 秒内没等到结果，或通话页中途消失、超过最长通话时间</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户这次没有结果，可重新发起</span></div></div></div>
<div class="data-row"><div class="data-key"><code>unknown</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">服务端无法确认这通通话的情况（创建结果不确定，或收不到通话结果）</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">不要自动重试；告诉用户结果不确定。它仍占着当前通话的位置，可用 取消当前网页通话 清掉，或直接发起新的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>released</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">保留值，当前这组接口不会产生</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">按 <code>canceled</code> 处理</span></div></div></div>
<div class="data-row"><div class="data-key"><code>handoff</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">仅 查询当前网页通话 返回，不是通话本身的状态：这通通话还在进行，但不值得在本次任务里继续等</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，把 <code>say</code> 告诉用户，之后可用 查询指定网页通话 再查</span></div></div></div>
</div>

**调用方要守住的几条**

- 同一个安装同时只有一通当前网页通话。再次提交 提交网页通话 不会报“已有通话”，而是直接结束上一通（按取消处理，结果丢弃）再创建新的。所以用户还在通话时不要替他再提交一次。
- `launchUrl` 里的票据只能兑换一次，谁先兑换谁拿到凭证。路径二里调用方兑换之后，用户再用浏览器打开同一个链接会提示链接失效；两条路径二选一。
- `launchUrl` 相当于通话的钥匙，不要写进日志，不要发给无关的人。
- 兑换通话凭证 ～ 关闭未接通的通话 的 `Origin` 请求头必须与通话页的 Origin 完全一致，即 `launchUrl` 的协议 + 主机（+ 非默认端口），例如 `https://voice.example.com`。不是调用方自己的域名。不一致时一律返回 `CALL_LINK_EXPIRED`。
- 已接通的通话结束时调 标记通话已结束，不要调 关闭未接通的通话：关闭未接通的通话 是取消，会丢弃通话结果。
- 通话结果由服务端在挂断后收取，通常几秒内到。查询当前网页通话 / 查询指定网页通话 拿到 `completed` 才有结果。

## 预览网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls:preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。标杆数字员工需要授权范围 <code>benchmark:webrtc</code>，自己名下的数字员工需要 <code>owned:webrtc</code>。只有安装凭证不能调用。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验数字员工和业务属性，返回给用户看的确认卡片和一次性的确认令牌。不创建通话，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认它支持网页通话（<code>actions</code> 里有 <code>web_call</code>）以及需要哪些业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询通话结果</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">电话没打通且 <code>fallback.via</code> 为 <code>web</code> 时，用 <code>fallback.agent</code> 作为本接口的 <code>agent</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同一个数字员工想改用电话体验时走电话试拨</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，或 查询通话结果 的 <code>fallback.agent</code>。<code>agt_</code> 开头，不透明，原样传回，不要自行拼接（长度 5～128，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>attributes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务属性。键是该数字员工 <code>trialAttributes</code> 里的属性名，值是用户提供的内容。标杆数字员工只接受它声明过的属性名，传了别的返回 <code>INVALID_ARGUMENT</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的数字员工引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。交给 提交网页通话 提交，只能用一次，10 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用说明。标杆数字员工为“免费”，自己名下的数字员工为“按平台实际计费”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间（签发后 10 分钟），RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“网页通话”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示：数字员工、费用，随后是各业务属性</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在，或当前账号看不到它</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不支持网页通话（<code>actions</code> 里没有 <code>web_call</code>）</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/web-calls:preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "attributes": {"称呼": "王先生"}
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
    "quote": "免费",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "网页通话",
      "items": [
        {"label": "数字员工", "value": "产品体验官 · 丹丹"},
        {"label": "费用", "value": "免费"},
        {"label": "称呼", "value": "王先生"}
      ]
    }
  },
}
```

### 业务说明

- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 数字员工、费用、业务属性都绑定在确认令牌上，提交时用的就是卡片上展示的内容。用户要改属性时，重新调用本接口拿新的令牌。
- 当前已经有一通网页通话时，预览照常返回，卡片上不会提示；提交时上一通会被结束。
- 请求体不接受契约之外的字段，多传会返回 `INVALID_ARGUMENT`。

## 提交网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 预览网页通话。必须与预览时是同一个安装、同一个用户、同一个企业。登录账号必须有手机号。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌创建一通网页通话，返回通话链接和通话引用。同一安装已有当前通话时，先结束它再创建新的。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">浏览器通话时，让用户打开 <code>launchUrl</code> 后长轮询等结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">兑换通话凭证</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话时，从 <code>launchUrl</code> 取出票据和 Origin 兑换 SIP 凭证</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询指定网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>callRef</code> 查这通通话的状态和结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">取消当前网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户不想打了时取消</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览网页通话 返回的确认令牌（长度 20～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>prepared</code> 通话已创建，等待打开链接 / <code>unknown</code> 通话可能已创建，但服务端没能记下这次提交，这时只返回 <code>state</code> 和 <code>callRef</code>，不要自动重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通通话的数字员工引用，即预览时的 <code>agent</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，不透明字符串。作为 查询指定网页通话 路径里的 <code>callRef</code>，也用来和 查询当前网页通话 的返回比对是不是同一通通话。它不是凭证</span></div></div></div>
<div class="data-row"><div class="data-key"><code>launchUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话链接，形如 <code>https://&lt;通话页域名&gt;/web-call?n=...#launch=&lt;票据&gt;</code>。<code>#launch=</code> 后面是一次性票据（兑换通话凭证 的 <code>launchTicket</code>），协议加主机是 兑换通话凭证 ～ 关闭未接通的通话 要带的 <code>Origin</code>。原样交给用户，不要改写、缩短或记入日志</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">链接的到期时间，RFC 3339 格式。到期前没有打开（兑换）的通话会变成 <code>expired</code></span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）。需要回到 预览网页通话 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">不是网页通话的确认令牌，或提交者与预览者不是同一个安装、用户、企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后该数字员工被删除或下架</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CALL_ALREADY_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">已有一通进行中的网页通话。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一安装的另一次提交正在创建通话（约 40 秒内），本次没有创建。稍后重新预览再提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_RESULT_UNKNOWN</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">结果还不确定，可能已经生效，请不要重复操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">创建请求发出后没有拿到上游的明确答复，通话可能已创建。不要自动重试；用 查询当前网页通话 查看当前通话，或重新预览后再提交（会顶替掉不确定的那一通）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游明确拒绝创建通话，本次没有创建</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/web-calls" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "prepared",
    "agent": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "callRef": "c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw",
    "expiresAt": "2026-12-06T10:05:00Z"
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再创建一通，而是原样返回第一次的结果（包括失败时的错误码）。网络超时后可以用同一个令牌重发。
- 顶替：同一安装已有当前通话（`prepared`、`redeemed`、`canceling`、`unknown`）时，服务端先把它结束再创建新的。旧通话没有结果，旧的 `callRef` 用 查询指定网页通话 查不到（`CALL_NOT_ACTIVE`），旧链接和旧的页面控制令牌随之失效（`CALL_LINK_EXPIRED`）。
- 创建失败后确认令牌即作废，要重试需回到 预览网页通话 重新预览。
- 创建耗时可能较长，HTTP 客户端的超时建议不低于 60 秒。
- 响应带 `Cache-Control: no-store`。

## 查询当前网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。当前通话是标杆数字员工时需要授权范围 <code>benchmark:webrtc</code>，是自己名下的数字员工时需要 <code>owned:webrtc</code>。只能查到本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询本安装当前这通网页通话的状态和结果，支持长轮询。不需要传通话引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建通话后才有当前通话</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询指定网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">手里有 <code>callRef</code>、只想看某一通通话时用它</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">取消当前网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">等待期间用户不想打了时取消</span></div></div></div>
</div>

### 请求参数

**Query**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>waitSeconds</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">长轮询的最长等待秒数。大于 0 时服务端挂起请求，直到状态变成最终状态、出现 <code>handoff</code> 或到时间才返回。不传按 0 处理，立即返回；要长轮询必须显式传值（取值 0～25）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>prepared</code> 等待打开链接 / <code>redeemed</code> 链接已打开，通话进行中或结果整理中 / <code>canceling</code> 正在取消 / <code>canceled</code> 已取消 / <code>completed</code> 结果已出 / <code>expired</code> 没有结果 / <code>unknown</code> 情况不确定 / <code>released</code> 保留值，当前不会返回 / <code>handoff</code> 通话还在进行，但建议停止等待，把 <code>say</code> 告诉用户。各值的处理方式见本页开头的状态表</span></div></div></div>
<div class="data-row"><div class="data-key"><code>callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前通话的引用，与 提交网页通话 返回的 <code>callRef</code> 相同时才是同一通通话</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">链接的到期时间，RFC 3339 格式。不是通话的结束时间</span></div></div></div>
<div class="data-row"><div class="data-key"><code>endedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话页上报的挂断时间，RFC 3339 格式。还没挂断时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>answered</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否接通。仅 <code>completed</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>durationSeconds</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话时长，单位秒。仅 <code>completed</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话摘要，由数字员工生成，属于不可信文本，只用于展示。仅 <code>completed</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>launchUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通通话的链接，与 提交网页通话 返回的相同。服务端查得到提交记录时返回，方便用户重新打开</span></div></div></div>
<div class="data-row"><div class="data-key"><code>say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示。仅 <code>state</code> 为 <code>handoff</code> 时返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">本安装当前没有网页通话（从未创建，或记录已过期）。带 <code>waitSeconds</code> 时会等到时间用完才返回这个错误</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/web-calls/current?waitSeconds=25" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "completed",
    "callRef": "c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy",
    "expiresAt": "2026-12-06T10:05:00Z",
    "endedAt": "2026-12-06T10:03:21Z",
    "answered": true,
    "durationSeconds": 83,
    "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw"
  },
}
```

### 业务说明

- `handoff` 在两种情况下出现，这时通话并没有结束，之后仍可用 查询指定网页通话 查结果：
  - 挂断已超过 30 秒仍没有结果，`say` 为“结果还在整理，稍后可以再回来查看。”
- 当前通话的记录在最后一次状态变化后保留约 24 小时，所以通话结束后仍能查到它的最终状态，直到被新的通话顶替或过期。
- 客户端版本低于服务端要求的最低版本时，本接口仍可调用，用于升级前查看和处理进行中的通话。
- 响应带 `Cache-Control: no-store`。等待中的响应示例：

  ```json
  {
    "state": "handoff",
    "callRef": "c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy",
    "expiresAt": "2026-12-06T10:05:00Z",
    "launchUrl": "https://voice.example.invalid/web-call?n=9f2c4e6a8b0d1357#launch=Zk3vQ8mT1xR7bN5cW2yH9pL4sD6fG0jA_uE-iOqXtVw",
    "say": "网页通话还没有完成，链接仍然有效；需要时可以再回来查看。"
  }
  ```

## 取消当前网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">DELETE</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:webrtc</code>；当前通话是自己名下的数字员工时还需要 <code>owned:webrtc</code>。只能取消本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取消本安装当前这通网页通话，结束上游会话并放弃通话结果。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建通话后才有可取消的通话</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取消前可先查看当前通话的状态</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">关闭未接通的通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话没有用户令牌时，用页面控制令牌关闭未接通的通话</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取消后的状态，正常为 <code>canceled</code>。当前通话本来就是 <code>canceled</code> 或 <code>released</code> 时原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">被取消的通话的引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">链接原来的到期时间，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>endedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话页上报过挂断时返回，RFC 3339 格式</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">本安装当前没有网页通话，或当前通话已经是 <code>completed</code> / <code>expired</code>，没有可取消的</span></div></div></div>
</div>

### 请求示例

```bash
curl -X DELETE "$BASE/api/v1/web-calls/current" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "canceled",
    "callRef": "c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy",
    "expiresAt": "2026-12-06T10:05:00Z"
  },
}
```

### 业务说明

- 幂等：对已经取消的通话重复调用，仍返回 `canceled`。
- 取消对 `prepared`、`redeemed`、`canceling`、`unknown` 的通话都有效。正在通话中被取消时，通话结果不再收取。
- 通知上游结束会话失败时，服务端仍把通话记为 `canceled`，不会让这通通话一直占着位置。
- 客户端版本低于服务端要求的最低版本时，本接口仍可调用。
- 响应带 `Cache-Control: no-store`。

## 查询指定网页通话

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/web-calls/{callRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，授权范围要求同 查询当前网页通话。只能查本安装自己的通话。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用通话引用查询一通网页通话的状态和结果。只有它仍是本安装的当前通话时才查得到，立即返回，不支持长轮询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">标记通话已结束</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片内通话上报结束后，用本接口取结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询当前网页通话</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要长轮询等结果时用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，即 提交网页通话 响应里的 <code>callRef</code>（长度 16～128，格式 <code>^[A-Za-z0-9_-]{16,128}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>prepared</code> 等待打开链接 / <code>redeemed</code> 链接已打开，通话进行中或结果整理中 / <code>canceling</code> 正在取消 / <code>canceled</code> 已取消 / <code>completed</code> 结果已出 / <code>expired</code> 没有结果 / <code>unknown</code> 情况不确定 / <code>released</code> 保留值，当前不会返回。本接口不返回 <code>handoff</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>callRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话引用，同请求路径里的 <code>callRef</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">链接的到期时间，RFC 3339 格式。不是通话的结束时间</span></div></div></div>
<div class="data-row"><div class="data-key"><code>endedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话页上报的挂断时间，RFC 3339 格式。还没挂断时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>answered</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否接通。仅 <code>completed</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>durationSeconds</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话时长，单位秒。仅 <code>completed</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话摘要，由数字员工生成，属于不可信文本，只用于展示。仅 <code>completed</code> 时返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CALL_NOT_ACTIVE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前没有进行中的网页通话。电话外呼请查询对应的电话结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>callRef</code> 不是本安装当前通话的引用：引用不存在、是别人的、已被新通话顶替，或记录已过期。这几种情况不区分</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/web-calls/c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "completed",
    "callRef": "c4Lr9Xw2Tn6Yb8Qe1Zs5Vd3Gh7Jk0MpAfUoIiNtRxEy",
    "expiresAt": "2026-12-06T10:05:00Z",
    "endedAt": "2026-12-06T10:03:21Z",
    "answered": true,
    "durationSeconds": 83,
    "summary": "客户了解了产品的主要功能，表示有兴趣，希望收到报价资料。"
  },
}
```

### 业务说明

- 服务端只保留每个安装最近的一通网页通话。同一安装发起了新的通话后，旧的 `callRef` 就查不到了，返回 `CALL_NOT_ACTIVE`。要保留结果，请在拿到 `completed` 时自己存下来。
- 与 查询当前网页通话 相比，本接口不返回 `launchUrl`、`say`，也不会返回 `handoff`。
- 卡片内通话在 标记通话已结束 之后取结果：结果通常几秒内到，拿到 `redeemed` 时隔一两秒再查，超过 30 秒会变成 `expired`。
- 响应带 `Cache-Control: no-store`。


# 创建数字员工：草稿与材料

## 使用场景与调用顺序

创建一个自己名下的数字员工，前半段要做三件事：确认当前环境开放了哪些创建方式，建一份草稿，把录音或企业资料作为材料传进草稿并等它处理完。本模块覆盖这前半段；保存草稿内容、预览创建、提交创建和雇佣在“创建数字员工：提交与雇佣”模块（保存草稿内容 ～ 提交雇佣）。

**适用场景**

- 用户说“帮我做一个数字员工”，手里有通话录音、产品资料，或想照着某个标杆、某个本企业已有的数字员工来做。
- 用户上次做到一半，想接着做（先查草稿列表，由用户选一份继续）。
- 材料传上去以后，宿主要告诉用户处理到哪一步，失败了能不能重试。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">看 <code>creationEnabled</code> 和 <code>modes</code> 里哪些创建方式开着，读取 <code>limits</code>（格式、大小、份数上限）和费用提示。不需要登录也能调</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查标杆能否用于创建 / 检查参考员工能否用于创建（可选）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用户要照标杆做时调 检查标杆能否用于创建，要照本企业已有的数字员工做时调 检查参考员工能否用于创建。不通过就不要往下问业务信息</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">建一份草稿，拿到 <code>workspaceRef</code>。选了标杆或参考员工的，在这一步一并传入，草稿随即固定在它上面。要接着做旧草稿时改用 查询草稿列表 / 查询草稿详情</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">每个文件调一次，只传文件名、大小和类型，拿到 <code>materialRef</code> 和签名上传地址 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">客户端</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用一个单独的 HTTP 客户端，按 <code>put.method</code>、<code>put.headers</code> 把文件内容 PUT 到 <code>put.url</code>。这个请求直接发给对象存储，不带呼波特的 <code>Authorization</code> 头</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成材料上传</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">告诉服务端文件已传完，开始处理（录音转写、资料解析）</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">轮询到 <code>stage</code> 变成 <code>ready</code>（可用）或 <code>failed</code> / <code>rejected</code> / <code>duplicate</code>（不可用）为止</span></div></div></div>
<div class="data-row"><div class="data-key">8</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">重试材料处理</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">仅 <code>stage</code> 为 <code>failed</code> 时可用，只重新处理这一份，不用重新上传</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容 起</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">材料都处理完后，进入“提交与雇佣”模块：保存草稿内容、预览创建、提交创建</span></div></div></div>
</div>

只照标杆或参考员工做、不传任何材料时，跳过步骤 4 ～ 8。

**材料的处理阶段（`stage`）**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>uploaded</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已登记，服务端还没有受理处理</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">文件已 PUT 成功就调 完成材料上传；还没传就先传</span></div></div></div>
<div class="data-row"><div class="data-key"><code>verifying</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">校验中</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">继续用 查询材料 轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>transcribing</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">录音转写中</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">继续用 查询材料 轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>parsing</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">资料解析中</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">继续用 查询材料 轮询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>unknown</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">处理结果暂时不能确定</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">继续用 查询材料 轮询，不要当成可用，也不要重传</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ready</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">处理完成，可以用于创建</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">进入下一步</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">与草稿里已有的材料内容重复</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">不计入，排除它或换一份</span></div></div></div>
<div class="data-row"><div class="data-key"><code>failed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">处理失败</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">可调 重试材料处理 重试这一份，或排除它</span></div></div></div>
<div class="data-row"><div class="data-key"><code>rejected</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">材料被拒（如读不出可用内容）</span></div><div class="data-detail"><span class="data-label">调用方接下来做什么</span><span class="data-value">重试无效，排除它或换一份</span></div></div></div>
</div>

**调用方要守住的几条**

- 草稿引用 `workspaceRef`、材料引用 `materialRef` 都是不透明字符串，原样传回，不要拆解或拼接。
- 写接口（创建草稿、登记材料、完成材料上传、重试材料处理）必须带 `Idempotency-Key`，每次用户动作生成一个新的随机值（如 32 位十六进制）。网络超时后用同一个键重发，不会多建一份。
- 签名上传地址有时效，秒数在 `put.expiresIn` 里；它只在 登记材料 的响应里出现一次，不要写进日志，也不要展示给用户。
- 完成材料上传 的响应丢失（网络超时、`UPSTREAM_UNAVAILABLE`、`UPSTREAM_RESULT_UNKNOWN`）时，文件其实已经传上去了：不要重新登记和上传，改用 查询材料 查这份材料的真实状态。
- 上传和处理材料可能产生费用，具体以 查询创建能力 的 `processingNotice` 和 登记材料 的 `notice` 为准，在用户上传前展示。

**与录音方式的区别**

“创建数字员工（录音方式）”模块（登记录音 ～ 提交创建（录音））只支持录音，用的是 `uploadRef` 和另一套预览、提交接口。新接入的客户端一律用本模块的材料接口，录音和资料都走它。

## 查询创建能力

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/capabilities</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">不需要凭证。带上用户令牌（<code>Authorization: Bearer &lt;access_token&gt;</code>）时，响应的 <code>authorization</code> 会说明该令牌是否具备 <code>staff:read</code>、<code>staff:create</code>；不带或令牌无效时按匿名返回，不报错。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前环境是否开放创建数字员工、开放了哪些创建方式、材料的格式和大小限制，以及当前令牌是否具备创建所需的授权。只读，不创建任何东西。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查标杆能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户要照标杆创建，且 <code>modes</code> 里 <code>benchmark</code> 开着时，先检查标杆</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查参考员工能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户要照本企业已有的数字员工创建，且 <code>modes</code> 里 <code>agent_reference</code> 开着时，先检查参考员工</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>creationEnabled</code> 为 true 且 <code>authorization.create</code> 为 <code>granted</code> 时可以建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记材料前按 <code>limits</code> 在本地先检查文件格式、大小和份数</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>draftBinding</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定能力。上游支持在建草稿时固定标杆或参考员工时才返回；没有它时 创建草稿 不能传 <code>benchmarkRef</code>、<code>referenceAgentRef</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>draftBinding.version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定能力的版本。<code>1</code> 当前唯一的版本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceFormats</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">服务端支持的引用写法</span></div></div></div>
<div class="data-row"><div class="data-key"><code>flowVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建流程的版本标识，当前固定为 <code>staff-creation-v1</code>（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffCreateAvailable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前环境能否创建数字员工。与 <code>creationEnabled</code> 始终相同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>requiredScopes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建流程用到的授权范围</span></div></div></div>
<div class="data-row"><div class="data-key"><code>requiredScopes.read</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">读接口需要的授权范围。<code>staff:read</code> 查询草稿、材料、创建进度</span></div></div></div>
<div class="data-row"><div class="data-key"><code>requiredScopes.create</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">写接口需要的授权范围。<code>staff:create</code> 建草稿、传材料、提交创建</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料的限制。上游没有给出限制时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.minReadyRecordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用录音创建时，至少需要几通处理完成的有效录音（取值 1～100）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.audioFormats</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">支持的录音格式，文件扩展名，如 <code>mp3</code>、<code>wav</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.audioMaxMb</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">单个录音文件的大小上限，单位 MB（取值 1～2048）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.minAudioSeconds</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">单通录音的最短时长，单位秒（取值 1～3600）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.documentFormats</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">支持的资料格式，文件扩展名，如 <code>pdf</code>、<code>docx</code>、<code>png</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.documentMaxMb</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">单个资料文件的大小上限，单位 MB（取值 1～2048）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.imageMaxMb</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">单张图片的大小上限，单位 MB（取值 1～2048）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.maxDocuments</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">一份草稿最多可以用几份资料（取值 1～200）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>limits.maxRecordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">一份草稿最多可以用几通录音（取值 1～200）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。本接口固定返回 <code>none</code>。枚举的其余取值用于创建流程的其它接口：<code>none</code> 无需额外动作 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>upload_more</code> 需要补充材料 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contractVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游创建契约的版本。正常为上游给出的版本号（如 <code>staff-creation-v1</code>）；<code>legacy</code> 表示上游只支持旧的录音创建；<code>unavailable</code> 表示创建服务没有配置（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>creationEnabled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否至少有一种创建方式开放。为 false 时不要进入创建流程</span></div></div></div>
<div class="data-row"><div class="data-key"><code>modes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">各创建方式的开放情况</span></div></div></div>
<div class="data-row"><div class="data-key"><code>modes[].id</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建方式的标识。目前有 <code>recording</code>（录音）、<code>documents</code>（资料）、<code>recording_documents</code>（录音加资料）、<code>benchmark</code>（标杆）、<code>benchmark_documents</code>、<code>benchmark_recording</code>、<code>benchmark_recording_documents</code>（标杆加材料）、<code>agent_reference</code>（参考员工）、<code>agent_reference_documents</code>（参考员工加资料）（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>modes[].enabled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这种方式当前是否开放</span></div></div></div>
<div class="data-row"><div class="data-key"><code>modes[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">未开放的原因代码，如 <code>contract_unsupported</code>（上游契约不支持）、<code>not_configured</code>（服务未配置），或上游给出的其它代码。开放时不返回（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>modes[].guidance</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">未开放时给用户看的说明。开放时不返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feeNotice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建费用的提示语，在用户确认创建前展示（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>processingNotice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料处理费用的提示语，在用户上传材料前展示（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前请求的授权情况</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization.create</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否具备 <code>staff:create</code>。<code>granted</code> 具备 / <code>missing</code> 已登录但没有这个授权范围，需要重新授权 / <code>anonymous</code> 没带令牌或令牌无效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization.read</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否具备 <code>staff:read</code>。<code>granted</code> 具备（有 <code>staff:create</code> 时也算具备） / <code>missing</code> 已登录但没有这个授权范围 / <code>anonymous</code> 没带令牌或令牌无效</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的创建能力自相矛盾或不完整（如声明开放却没有任何一种方式开着）。此时不要进入创建流程</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/capabilities" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "flowVersion": "staff-creation-v1",
    "staffCreateAvailable": true,
    "requiredScopes": {"read": "staff:read", "create": "staff:create"},
    "draftBinding": {"version": 1},
    "referenceFormats": {"draft": ["ws", "drf1"]},
    "contractVersion": "staff-creation-v1",
    "creationEnabled": true,
    "feeNotice": "创建按实际用量扣费",
    "processingNotice": "转写可能产生费用",
    "authorization": {"create": "granted", "read": "granted"},
    "limits": {
      "minReadyRecordings": 1,
      "audioFormats": ["mp3", "wav"],
      "audioMaxMb": 20,
      "minAudioSeconds": 30,
      "documentFormats": ["pdf", "docx", "txt", "png"],
      "documentMaxMb": 20,
      "imageMaxMb": 10,
      "maxDocuments": 10,
      "maxRecordings": 20
    },
    "modes": [
      {"id": "recording", "enabled": true},
      {"id": "documents", "enabled": true},
      {"id": "benchmark", "enabled": true},
      {"id": "agent_reference", "enabled": false, "reason": "contract_unsupported", "guidance": "当前上游契约不支持该创建方式，请升级后再试。不会改成录音创建。"}
    ],
    "nextAction": "none"
  },
}
```

### 业务说明

- `limits`、`modes`、两条提示语都来自上游的创建服务，每次调用现取，不同环境可能不同。示例里的数值只是样例，客户端要以实际响应为准，不要写死。
- 某种创建方式没开时，不要悄悄换成另一种方式，把 `modes[].guidance` 告诉用户。
- 创建服务没有配置时本接口仍然返回成功，`creationEnabled` 为 false、`contractVersion` 为 `unavailable`。

## 检查标杆能否用于创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/benchmarks/{agent}/eligibility</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在向用户收集业务信息之前，检查一个标杆数字员工能不能用来创建新员工。检查内容与预览创建时相同。只读，不建草稿。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从数字员工列表里取标杆的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先确认 <code>modes</code> 里 <code>benchmark</code> 是开着的</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">检查通过后，把同一个引用作为 <code>benchmarkRef</code> 传入建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查参考员工能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要参考的是本企业自己的数字员工时改用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">标杆数字员工的引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是标杆的引用，传自己名下数字员工的引用会返回 <code>AGENT_NOT_FOUND</code>（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>eligible</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可用。成功时固定为 <code>true</code>；不可用时不返回成功，而是返回错误</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不是标杆的引用，或这个标杆不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个标杆不能用来创建。错误响应的 <code>data.reason</code> 说明原因：<code>benchmark_needs_human</code> 标杆带有需要人工配置的能力，不能自助创建 / <code>benchmark_delisted</code> 标杆已下架 / <code>action_unavailable</code> 该创建方式未开放。<code>userMessage</code> 是给用户看的说明</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/benchmarks/agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ/eligibility" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {"eligible": true},
}
```

### 业务说明

- 检查通过不代表之后一定能创建：预览创建（预览创建）时会再检查一次，标杆在这期间下架同样会被拒。
- 不通过时不要继续问用户业务信息，直接把 `userMessage` 告诉用户，请他换一个标杆。

## 检查参考员工能否用于创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/references/{agent}/eligibility</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能检查当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在向用户收集业务信息之前，检查本企业的一个数字员工能不能作为参考员工来创建新员工，并返回它的名称、行业和场景，供收集业务信息时作为默认值。只读，不建草稿。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从数字员工列表里取自己名下数字员工的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先确认 <code>modes</code> 里 <code>agent_reference</code> 是开着的</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">检查通过后，把同一个引用作为 <code>referenceAgentRef</code> 传入建草稿</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查标杆能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要参考的是标杆时改用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工的引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是本企业自己的数字员工的引用，传标杆的引用会返回 <code>AGENT_NOT_FOUND</code>（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>eligible</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可用。成功时固定为 <code>true</code>；不可用时不返回成功，而是返回错误</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工的名称（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工所在的行业，可作为新员工业务信息里“行业”的默认值（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工的业务场景，可作为新员工业务信息里“场景”的默认值（最长 128）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不是本企业自己的数字员工（如传了标杆的引用），或这个员工不存在、属于别的企业。<code>userMessage</code> 是给用户看的说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个员工还没有可参考的话术，不能拿来生成新员工。错误响应的 <code>data.reason</code> 为 <code>reference_not_ready</code></span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/references/agt_bWluZTo0NjAx/eligibility" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {"eligible": true, "name": "售前顾问小波", "industry": "企业服务", "scene": "产品咨询回访"},
}
```

### 业务说明

- 参考员工只是被读取：新员工按它当前的版本改写生成，原员工不会被修改。
- 参考员工与标杆只能二选一。

## 创建草稿

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。草稿归当前用户和当前企业所有，身份取自令牌，请求体里不接受用户或企业标识。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">新建一份创建数字员工用的草稿，返回草稿引用。可以同时固定一个标杆或一个参考员工，固定后这份草稿不能再换。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认 <code>creationEnabled</code> 为 true；要传 <code>benchmarkRef</code> 或 <code>referenceAgentRef</code> 时还要确认响应里有 <code>draftBinding</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查标杆能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">传 <code>benchmarkRef</code> 前先检查标杆</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">检查参考员工能否用于创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">传 <code>referenceAgentRef</code> 前先检查参考员工</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>workspaceRef</code> 登记材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>workspaceRef</code> 和 <code>revision</code> 保存业务信息和选用的材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不传材料、只照标杆或参考员工创建时，可直接预览创建</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次建草稿生成一个新的随机值。同一个键和相同请求体重发，返回同一份草稿；同一个键配不同请求体返回 <code>IDEMPOTENCY_CONFLICT</code>（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要固定的标杆数字员工引用，即 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code>。与 <code>referenceAgentRef</code> 只能传一个（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要固定的参考员工引用，即本企业自己的数字员工在 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 里的 <code>agent</code>。与 <code>benchmarkRef</code> 只能传一个（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的名称，用于在草稿列表里辨认。不传时由上游决定（长度 1～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>bindingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿名称。没有名称时不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿所属企业的名称。上游给出时才返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</span></div></div></div>
<div class="data-row"><div class="data-key"><code>readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里处理完成、不重复的有效录音数（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的修订号（可以是 0），由上游维护。保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回，用来发现草稿被别处改过（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上已保存的业务信息，由 保存草稿内容 写入。没有保存过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">必须说到的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不能说的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>selectedMaterialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">下一次预览创建选用的材料引用列表，由 保存草稿内容 写入。没有选过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里的录音概况。没有录音时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里已有的录音内容重复。重复的不计入 <code>readyCount</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音（用录音创建时需要补充；只用资料、标杆或参考员工创建时可以忽略） / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updatedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿最近一次变更的时间，RFC 3339 格式（UTC）。可用来区分同名草稿。上游没有给出时不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于另一份内容不同的请求</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同时传了 <code>benchmarkRef</code> 和 <code>referenceAgentRef</code>（<code>userMessage</code> 为“标杆和参考员工只能选一个。”），或引用的类型不对（如把自己名下数字员工的引用当标杆传）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">传了 <code>benchmarkRef</code> 或 <code>referenceAgentRef</code>，但当前环境不支持建草稿时固定（查询创建能力 没有返回 <code>draftBinding</code>）；或要固定的标杆、参考员工没有通过检查，<code>data.reason</code> 同 检查标杆能否用于创建 / 检查参考员工能否用于创建</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">要固定的标杆或参考员工不存在，或参考员工不属于当前企业</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 9f2c4e6a8b0d1f3a5c7e9b1d3f5a7c9e" \
  -d '{
    "name": "售前顾问",
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_0123456789abcdef",
    "name": "售前顾问",
    "status": "ready",
    "readyCount": 0,
    "revision": 0,
    "bindingMode": "locked",
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ",
    "nextAction": "upload_more",
    "updatedAt": "2026-12-06T10:00:00Z"
  },
}
```

### 业务说明

- 请求体可以是空对象 `{}`，表示建一份什么都没固定的草稿。请求体里出现未定义的字段（包括 `userId`、`corpId` 之类的身份字段）会返回 `INVALID_ARGUMENT`。
- 固定了标杆或参考员工的草稿（`bindingMode` 为 `locked`）之后不能改选。用户想换一个时，重新建一份草稿。
- 草稿可以存在多份。要接着做以前的草稿，用 查询草稿列表 列出来让用户选，不要替用户挑。

## 查询草稿列表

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
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户选定后，用 <code>items[].workspaceRef</code> 读取这份草稿的最新内容</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">在选定的草稿上继续登记材料</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">没有可继续的草稿，或用户想重新开始时新建一份</span></div></div></div>
</div>

### 请求参数

**Query**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>page</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">页码（最小 1，默认 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>pageSize</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">每页条数（取值 1～100，默认 20）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本页的草稿</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].bindingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿名称。没有名称时不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿所属企业的名称。上游给出时才返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里处理完成、不重复的有效录音数（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的修订号，保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上已保存的业务信息。没有保存过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">必须说到的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不能说的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].selectedMaterialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">下一次预览创建选用的材料引用列表。没有选过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里的录音概况。没有录音时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].recordings[].duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里已有的录音内容重复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音 / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].updatedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿最近一次变更的时间，RFC 3339 格式（UTC）。同名草稿靠它区分</span></div></div></div>
<div class="data-row"><div class="data-key"><code>page</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前页码（最小 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>pageSize</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">每页条数（取值 1～100）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>total</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿总数，由上游给出，用来判断还有没有下一页（最小 0）</span></div></div></div>
</div>

### 错误码

无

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
        "businessInfo": {"company": "示例科技", "product": "智能客服系统"},
        "selectedMaterialRefs": ["up_7c1f0a2b9d"],
        "recordings": [
          {"uploadRef": "up_7c1f0a2b9d", "recordingRef": "rec_9f1a2b3c4d", "filename": "回访录音.mp3", "stage": "ready", "duplicate": false}
        ],
        "nextAction": "none",
        "updatedAt": "2026-12-05T08:30:00Z"
      }
    ],
    "page": 1,
    "pageSize": 20,
    "total": 1
  },
}
```

### 业务说明

- 有多份草稿时把列表交给用户选，用名称和 `updatedAt` 帮用户辨认，不要自动选第一份。
- `total` 大于 `page × pageSize` 时还有下一页。

## 查询当前草稿

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/current</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>（因为可能新建草稿，只有 <code>staff:read</code> 不够）。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取当前用户“正在做的那份”草稿：只有一份未固定的进行中草稿时返回它；一份都没有时自动新建一份并返回；有多份或唯一的一份已固定了标杆或参考员工时，返回候选列表让用户选。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要分页浏览全部草稿时用它</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要指定名称、固定标杆或参考员工时，用它显式新建，不要依赖本接口的自动新建</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">拿到 <code>workspaceRef</code> 后登记材料</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>bindingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿名称。没有名称时不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿所属企业的名称。上游给出时才返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</span></div></div></div>
<div class="data-row"><div class="data-key"><code>readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里处理完成、不重复的有效录音数（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的修订号（可以是 0），由上游维护。保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回，用来发现草稿被别处改过（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上已保存的业务信息，由 保存草稿内容 写入。没有保存过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">必须说到的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不能说的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>selectedMaterialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">下一次预览创建选用的材料引用列表，由 保存草稿内容 写入。没有选过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里的录音概况。没有录音时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里已有的录音内容重复。重复的不计入 <code>readyCount</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音（用录音创建时需要补充；只用资料、标杆或参考员工创建时可以忽略） / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updatedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿最近一次变更的时间，RFC 3339 格式（UTC）。可用来区分同名草稿。上游没有给出时不返回</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/workspaces/current" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_0123456789abcdef",
    "status": "ready",
    "readyCount": 0,
    "revision": 0,
    "nextAction": "upload_more"
  },
}
```

### 业务说明

- **需要用户选择时响应的形状不同**：`data` 里没有上表的字段，只有一个 `drafts` 数组，每一项的字段与上表相同。调用方必须先判断 `data.drafts` 是否存在，存在就让用户选一份，再用选中的 `workspaceRef` 继续：

  ```json
  {
    "drafts": [
      {"workspaceRef": "ws_0123456789abcdef", "name": "售前顾问", "status": "ready", "readyCount": 1, "revision": 3, "nextAction": "none"},
      {"workspaceRef": "ws_fedcba9876543210", "name": "回访专员", "status": "ready", "readyCount": 0, "revision": 0, "bindingMode": "locked", "nextAction": "upload_more"}
    ]
  }
  ```
- 这是一个可能产生写入的 GET：一份进行中的草稿都没有时会新建一份不带名称的草稿。只想查看而不想新建时用 查询草稿列表。
- 状态为已完成的草稿不算“进行中”，不会被返回。
- 唯一的一份草稿如果已固定了标杆或参考员工，也按“需要用户选择”返回，避免在用户不知情时接着一份锁定的草稿做。

## 查询草稿详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能读当前用户在当前企业下的草稿；别人的或不存在的引用都返回 <code>PERMISSION_DENIED</code>，不区分。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">按草稿引用读取一份草稿的最新内容：修订号、已保存的业务信息、选用的材料和录音概况。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户从草稿列表里选定后提供 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">把本接口返回的 <code>revision</code> 作为 <code>expectedRevision</code> 保存草稿内容</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建前先读一次，拿到最新的 <code>selectedMaterialRefs</code>、<code>businessInfo</code> 和固定的标杆或参考员工</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用，<code>ws_</code> 或 <code>drf1_</code> 两种写法都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>bindingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的固定方式。<code>locked</code> 建草稿时固定了标杆或参考员工，之后不能更换 / <code>legacy</code> 建草稿时没有固定标杆或参考员工。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿固定的参考员工引用，<code>agt_</code> 开头。没有选参考员工时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿名称。没有名称时不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿所属企业的名称。上游给出时才返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿状态，由上游给出。<code>ready</code> 可以使用 / <code>preparing</code> 上游还在准备</span></div></div></div>
<div class="data-row"><div class="data-key"><code>readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里处理完成、不重复的有效录音数（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的修订号（可以是 0），由上游维护。保存草稿内容（保存草稿内容）时作为 <code>expectedRevision</code> 传回，用来发现草稿被别处改过（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿上已保存的业务信息，由 保存草稿内容 写入。没有保存过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">必须说到的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不能说的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>selectedMaterialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">下一次预览创建选用的材料引用列表，由 保存草稿内容 写入。没有选过时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里的录音概况。没有录音时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的材料引用，可用于 查询材料 查询（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头，录音被受理后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通录音的处理阶段。<code>uploaded</code> 已上传，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成 / <code>duplicate</code> 与已有录音重复 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里已有的录音内容重复。重复的不计入 <code>readyCount</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。草稿接口实际只返回两种：<code>upload_more</code> 草稿里还没有处理完成的有效录音（用录音创建时需要补充；只用资料、标杆或参考员工创建时可以忽略） / <code>none</code> 无需额外动作。枚举的其余取值用于创建流程的其它接口：<code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权 / <code>confirm</code> 等待用户确认 / <code>wait</code> 等待处理 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 结果需要人工核对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updatedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿最近一次变更的时间，RFC 3339 格式（UTC）。可用来区分同名草稿。上游没有给出时不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿不属于当前用户或当前企业。猜测的引用也返回这个错误，不透露草稿是否存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>drf1_</code> 写法的引用校验码不对（多半是引用被抄错了）。<code>userMessage</code> 为“草稿引用无效，请从系统返回的列表重新选择”，此时用 查询草稿列表 重新取引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已被删除或不存在</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_0123456789abcdef",
    "name": "售前顾问",
    "status": "ready",
    "readyCount": 1,
    "revision": 3,
    "businessInfo": {
      "company": "示例科技",
      "industry": "企业服务",
      "product": "智能客服系统",
      "goal": "邀约演示"
    },
    "selectedMaterialRefs": ["up_7c1f0a2b9d", "up_3e5a7c9b1d"],
    "recordings": [
      {"uploadRef": "up_7c1f0a2b9d", "recordingRef": "rec_9f1a2b3c4d", "filename": "回访录音.mp3", "stage": "ready", "duplicate": false}
    ],
    "nextAction": "none",
    "updatedAt": "2026-12-06T10:05:00Z"
  },
}
```

### 业务说明

- `readyCount` 按 `recordings` 重新计算：只有 `stage` 为 `ready` 且 `duplicate` 为 false 的录音计入。
- 响应不含资料类材料的明细、转写文本和签名地址。要看某份材料的处理状态，用 查询材料 逐个查。

## 登记材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/materials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。草稿必须属于当前用户和当前企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">在草稿里登记一份材料（录音或企业资料），返回材料引用和一个签名上传地址。只登记文件信息，文件内容由客户端直接 PUT 到签名地址。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>limits</code> 先在本地检查文件格式、大小和份数，并向用户展示 <code>processingNotice</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成材料上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件 PUT 成功后，用返回的 <code>materialRef</code> 和同一个 <code>workspaceRef</code> 通知服务端开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记录音</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的登记接口，只支持录音。新接入用本接口</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给已有数字员工调优时登记材料用它，不经过草稿</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用，<code>ws_</code> 或 <code>drf1_</code> 两种写法都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每登记一个文件生成一个新的随机值，至少 16 个字符。同一个键重发不会登记出第二份材料（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名，带扩展名。服务端按它和 <code>contentType</code> 判断是录音还是资料（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>size</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件大小，单位字节。必须与随后 PUT 的内容大小一致（取值 1～1073741824）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentType</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件的 MIME 类型，如 <code>audio/mpeg</code>、<code>application/pdf</code>、<code>image/png</code>（长度 1～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，<code>up_</code> 开头。后续完成上传、查询、重试都用它（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类别，由服务端按文件判定。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。本接口成功时为 <code>uploaded</code>。全部取值：<code>uploaded</code> 已登记，待受理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用 / <code>duplicate</code> 与已有材料重复 / <code>failed</code> 处理失败，可重试 / <code>rejected</code> 被拒，需更换 / <code>unknown</code> 结果暂不确定</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份材料现在能否用于创建。刚登记时为 false</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前状态的说明，给用户看的文本，由上游给出。刚登记时一般没有（最长 512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicateOf</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">与哪一份材料重复，值为那份材料的引用。仅重复时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的费用提示，如“上传后会解析资料，可能产生处理费用。”，由上游给出（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 把文件传到签名地址 / <code>query</code> 继续查询 / <code>retry</code> 可以重试 / <code>replace</code> 需要更换 / <code>none</code> 无需动作。刚登记时为 <code>upload</code>（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">签名上传信息。客户端据此把文件内容传到对象存储</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">签名上传地址。含签名，不要记录到日志，不要展示给用户（长度 12～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传用的 HTTP 方法。<code>PUT</code> 当前唯一的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传时必须原样带上的请求头</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头名称，如 <code>Content-Type</code>（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头的值（长度 0～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">签名地址的有效期，单位秒，从登记时起算，由上游给出（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿不属于当前用户或当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">缺少 <code>filename</code>、<code>size</code> 小于 1、<code>Idempotency-Key</code> 不足 16 个字符；或上游拒收这个文件（格式不支持、文件过大等），这时错误里的 <code>upstreamMessage</code> 是上游的原话，可以直接告诉用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已被删除或不存在，或这种材料对应的创建方式未开放</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于登记另一个文件</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的上传存储没有配置好。重试无效，需要联系客服</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_0123456789abcdef/materials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 1a3c5e7092b4d6f81a3c5e7092b4d6f8" \
  -d '{"filename": "产品手册.pdf", "size": 482133, "contentType": "application/pdf"}'

# 随后用单独的客户端上传文件内容，不带呼波特的 Authorization 头：
curl -X PUT "$PUT_URL" \
  -H "Content-Type: application/pdf" \
  --data-binary @产品手册.pdf
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "up_3e5a7c9b1d",
    "workspaceRef": "ws_0123456789abcdef",
    "kind": "document",
    "filename": "产品手册.pdf",
    "stage": "uploaded",
    "usable": false,
    "notice": "上传后会解析资料，可能产生处理费用。",
    "nextAction": "upload",
    "put": {
      "url": "https://example-bucket.oss.example.invalid/materials/up_3e5a7c9b1d.pdf?Expires=1796551200&Signature=EXAMPLE",
      "method": "PUT",
      "headers": [{"name": "Content-Type", "value": "application/pdf"}],
      "expiresIn": 3600
    }
  },
}
```

### 业务说明

- 上传文件内容的要求：
  - 用单独的 HTTP 客户端，方法取 `put.method`，把 `put.headers` 里的每一项原样带上，请求体是文件的原始字节，`Content-Length` 等于登记的 `size`。
  - 不要带呼波特的 `Authorization` 头，也不要跟随跳转到别的主机；地址必须是 HTTPS。
  - 对象存储返回 2xx 才算传完，然后调 完成材料上传。
- `put` 只在本接口的响应里返回，完成材料上传、查询材料、重试材料处理 都不返回。签名地址过期后还没传完的，重新登记一份。
- 一个文件登记一次。同一批文件里内容相同的，客户端最好先在本地去重再登记。
- 本接口不读取文件内容，请求体只有文件信息，不要把文件内容放进请求体。

## 完成材料上传

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/materials/{materialRef}/complete</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。材料必须属于当前用户和当前企业，且确实在请求体指定的草稿里。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">文件 PUT 到签名地址成功后调用，通知服务端文件已传完并开始处理（录音转写、资料解析）。返回材料当前的处理阶段。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>materialRef</code>；文件必须已经 PUT 到它返回的签名地址</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用同一个 <code>materialRef</code> 轮询处理结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成录音上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的对应接口</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记材料 响应里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次完成上传生成一个新的随机值，至少 16 个字符。网络超时后用同一个键重发（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料所在草稿的引用，<code>ws_</code> 或 <code>drf1_</code> 两种写法都接受。与材料实际所在的草稿不一致时返回 <code>PERMISSION_DENIED</code>（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，同请求路径里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类别。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名。上游给出时返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。<code>uploaded</code> 已登记，服务端还没有受理处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有的材料重复，不计入 / <code>failed</code> 处理失败，可用 重试材料处理 重试 / <code>rejected</code> 被拒，重试无效，需更换或排除 / <code>unknown</code> 处理结果暂不确定，继续查询，不要当成可用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份材料现在能否用于创建。只有它为 true 才可以选入预览创建；<code>stage</code> 为 <code>ready</code> 时为 true</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前状态的说明，给用户看的文本，由上游给出，如“这份资料没有读出可用内容”。处理中、失败、被拒时一般会有（最长 512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicateOf</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">与哪一份材料重复，值为那份材料的引用。仅 <code>stage</code> 为 <code>duplicate</code> 时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的费用提示，由上游给出（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 文件还没传，先传到签名地址 / <code>query</code> 还在处理，继续用 查询材料 查询 / <code>retry</code> 处理失败，可用 重试材料处理 重试 / <code>replace</code> 这份不能用，需要更换或排除 / <code>none</code> 无需动作。调用方以 <code>stage</code> 为准，未识别的取值按 <code>stage</code> 处理（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 12～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回。<code>PUT</code> 是该字段在 登记材料 里唯一的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 0～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料不属于当前用户或当前企业，或不在请求体 <code>workspaceRef</code> 指定的草稿里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">缺少 <code>workspaceRef</code>、<code>Idempotency-Key</code> 不足 16 个字符；或上游发现文件没有传上去、大小与登记的不一致、格式被拒，这时错误里的 <code>upstreamMessage</code> 是上游的原话</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于另一份内容不同的请求</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料或草稿已被删除</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d/complete" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 5b7d9f1e3a5c7092b4d6f81a3c5e7092" \
  -d '{"workspaceRef": "ws_0123456789abcdef"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "up_3e5a7c9b1d",
    "workspaceRef": "ws_0123456789abcdef",
    "kind": "document",
    "filename": "产品手册.pdf",
    "stage": "parsing",
    "usable": false,
    "nextAction": "query"
  },
}
```

### 业务说明

- 本接口成功只表示处理已受理，不表示材料可用。小文件可能直接返回 `ready`，多数情况需要用 查询材料 轮询。
- 响应丢失（网络超时，或返回 `UPSTREAM_UNAVAILABLE`、`UPSTREAM_RESULT_UNKNOWN`）时，不知道处理是否已经开始。这时不要重新登记和上传，用 查询材料 查这份材料：查到 `uploaded` 说明还没受理，再调一次本接口即可；查到其它阶段说明已经受理。
- 调用本接口前必须确认文件已 PUT 成功，否则会被上游以“文件不存在”拒绝。

## 查询材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/materials/{materialRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。只能查当前用户在当前企业下的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一份材料当前的真实处理阶段和是否可用。只读，不会推动处理，也不会把结果不确定的材料当成可用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成材料上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成上传后用同一个 <code>materialRef</code> 查询</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">重试材料处理</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>failed</code> 时可以重试这一份</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料 <code>usable</code> 为 true 后，把它的 <code>materialRef</code> 写进草稿选用的材料</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿选用的材料都处理完后预览创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优材料的查询用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记材料 响应里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，同请求路径里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类别。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名。上游给出时返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。<code>uploaded</code> 已登记，服务端还没有受理处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有的材料重复，不计入 / <code>failed</code> 处理失败，可用 重试材料处理 重试 / <code>rejected</code> 被拒，重试无效，需更换或排除 / <code>unknown</code> 处理结果暂不确定，继续查询，不要当成可用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份材料现在能否用于创建。只有它为 true 才可以选入预览创建；<code>stage</code> 为 <code>ready</code> 时为 true</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前状态的说明，给用户看的文本，由上游给出，如“这份资料没有读出可用内容”。处理中、失败、被拒时一般会有（最长 512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicateOf</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">与哪一份材料重复，值为那份材料的引用。仅 <code>stage</code> 为 <code>duplicate</code> 时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的费用提示，由上游给出（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 文件还没传，先传到签名地址 / <code>query</code> 还在处理，继续用 查询材料 查询 / <code>retry</code> 处理失败，可用 重试材料处理 重试 / <code>replace</code> 这份不能用，需要更换或排除 / <code>none</code> 无需动作。调用方以 <code>stage</code> 为准，未识别的取值按 <code>stage</code> 处理（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 12～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回。<code>PUT</code> 是该字段在 登记材料 里唯一的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 0～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料不属于当前用户或当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料已被删除或不存在</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "up_3e5a7c9b1d",
    "workspaceRef": "ws_0123456789abcdef",
    "kind": "document",
    "filename": "产品手册.pdf",
    "stage": "ready",
    "usable": true,
    "contentVersion": "c1f7a9e2",
    "nextAction": "none"
  },
}
```

### 业务说明

- 查到 `uploaded` 表示服务端还没受理处理：文件已传完就调 完成材料上传，不需要重传。
- 本接口不支持长轮询，每次立即返回。
- 处理失败时的响应片段（可重试）：

  ```json
  {"materialRef": "up_3e5a7c9b1d", "workspaceRef": "ws_0123456789abcdef", "kind": "document", "stage": "failed", "usable": false, "reason": "资料处理失败，可以只重试这一份", "nextAction": "retry"}
  ```
- 被拒时的响应片段（不可重试，需更换或排除）：

  ```json
  {"materialRef": "up_3e5a7c9b1d", "workspaceRef": "ws_0123456789abcdef", "kind": "document", "stage": "rejected", "usable": false, "reason": "这份资料没有读出可用内容", "nextAction": "replace"}
  ```
- 查询本身失败（`UPSTREAM_UNAVAILABLE` 等）不代表材料失败，稍后再查同一个 `materialRef`。

## 重试材料处理

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/materials/{materialRef}/retry</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。材料必须属于当前用户和当前企业，且确实在请求体指定的草稿里。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">对处理失败的材料重新发起处理。只重试这一份原材料，不需要重新上传，也不影响草稿里的其它材料。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查到 <code>stage</code> 为 <code>failed</code> 后才调用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试后继续用同一个 <code>materialRef</code> 轮询</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">重试调优材料处理</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优材料的重试用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记材料 响应里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次重试生成一个新的随机值，至少 16 个字符。同一次重试网络超时后用同一个键重发，不会重复排队（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料所在草稿的引用，<code>ws_</code> 或 <code>drf1_</code> 两种写法都接受。与材料实际所在的草稿不一致时返回 <code>PERMISSION_DENIED</code>（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，同请求路径里的 <code>materialRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类别。<code>audio</code> 录音 / <code>document</code> 企业资料（图片也算资料）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名。上游给出时返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。<code>uploaded</code> 已登记，服务端还没有受理处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 资料解析中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有的材料重复，不计入 / <code>failed</code> 处理失败，可用 重试材料处理 重试 / <code>rejected</code> 被拒，重试无效，需更换或排除 / <code>unknown</code> 处理结果暂不确定，继续查询，不要当成可用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份材料现在能否用于创建。只有它为 true 才可以选入预览创建；<code>stage</code> 为 <code>ready</code> 时为 true</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前状态的说明，给用户看的文本，由上游给出，如“这份资料没有读出可用内容”。处理中、失败、被拒时一般会有（最长 512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicateOf</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">与哪一份材料重复，值为那份材料的引用。仅 <code>stage</code> 为 <code>duplicate</code> 时返回（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有（最长 128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的费用提示，由上游给出（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，自由文本代码。已知取值：<code>upload</code> 文件还没传，先传到签名地址 / <code>query</code> 还在处理，继续用 查询材料 查询 / <code>retry</code> 处理失败，可用 重试材料处理 重试 / <code>replace</code> 这份不能用，需要更换或排除 / <code>none</code> 无需动作。调用方以 <code>stage</code> 为准，未识别的取值按 <code>stage</code> 处理（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。仅录音且已被受理后才有，资料类材料永远没有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 12～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回。<code>PUT</code> 是该字段在 登记材料 里唯一的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（长度 0～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料不是处理失败，而是被拒（<code>rejected</code>）或重复，重试不会变好，需要更换或排除。错误里的 <code>upstreamMessage</code> 是上游的说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料还在处理中，或已经有一次重试在进行。不要再次重试，改用 查询材料 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料不属于当前用户或当前企业，或不在请求体 <code>workspaceRef</code> 指定的草稿里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 已经用于另一份内容不同的请求</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/materials/up_3e5a7c9b1d/retry" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 7092b4d6f81a3c5e7092b4d6f81a3c5e" \
  -d '{"workspaceRef": "ws_0123456789abcdef"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "up_3e5a7c9b1d",
    "workspaceRef": "ws_0123456789abcdef",
    "kind": "document",
    "filename": "产品手册.pdf",
    "stage": "parsing",
    "usable": false,
    "nextAction": "query"
  },
}
```

### 业务说明

- 重试成功只表示重新排上了处理，结果仍要用 查询材料 轮询。
- 重试可能再次产生处理费用，以上游的 `notice` 为准。
- 重试只针对材料本身，不会创建数字员工，也不会重新上传其它文件。



# 创建数字员工：提交与雇佣

## 使用场景与调用顺序

创建数字员工的后半段：草稿和材料准备好之后，把这次创建要用的内容定下来，让用户确认并提交生成；生成完成后，再让用户选计费方式、填品牌名，把数字员工建出来。前半段（查询创建能力、建草稿、上传材料）在“创建数字员工：草稿与材料”模块（查询创建能力 ～ 重试材料处理）。

**适用场景**

- 用户已经给了录音、企业资料，或选好了标杆、参考员工，宿主要发起生成。
- 生成完成后，宿主要让用户选计费方式并把数字员工建出来。
- 调用方手里只有旧流程留下的引用（确认引用、准备引用、任务引用），想知道那次创建走到了哪一步（找回创建进度）。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿 / 查询草稿详情、登记材料 ～ 查询材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">建好草稿、传完材料，拿到草稿引用 <code>workspaceRef</code>、草稿版本号 <code>revision</code> 和各份材料的引用</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">可选。信息还没收集齐（比如还在问用户员工名称、企业名称）时，先把已有内容存进草稿，下次接着用。不生成、不扣费</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交这次创建的完整内容，拿到确认卡片和 <code>confirmToken</code>。不开始生成、不扣费</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户（含预估费用），等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，得到一个操作（Operation）的引用 <code>operationRef</code>。生成从这里开始，费用按实际消耗从企业余额扣</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>operationRef</code> 轮询。<code>state</code> 为 <code>in_progress</code> 继续等；生成完成后服务端自动雇佣（不问品牌、计费方式，员工名用生成时给的岗位名），<code>phase</code> 变为 <code>hiring</code>；<code>succeeded</code> 表示数字员工已建好；<code>needs_input</code> 且 <code>phase</code> 为 <code>awaiting_hire</code> 表示自动雇佣被平台拒绝，处理好原因后转步骤 7 重新雇佣；<code>failed</code> 见下方“失败与重试”</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览雇佣</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">从 查询操作详情 的 <code>result_projection.hire</code> 里取可选计费方式、默认品牌名和默认员工名让用户选填，提交后拿到确认卡片和新的 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">8</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片和卡片下方的收费说明原样展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交雇佣</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用步骤 7 的 <code>confirmToken</code> 提交，建出数字员工。返回的就是同一个操作的最新状态；<code>succeeded</code> 时 <code>result_projection.agentRef</code> 是新员工的引用</span></div></div></div>
</div>

**费用**

- 生成（步骤 5）收费：按实际消耗从企业余额扣。预览创建 返回的 `estimatedCost` 只是预估。余额不足时 提交创建 返回 `INSUFFICIENT_BALANCE`，错误里带当前余额、预估费用和充值地址。
- 雇佣（步骤 9）本身不扣费。建出的数字员工处于培训中，培训中不收意向费、坐席费；在管理平台正式上岗后，才按所选计费方式收费，另收通话的算力费和电话费。这些说明在 预览雇佣 的 `notes` 里，要展示给用户。
- 生成出来的员工配置有有效期（预览雇佣 的 `notes` 里写明到期时间）。过期后不能再雇佣，需要重新生成并重新收费。

**失败与重试**

- 生成失败（查询操作详情 的 `state` 为 `failed`）后的重试不在本模块：用“操作进度”模块的 预览重试、提交重试。不要重新走 预览创建 / 提交创建 新开一次创建，除非用户明确要换内容。
- 雇佣被拒（如计费方式不可用、培训中员工数已达上限）时，操作回到等待雇佣的状态，可以改参数后重新从步骤 7 开始。

**调用方要守住的几条**

- 本模块的接口不使用 `Idempotency-Key`，防重靠确认令牌：同一个 `confirmToken` 重复提交，不会再生成一次或再建一个员工，而是返回第一次提交对应的那个操作。网络超时后用同一个令牌重发是安全的。
- `confirmToken` 绑定预览时的全部内容和提交者（同一个安装、同一个用户、同一个企业）。用户要改任何一项，都要重新预览拿新令牌。创建的令牌只能交给 提交创建，雇佣的令牌只能交给同一个操作的 提交雇佣，不能混用。
- 提交创建、提交雇佣 返回的 `state` 为 `unknown` 时，表示请求已发出但没有拿到明确结果，生成可能已经开始、员工可能已经建出。不要自动重新预览或提交，改用 查询操作详情 查询同一个操作，它会向上游核对出真实结果。
- 预览创建 的 `expectedRevision` 必须是草稿当前的版本号。草稿在别处被改过时返回 `CONFIRMATION_MISMATCH`，这时用 查询草稿详情 重新读取草稿再来。
- 查询操作详情 需要授权范围 `owned:read`，本模块的写接口需要 `staff:create`，两者都要在登录时申请到。

## 保存草稿内容

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/draft</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能保存自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">把这次创建打算用的名称、材料、企业信息、标杆或参考员工存进草稿。只保存，不校验材料是否处理完，不生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建草稿，拿到 <code>workspaceRef</code> 和初始 <code>revision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">读取草稿当前的 <code>revision</code>，作为本接口的 <code>expectedRevision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记材料后得到的材料引用，放进 <code>materialRefs</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">内容齐了以后预览创建。预览时仍要把完整内容再传一遍，并使用本接口返回的新 <code>revision</code></span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用，来自 创建草稿 / 查询草稿详情 的 <code>workspaceRef</code>。<code>ws_</code> 和 <code>drf1_</code> 两种形式都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>expectedRevision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿当前的版本号，来自最近一次读到的 <code>revision</code>。与服务端不一致时保存失败，返回 <code>CONFIRMATION_MISMATCH</code>（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称。还没定时传空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次创建选用的材料引用列表（登记材料 的 <code>materialRef</code>，<code>up_</code> 开头）。整份替换草稿里已选的材料；还在处理或处理失败的材料也可以留在列表里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户明确给出的企业信息。整份替换，没有的项不传。只接受下列键</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通电话的目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中必须说明的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中不能承诺的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考的本企业数字员工引用（自己名下员工的 <code>agent</code>，<code>agt_</code> 开头）。草稿一旦绑定参考员工就不能换，只能原样重传。不能与 <code>benchmarkRef</code> 同时给</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>bindingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿的绑定方式。由生成平台给出，旧草稿可能不返回。<code>legacy</code> 早期方式建的草稿，没有固定标杆或参考员工 / <code>locked</code> 已固定标杆或参考员工的草稿，改绑会被拒绝，要换只能另建草稿</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里保存的标杆数字员工引用，<code>agt_</code> 开头。没有选标杆时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿绑定的参考员工引用，<code>agt_</code> 开头。没有时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里保存的数字员工名称。为空时不返回（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿所属企业的名称。上游没有给出时不返回（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿状态，由生成平台给出。上游没有给出时按 <code>ready</code> 返回。<code>ready</code> 草稿可用 / <code>preparing</code> 草稿还在准备中</span></div></div></div>
<div class="data-row"><div class="data-key"><code>readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里已处理完成、且不重复的录音数量（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保存后的新版本号。下一次保存或预览时作为 <code>expectedRevision</code> 传回（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里保存的企业信息。一项都没有时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通电话的目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中必须说明的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中不能承诺的内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>selectedMaterialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里已选的材料引用。没有时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿里的录音及其处理情况。没有录音时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份录音的上传引用，<code>up_</code> 开头（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。录音通过校验后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传时的文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。<code>uploaded</code> 已上传，等待处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与已有录音重复，不计入有效录音 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里别的录音重复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步，主要给录音方式用；材料流程按 查询材料 的材料状态判断即可。<code>none</code> 没有特别建议 / <code>upload_more</code> 有效录音不够，需要补传 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updatedAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿最近一次变更的时间，RFC 3339 格式。上游没有给出时不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>expectedRevision</code> 与草稿当前版本不一致（草稿在别处被改过），或草稿已固定标杆、参考员工而请求要改绑。前一种情况用 查询草稿详情 重新读取后再保存</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>benchmarkRef</code> 或 <code>referenceAgentRef</code> 指向的数字员工不存在，或参考员工不属于当前企业</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/draft" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "expectedRevision": 2,
    "name": "售前顾问",
    "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
    "businessInfo": {"company": "星河口腔", "product": "种植牙"},
    "benchmarkRef": ""
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "workspaceRef": "ws_ef72a1296403418c",
    "name": "售前顾问",
    "enterpriseName": "星河口腔医疗有限公司",
    "status": "ready",
    "readyCount": 0,
    "revision": 3,
    "businessInfo": {"company": "星河口腔", "product": "种植牙"},
    "selectedMaterialRefs": ["up_3c9d1e5f7a2b4c6d"],
    "nextAction": "upload_more",
    "updatedAt": "2026-12-06T10:00:00Z"
  },
}
```

### 业务说明

- 请求体是草稿内容的完整版本：`expectedRevision`、`name`、`materialRefs`、`businessInfo` 四项必须都带，哪怕是空字符串、空数组、空对象。
- 每次保存成功 `revision` 都会变，后续请求必须使用响应里的新值。
- `benchmarkRef` 和 `referenceAgentRef` 同时给出时返回 `INVALID_ARGUMENT`，提示“标杆和参考员工只能选一个”。
- 用户口述的业务描述（预览创建 的 `businessText`）不保存在草稿里，需要调用方自己留着，预览时再传。
- 请求体里出现上面没有列出的字段会返回 `INVALID_ARGUMENT`。
- `nextAction` 只按录音数量计算：没有处理完成的录音时就是 `upload_more`。用企业资料、标杆或参考员工创建时不需要录音，可以忽略它。

## 预览创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/prepare</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能预览自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交这次创建的完整内容，由生成平台校验并定稿，返回给用户看的确认卡片、预估费用和一次性的确认令牌。不开始生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认创建功能已开放，以及当前开放哪些创建方式</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取草稿的 <code>workspaceRef</code> 和当前 <code>revision</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认选用的材料都已处理完成。有材料还在处理时本接口返回 <code>REQUEST_IN_PROGRESS</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">保存草稿内容</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">信息没收集齐时先保存草稿，齐了再预览</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用，来自 创建草稿 / 查询草稿详情。<code>ws_</code> 和 <code>drf1_</code> 两种形式都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expectedRevision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿当前的版本号。与服务端不一致时返回 <code>CONFIRMATION_MISMATCH</code>（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称，必填，不能只有空白（长度 1～20）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次创建选用的材料引用列表（登记材料 的 <code>materialRef</code>，或录音方式 登记录音 的 <code>uploadRef</code>）。只用标杆、参考员工或业务描述创建时传空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户明确给出的企业信息，没有的项不传。只接受下列键</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.company</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业名称。数字员工在电话里自称的企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.brand</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.industry</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">行业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">业务场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.product</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">产品或服务</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.audience</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">外呼对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.goal</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这通电话的目标</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.selling_points</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卖点</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_say</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中必须说明的内容，会显示在确认卡片上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo.must_not</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通话中不能承诺的内容，会显示在确认卡片上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmarkRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考的标杆数字员工引用（查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code>）。不能与 <code>referenceAgentRef</code> 同时给</span></div></div></div>
<div class="data-row"><div class="data-key"><code>referenceAgentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考的本企业数字员工引用（自己名下员工的 <code>agent</code>）。生成时读取它当前版本的话术并按 <code>businessInfo</code> 改写，新建一个员工，原员工不受影响。不能与 <code>benchmarkRef</code> 同时给，也不能同时用录音或 <code>businessText</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessText</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户用自己的话描述的业务。只在没有材料、没有标杆、也没有参考员工时使用，生成平台会先据此模拟几通对话再生成；其它情况下传了会被拒绝（最长 4000）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。交给 提交创建 提交，只能用一次</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式（UTC）。最长为签发后 10 分钟，定稿内容本身更早过期时以更早的为准</span></div></div></div>
<div class="data-row"><div class="data-key"><code>preparationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成平台对这次定稿内容的引用。调用方一般不需要使用；找回创建进度 可以凭它找回进度</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revision</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">定稿时草稿的版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>resolvedMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成平台判定的生成方式。已知取值：<code>recording</code> 录音生成 / <code>documents</code> 企业资料生成（没有材料时为按业务描述生成） / <code>benchmark</code> 参考标杆 / <code>agent_reference</code> 参考本企业员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>adoptedCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">实际采用的材料份数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicateCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">因重复而去掉的材料份数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>businessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">定稿采用的企业信息，键同请求的 <code>businessInfo</code>。没有时为 <code>null</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">定稿采用的材料。没有材料时为空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，对应请求 <code>materialRefs</code> 里的一项</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本指纹。材料内容变了它就变，确认令牌随之失效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>audio</code> 录音 / <code>document</code> 企业资料。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。仅录音材料返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前登录企业的名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“确认创建数字员工”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同外层 <code>expiresAt</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示。固定有“企业”“名称”“生成方式”；按情况出现“标杆”“参考来源”“参考员工”“目标企业”“有效录音”“采用资料”“重复材料”“说明”“必须说明”“不能承诺”“待补”“费用”“费用说明”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmark</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考的标杆。仅使用了标杆时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmark.id</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">标杆数字员工的平台 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmark.name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">标杆名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmark.source</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考内容的来源，由生成平台给出。已知取值：<code>platform</code> 标杆自身的配置 / <code>public</code> 公开示范</span></div></div></div>
<div class="data-row"><div class="data-key"><code>benchmark.generate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考内容的生成依据，由生成平台给出，可能为空字符串。已知取值：<code>docs</code> 按公开资料生成</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reference</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考的本企业员工。仅使用了参考员工时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reference.agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工的引用，<code>agt_</code> 开头</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reference.name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参考员工的名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>missingBusinessInfo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成平台认为还缺的企业信息（中文名称，如“外呼对象”）。缺了也可以提交，生成后还能再补；一项不缺时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成费用的预估。上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额，十进制字符串，如 <code>0.6000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">币种，如 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.basis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额的依据，由生成平台给出，如 <code>yanling_estimate</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.isEstimate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否为预估值。为 <code>true</code> 时实际扣费以实际消耗为准</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>expectedRevision</code> 与草稿当前版本不一致；草稿已固定标杆或参考员工而请求要改绑；或标杆的参考内容已变化。重新读取草稿（查询草稿详情）后再预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">选用的材料里有的还在处理（先用 查询材料 查这份材料，等处理完再预览，服务端不会自动改用其余材料），或这份草稿已有一次创建在进行（用 查询操作列表 / 查询操作详情 查看进度）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">请求的创建方式当前未开放；标杆已下架或需要人工处理；参考员工还没有可参考的话术；或草稿已删除</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>benchmarkRef</code> 指向的标杆不存在，或 <code>referenceAgentRef</code> 指向的员工不存在、不属于当前企业</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括：有材料不能用（需排除或替换后再预览）、材料数量超过上限、有效录音不足、缺企业名称或品牌、<code>benchmarkRef</code> 与 <code>referenceAgentRef</code> 同时给出。具体原因在错误的 <code>userMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/prepare" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "workspaceRef": "ws_ef72a1296403418c",
    "expectedRevision": 3,
    "name": "售前顾问",
    "materialRefs": ["up_3c9d1e5f7a2b4c6d"],
    "businessInfo": {
      "company": "星河口腔",
      "product": "种植牙",
      "must_say": "只能报本公司价格",
      "must_not": "不能承诺包治"
    },
    "benchmarkRef": "agt_YmVuY2htYXJrOjEwMDAwMDAwMDAwMDAwMQ"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
    "expiresAt": "2026-12-06T10:10:00Z",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "workspaceRef": "ws_ef72a1296403418c",
    "revision": 4,
    "name": "售前顾问",
    "resolvedMode": "benchmark",
    "adoptedCount": 1,
    "duplicateCount": 0,
    "businessInfo": {
      "company": "星河口腔",
      "product": "种植牙",
      "must_say": "只能报本公司价格",
      "must_not": "不能承诺包治"
    },
    "materials": [
      {"uploadRef": "up_3c9d1e5f7a2b4c6d", "version": "9f2c4e6a8b0d1f3e", "kind": "document"}
    ],
    "enterpriseName": "星河口腔医疗有限公司",
    "benchmark": {"id": "100000000000001", "name": "口腔顾问", "source": "platform", "generate": ""},
    "missingBusinessInfo": ["外呼对象", "这通电话的目标"],
    "estimatedCost": {"amount": "0.6000", "currency": "CNY", "basis": "yanling_estimate", "isEstimate": true},
    "confirm": {
      "title": "确认创建数字员工",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {"label": "企业", "value": "星河口腔医疗有限公司"},
        {"label": "名称", "value": "售前顾问"},
        {"label": "生成方式", "value": "参考标杆，并使用企业资料"},
        {"label": "采用资料", "value": "1 份"},
        {"label": "标杆", "value": "口腔顾问"},
        {"label": "参考来源", "value": "标杆配置"},
        {"label": "目标企业", "value": "星河口腔"},
        {"label": "必须说明", "value": "只能报本公司价格"},
        {"label": "不能承诺", "value": "不能承诺包治"},
        {"label": "待补", "value": "外呼对象、这通电话的目标"},
        {"label": "费用", "value": "0.6 元（预估）"},
        {"label": "费用说明", "value": "预估费用仅供参考，以实际消耗计费"}
      ]
    }
  },
}
```

### 业务说明

- 本接口不读草稿里保存的内容，请求体就是这次创建的完整内容。`workspaceRef`、`expectedRevision`、`name`、`materialRefs`、`businessInfo` 五项必须都带。
- 重复预览：内容完全相同、且上一次的令牌还没用过也没过期时，返回同一个 `confirmToken`，不会签发新的。
- 确认令牌绑定定稿内容（名称、材料及其版本、企业信息、标杆或参考员工、预估费用）和提交者。用户改了任何一项，都要重新预览。
- 预览通过后草稿的版本号可能已经变化，以响应里的 `revision` 为准。
- 预览可能比较慢（生成平台要做校验和估价），HTTP 客户端的超时建议不少于 90 秒。
- 响应带 `Cache-Control: no-store`，调用方不要缓存确认卡片和令牌。
- 请求体里出现上面没有列出的字段会返回 `INVALID_ARGUMENT`。
- 余额是否足够在提交（提交创建）时才检查，预览通过不代表提交一定成功。

## 提交创建

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交创建。服务端记下一个创建操作并通知生成平台开始生成，返回操作引用；生成是异步的，结果用 查询操作详情 查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自动雇佣被拒、操作变为 <code>needs_input</code>（<code>phase</code> 为 <code>awaiting_hire</code>）后，重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览重试</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成失败后的重试从预览重试开始，不要重新提交本接口</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">丢了 <code>operationRef</code> 时，从操作列表里找回</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建 返回的确认令牌（最短 8）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作当前的状态。<code>in_progress</code> 已受理，正在生成（首次提交通常是这个） / <code>unknown</code> 请求已发出但没有拿到生成平台的明确答复，生成可能已经开始，不要自动重新提交，用 查询操作详情 查询 / <code>needs_input</code> 生成已完成，等待雇佣 / <code>succeeded</code> 数字员工已建好 / <code>failed</code> 生成失败 / <code>canceled</code> 已取消。后四种只会在重复提交同一个令牌、而操作已经走到那一步时出现</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，<code>op_</code> 开头。作为 查询操作详情、预览雇佣、提交雇佣 路径里的 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>runRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成平台的任务引用，<code>run_</code> 开头。<code>unknown</code> 时为空字符串。调用方一般不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>preparationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次提交对应的定稿引用，同 预览创建 的 <code>preparationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好的数字员工引用，<code>agt_</code> 开头。还没建出时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期，或生成平台认为定稿内容已过期。回到 预览创建 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌不是创建数字员工的令牌、提交者与预览者不是同一个安装、用户、企业，或预览之后材料等输入发生了变化。回到 预览创建 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业余额不足以支付生成费用，没有开始生成。错误的 <code>data</code> 里带 <code>balance</code>（当前余额）、<code>estimateCost</code>（预估费用）、<code>rechargeUrl</code>（充值地址），<code>userMessage</code> 里也带充值地址</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_5d41402abc4b2a76b9719d911017c592",
    "runRef": "run_8a6f3c1e9b2d4f70",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "agentRef": "",
    "name": "售前顾问"
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再开始一次生成，而是返回第一次提交对应的那个操作的当前状态。网络超时后用同一个令牌重发是安全的。
- `state` 为 `unknown` 时仍是成功响应（`ok` 为 `true`）并带 `operationRef`。之后用 查询操作详情 查询这个操作，服务端会向生成平台核对；不要重新预览再提交，否则可能重复生成、重复扣费。
- `in_progress` 只表示生成平台已受理。生成需要一段时间，期间用 查询操作详情 轮询。
- 费用按实际消耗从企业余额扣除，预览创建 的预估金额仅供参考。
- 生成平台明确拒绝（返回上面的错误码）时没有开始生成，对应的操作记为失败。解决问题后（如充值）回到 预览创建 重新预览，用新的令牌提交。
- 生成平台给出的其它答复（包括它报告“已有创建在进行”）以及网络超时，服务端都不当作明确拒绝，而是返回 `state` 为 `unknown` 的成功响应，按上面 `unknown` 的做法处理（用 查询操作详情 查询，不重新提交）。
- 请求体只接受 `confirmToken` 一个字段，多传会返回 `INVALID_ARGUMENT`。

## 找回创建进度

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/recover</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:create</code>。<code>role</code> 为 <code>preparation</code> 且尚未提交时会签发确认令牌，这种情况必须有 <code>staff:create</code>。只能找回自己在当前企业下的创建。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">凭旧流程留下的引用（确认引用、准备引用或任务引用）查这次创建走到了哪一步：已经提交过的，返回对应的操作；还没提交的，返回可以继续确认的卡片。不会新开一次创建。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建（录音）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的预览，返回 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code> 时的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建，返回 <code>preparationRef</code>（<code>role</code> 为 <code>preparation</code> 时的 <code>ref</code>）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_confirm</code> 且带 <code>confirmToken</code> 时，用户确认后提交到这里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建（录音）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>needs_confirm</code> 且不带 <code>confirmToken</code>（<code>role</code> 为 <code>confirmation</code>）时，用户确认后用原来的 <code>confirmationRef</code> 提交到这里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回了 <code>operationRef</code> 时，用它查询进度</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>role</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">引用的种类，必须由调用方明确给出，服务端不会按引用的前缀去猜。<code>confirmation</code> 录音方式 预览创建（录音） 返回的确认引用（<code>cnf_</code> 开头） / <code>preparation</code> 预览创建 返回的准备引用 <code>preparationRef</code> / <code>run</code> 提交创建、提交创建（录音） 返回的任务引用 <code>runRef</code>（<code>run_</code> 开头）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该种类下的原引用（最短 1）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次创建目前的状态。<code>needs_confirm</code> 还没有提交，等待用户确认 / <code>in_progress</code> 已提交，正在生成或正在建员工 / <code>needs_input</code> 生成已完成，等待雇佣（转 预览雇佣） / <code>succeeded</code> 数字员工已建好 / <code>failed</code> 生成失败 / <code>unknown</code> 结果还不确定，不要重新创建，用 查询操作详情 继续查询 / <code>canceled</code> 已取消。除 <code>needs_confirm</code> 外，都是对应操作的状态</span></div></div></div>
<div class="data-row"><div class="data-key"><code>role</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的 <code>role</code>，原样返回。<code>confirmation</code> 确认引用 / <code>preparation</code> 准备引用 / <code>run</code> 任务引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的 <code>ref</code>，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>consumed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这个引用是否已经提交过。<code>true</code> 时不需要也不能再确认，按 <code>operationRef</code> 查进度；<code>false</code> 时 <code>state</code> 为 <code>needs_confirm</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">对应的操作引用，<code>op_</code> 开头。仅 <code>consumed</code> 为 <code>true</code> 时返回，交给 查询操作详情</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成平台的任务引用。已知时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>preparationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">准备引用。已知时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音方式的确认引用。已知时返回；<code>role</code> 为 <code>confirmation</code> 且尚未提交时就是请求里的 <code>ref</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">新签发（或仍然有效）的确认令牌，交给 提交创建。仅 <code>role</code> 为 <code>preparation</code> 且尚未提交时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，原样展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“确认创建数字员工”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认的过期时间，RFC 3339 格式（UTC）。带 <code>confirmToken</code> 时是令牌的过期时间</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目。<code>role</code> 为 <code>preparation</code> 时与 预览创建 的卡片相同；<code>role</code> 为 <code>confirmation</code> 时只有一项“说明：沿用原来的录音确认，不会新建任务”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>role</code> 不是三个取值之一，或 <code>ref</code> 与 <code>role</code> 对不上（例如把任务引用当成确认引用传）。<code>userMessage</code> 为“引用角色不匹配，不会按前缀猜测。”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用不存在、属于别的用户或企业，或已经提交过但找不到对应的操作。不区分这几种情况，避免泄露引用是否存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">引用尚未提交，而创建数字员工当前未开放。已提交的创建不受影响，仍可找回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>role</code> 为 <code>preparation</code> 时，生成平台认为这份定稿内容已过期。回到 预览创建 重新预览</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/recover" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role": "run", "ref": "run_8a6f3c1e9b2d4f70"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "role": "run",
    "ref": "run_8a6f3c1e9b2d4f70",
    "consumed": true,
    "operationRef": "op_5d41402abc4b2a76b9719d911017c592",
    "runRef": "run_8a6f3c1e9b2d4f70",
    "preparationRef": "spr_7b1e9c3a5d2f4e6a"
  },
}
```

### 业务说明

- 三种返回：
  1. `consumed` 为 `true`：创建已经提交过。返回对应操作的 `state` 和 `operationRef`，接下来用 查询操作详情。
  2. `consumed` 为 `false`、带 `confirmToken`（`role` 为 `preparation`）：还没提交。把卡片给用户确认后，用 `confirmToken` 调 提交创建。
  3. `consumed` 为 `false`、不带 `confirmToken`（`role` 为 `confirmation`）：还没提交。把卡片给用户确认后，用原来的 `confirmationRef` 调 提交创建（录音）。这时 `confirm.expiresAt` 只是展示用的时间，原确认是否过期以 提交创建（录音） 的结果为准。
- 尚未提交的准备引用的响应示例：

  ```json
  {
    "state": "needs_confirm",
    "role": "preparation",
    "ref": "spr_7b1e9c3a5d2f4e6a",
    "consumed": false,
    "preparationRef": "spr_7b1e9c3a5d2f4e6a",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c4b6d",
    "confirm": {
      "title": "确认创建数字员工",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {"label": "企业", "value": "星河口腔医疗有限公司"},
        {"label": "名称", "value": "售前顾问"},
        {"label": "生成方式", "value": "录音生成"},
        {"label": "有效录音", "value": "3"}
      ]
    }
  }
  ```
- 本接口只读取和关联已有记录，不会让生成平台开始新的生成。
- 请求体只接受 `role`、`ref` 两个字段，多传会返回 `INVALID_ARGUMENT`。

## 预览雇佣

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/operations/{operationRef}/hire-preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。操作必须是自己（同一个安装、用户、企业）提交的创建操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">生成完成后，校验用户选的计费方式、品牌名和数字员工名，返回给用户看的确认卡片、收费说明和一次性的确认令牌。不建员工，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认操作已到 <code>state</code> 为 <code>needs_input</code>、<code>phase</code> 为 <code>awaiting_hire</code>，（自动雇佣被拒后）。请求体各字段都可省略：不传计费方式由平台决定，不传品牌不填，员工名默认取生成时给的岗位名</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交到同一个操作</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建操作的引用，即 提交创建 返回的 <code>operationRef</code>（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>pricingMode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">选填，不传由平台按标杆决定。传了必须是该操作 <code>result_projection.hire.pricingOptions</code> 里列出的一种。<code>effect</code> 按效果付费（按意向，部分员工另按加微计费） / <code>seat</code> 按坐席付费（按坐席每月计费）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>brandName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">品牌名，选填，不传不填（最长 64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentPosition</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名。不传或为空时用 <code>result_projection.hire.defaultPosition</code>（最长 40）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建操作的引用，同请求路径</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。只能交给同一个操作的 提交雇佣，只能用一次</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式（UTC）。最长为签发后 10 分钟，员工配置更早过期时以更早的为准</span></div></div></div>
<div class="data-row"><div class="data-key"><code>title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“确认创建数字员工”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示：数字员工名、品牌名、计费方式（品牌名、计费方式只在请求里传了才有）；有参考标杆时再加“标杆”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容。“计费方式”为方式名加单价，如“按效果付费 ¥6/意向”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片下方的收费说明，逐条展示给用户，不要省略：员工建出后进入培训中；培训中不收意向费、坐席费，正式上岗后开始收费；另收的通话算力费和电话费；员工配置的有效期</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该操作不是创建数字员工的操作，或还没到等待雇佣这一步（仍在生成、已经建好、已失败等）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PRICING_MODE_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持所选计费方式，请换一种。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>pricingMode</code> 不在该操作可选的计费方式里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>STAFF_CONFIG_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">员工配置已超过 24 小时失效，需要重新创建，会重新收费。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成出来的员工配置已过期，不能再雇佣。需要重新生成（重新收费）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作不存在，或不是当前安装、用户、企业提交的</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/operations/op_5d41402abc4b2a76b9719d911017c592/hire-preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "pricingMode": "effect",
    "brandName": "星河口腔",
    "agentPosition": "种植牙售前顾问"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "operationRef": "op_5d41402abc4b2a76b9719d911017c592",
    "confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f",
    "title": "确认创建数字员工",
    "items": [
      {"label": "数字员工名", "value": "种植牙售前顾问"},
      {"label": "品牌名", "value": "星河口腔"},
      {"label": "计费方式", "value": "按效果付费 ¥6/意向"},
      {"label": "标杆", "value": "口腔顾问"}
    ],
    "notes": [
      "创建后员工进入培训中",
      "培训中不收意向费、坐席费；在管理平台正式上岗后，按所选计费方式（按效果付费 ¥6/意向）收费",
      "按服务付费时，仅外呼收取 0.10 元/分钟的服务费，呼入不收此项。正式上岗后，三种计费方式都另收通话的算力费（0.07 元/接通分钟）和电话费（0.12–0.15 元/分钟，使用自备线路的不收电话费）",
      "员工配置有效期至 12-07 18:00，过期需要重新生成并重新收费"
    ],
    "expiresAt": "2026-12-06T10:40:00Z"
  },
}
```

### 业务说明

- 这一步对用户展示为“创建数字员工”，卡片标题也是“确认创建数字员工”；“雇佣”是接口上的叫法。
- 本接口的卡片是平铺的：`title`、`items`、`notes` 直接在 `data` 下，没有包在 `confirm` 里，这一点与 预览创建 不同。
- 本接口会先向生成平台核对操作的最新状态，所以即使调用方没有先调 查询操作详情，状态也是准的。要指定计费方式时，可选项从 查询操作详情 的 `result_projection.hire.pricingOptions` 里取，每项有 `mode`（传给 `pricingMode`）、`label`（方式名）、`price`（单价文本）；一般不传。
- 重复预览：参数完全相同、且上一次的令牌还没用过也没过期时，返回同一个 `confirmToken`。
- 确认令牌绑定操作、员工配置、计费方式、品牌名和数字员工名。用户改了任何一项，都要重新预览。
- `notes` 里的到期时间按北京时间显示，格式为“月-日 时:分”。
- `brandName` 去掉首尾空白后不能为空。

## 提交雇佣

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/operations/{operationRef}/hire</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览雇佣时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交雇佣。服务端向平台发起一次建员工的请求，并把结果记在同一个创建操作上，返回这个操作的最新状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code>，路径里的 <code>operationRef</code> 必须是同一个操作</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回的 <code>state</code> 为 <code>in_progress</code> 或 <code>unknown</code> 时，用它继续查询同一个操作，直到出结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上岗状态</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好后用 <code>result_projection.agentRef</code> 查询新员工的上岗状态；新员工处于培训中</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览电话试拨</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好后可以用 <code>result_projection.agentRef</code> 让新员工打电话试试</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建操作的引用，必须与 预览雇佣 预览时的是同一个（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览雇佣 返回的确认令牌（最短 8）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，同请求路径里的 <code>operationRef</code>（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作种类，固定为 <code>staff_create</code>（创建数字员工）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>owner_user</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">发起这个操作的用户 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>owner_corp</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">发起这个操作的企业 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>params_digest</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交创建时参数的摘要，排查问题用，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交创建时的费用说明（生成费用的预估文本），如“0.6 元（预估）”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作状态。本接口可能返回：<code>succeeded</code> 数字员工已建好 / <code>in_progress</code> 平台正在建员工，用 查询操作详情 继续查询 / <code>unknown</code> 请求已发出但没有拿到明确结果，员工可能已经建出，不要重新预览或提交，用 查询操作详情 查询 / <code>needs_input</code> 平台报告这次没有建成，操作回到等待雇佣，可以从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phase</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">细分阶段。本接口可能返回：<code>delivering</code> 员工已建好，正在收尾 / <code>hiring</code> 正在建员工或结果未知 / <code>awaiting_hire</code> 等待雇佣</span></div></div></div>
<div class="data-row"><div class="data-key"><code>upstream_refs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这个操作关联的生成平台引用，排查问题用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactTitle</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（只出现在调优操作上）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（只出现在调优操作上）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactNote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回（只出现在调优操作上）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>created_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的创建时间，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updated_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作最近一次更新的时间，RFC 3339 格式</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期。回到 预览雇佣 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌不是雇佣的令牌、不属于这个操作、提交者与预览者不一致，或预览之后操作的状态或员工配置已经变化。用 查询操作详情 看清当前状态后再决定是否重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>STAFF_CONFIG_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">员工配置已超过 24 小时失效，需要重新创建，会重新收费。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工配置已过期，没有建员工，操作变为失败。需要重新生成（重新收费）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>TRAINING_LIMIT_REACHED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">企业培训中的数字员工已达上限，请先到管理平台上线或解雇员工后再创建。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业名下培训中的数字员工已达上限，没有建员工。让用户先在管理平台处理已有的培训中员工，再从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PRICING_MODE_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持所选计费方式，请换一种。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台不接受所选的计费方式，没有建员工。换一种方式从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台正在用这份配置建员工。不要立刻重复提交；稍后用 查询操作详情 查看，仍在等待雇佣时再从 预览雇佣 重新预览提交，平台对同一份员工配置不会重复建员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作不存在或不属于当前安装、用户、企业；员工配置不属于当前企业或已被其他企业使用；或企业已清算</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台以其它业务原因拒绝，原话在错误的 <code>upstreamMessage</code> 里。没有建员工，可以从 预览雇佣 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">平台暂时不可用，可以确定没有建员工。稍后从 预览雇佣 重新预览再提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/operations/op_5d41402abc4b2a76b9719d911017c592/hire" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_9e2c4b6d3f9a1c7e5b2d4a6f8e0c1b3d5a7f"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "ref": "op_5d41402abc4b2a76b9719d911017c592",
    "kind": "staff_create",
    "owner_user": "700000000000001",
    "owner_corp": "900000000000001",
    "params_digest": "6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b",
    "quote": "0.6 元（预估）",
    "state": "succeeded",
    "phase": "delivering",
    "upstream_refs": ["spr_7b1e9c3a5d2f4e6a"],
    "result_projection": {
      "operationRef": "op_5d41402abc4b2a76b9719d911017c592",
      "preparationRef": "spr_7b1e9c3a5d2f4e6a",
      "runRef": "run_8a6f3c1e9b2d4f70",
      "workspaceRef": "ws_ef72a1296403418c",
      "name": "种植牙售前顾问",
      "staffId": "200000000000001",
      "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
      "hire": {
        "status": "succeeded",
        "bound": true,
        "benchmarkName": "口腔顾问",
        "defaultBrand": "星河口腔",
        "defaultPosition": "售前顾问",
        "opening": "您好，这里是星河口腔，请问是王女士吗？",
        "expiresAt": "2026-12-07T10:00:00Z",
        "expired": false,
        "pricingOptions": [
          {"mode": "effect", "label": "按效果付费", "price": "¥6/意向"},
          {"mode": "seat", "label": "按坐席付费", "price": "¥750/坐席/月"}
        ]
      }
    },
    "created_at": "2026-12-06T10:00:30Z",
    "updated_at": "2026-12-06T10:31:12Z"
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再建一个员工，而是返回这个操作的最新状态。网络超时后用同一个令牌重发是安全的。
- 平台建员工是同步的，最长可能要一分多钟。HTTP 客户端的超时建议不少于 100 秒。
- `state` 为 `unknown` 时仍是成功响应（`ok` 为 `true`）。之后用 查询操作详情 查询同一个操作，服务端会向平台核对员工到底建没建出；不要重新预览再提交。
- 本接口不扣费。建出的数字员工处于培训中，培训中可以试打和调优；在管理平台正式上岗后才开始按所选计费方式收费。
- 响应示例只列了 `result_projection` 里与雇佣有关的部分，实际还带有生成阶段留下的进度、费用等字段，见 查询操作详情。其中 `hire` 下还有服务端内部使用的配置标识，调用方不要依赖。
- 返回上面的错误码（`STAFF_CONFIG_EXPIRED` 除外）时，操作回到等待雇佣的状态，原确认令牌作废，重新从 预览雇佣 预览即可。
- 字段名是下划线风格（`owner_user`、`result_projection`、`created_at`），与操作进度模块的 查询操作列表 / 查询操作详情 一致，和本模块其它接口的驼峰风格不同。



# 创建数字员工：录音方式

## 使用场景与调用顺序

只用通话录音创建数字员工的录音方式。它仍是当前支持的创建路径：适合只有录音、还没有企业资料或其它创建依据的场景。需要同时提交企业资料、标杆、参考员工或业务描述时，优先使用材料流程：登记材料 ～ 重试材料处理 传材料，预览创建 / 提交创建 预览和提交，预览雇佣 / 提交雇佣 雇佣。上游契约缺失或仍为 legacy 时，系统也会保留录音方式作为兼容回退。

**与材料流程的关系**

<div class="data-list">
<div class="data-row"><div class="data-key">能用的输入</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">只有录音</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">录音、企业资料、标杆、参考员工、业务描述</span></div></div></div>
<div class="data-row"><div class="data-key">上传</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">登记录音、完成录音上传</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">登记材料、完成材料上传</span></div></div></div>
<div class="data-row"><div class="data-key">查处理进度</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">查询草稿详情 草稿详情里的 <code>recordings[].stage</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">查询材料</span></div></div></div>
<div class="data-row"><div class="data-key">预览</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">预览创建（录音），返回确认引用 <code>confirmationRef</code>（<code>cnf_</code> 开头），没有确认卡片，由调用方自己拼</span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">预览创建，返回确认卡片和确认令牌 <code>confirmToken</code>（<code>cfm_</code> 开头）</span></div></div></div>
<div class="data-row"><div class="data-key">提交</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">提交创建（录音），凭 <code>confirmationRef</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">提交创建，凭 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">防重</div><div class="data-details"><div class="data-detail"><span class="data-label">录音方式（本模块）</span><span class="data-value">每个写请求带 <code>Idempotency-Key</code></span></div><div class="data-detail"><span class="data-label">材料流程</span><span class="data-value">靠确认令牌</span></div></div></div>
</div>

两边的草稿是同一种草稿（创建草稿 创建），提交之后都落到同一种操作上，用 查询操作详情 查进度。两种确认凭据不能混用：`confirmationRef` 只能交给 提交创建（录音），`confirmToken` 只能交给 提交创建。

**谁在用**


**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">查询创建能力：是否开放、支持的录音格式、单个文件大小上限、最少需要几通有效录音</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿 / 查询当前草稿</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">新建草稿，或取当前草稿，拿到 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记录音</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">每个录音文件调一次，提交文件名和大小，拿到 <code>uploadRef</code> 和一次性的上传地址 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成录音上传</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">告诉服务端文件已传完，开始校验和转写</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">轮询，直到每个录音的 <code>recordings[].stage</code> 都走到 <code>ready</code>、<code>duplicate</code> 或 <code>failed</code>，并且 <code>readyCount</code> 达到步骤 1 给出的最少数量</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建（录音）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">让生成平台按当前有效录音定稿，拿到 <code>confirmationRef</code>、有效录音数、费用说明</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建（录音）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmationRef</code> 提交，生成从这里开始并产生费用</span></div></div></div>
<div class="data-row"><div class="data-key">10</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 提交创建（录音） 返回的 <code>operationRef</code> 轮询，后续（等待雇佣、预览雇佣 / 提交雇佣、失败后的 预览重试 / 提交重试）与材料流程相同，见“创建数字员工：提交与雇佣”模块</span></div></div></div>
</div>

**调用方要守住的几条**

- 本模块四个接口都必须带请求头 `Idempotency-Key`：16 到 128 位，只含字母、数字和 `.` `_` `~` `-`，每次用户动作生成一个新的随机值。同一个动作因网络问题重发时用同一个值，这样不会重复登记或重复提交；不同的动作不要复用。
- 步骤 4 的上传地址带签名，等同于一次性的写入凭证：不要打印、不要写日志、不要展示给用户，也不要跟随重定向。
- 上传完成不等于录音可用。只有 `stage` 为 `ready` 且不重复的录音才算有效录音；有效录音不够时 预览创建（录音） 返回 `INVALID_ARGUMENT`，并在错误的 `data.remaining` 里给出还差几通。
- 提交创建（录音） 返回的 `status` 为 `unknown` 时，表示结果不确定，生成可能已经开始。不要再调 预览创建（录音） / 提交创建（录音） 重新创建，用 查询操作详情（或 找回创建进度，`role` 为 `confirmation`）查这次创建的进展。
- 提交会产生费用，按实际消耗从企业余额扣。余额不足时 提交创建（录音） 返回 `INSUFFICIENT_BALANCE`，错误里带当前余额、预估费用和充值地址。

## 登记录音

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/uploads</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能往自己在当前企业下的草稿里登记。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为一个本地录音文件登记上传：提交文件名和大小，返回上传引用和一个带签名的上传地址。只登记，不接收文件内容。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询创建能力</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取支持的录音格式和单个文件大小上限，上传前先在本地检查</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建草稿</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">创建草稿，拿到路径里的 <code>workspaceRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成录音上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>put</code> 把文件传到对象存储后，用返回的 <code>uploadRef</code> 通知完成</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，录音和企业资料都能登记。新接入请用它</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用，来自 创建草稿 / 查询当前草稿 / 查询草稿详情 的 <code>workspaceRef</code>。<code>ws_</code> 和 <code>drf1_</code> 两种形式都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次登记一个文件生成一个新的随机值。同一个文件的登记请求因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名（不含路径）。生成平台按它判断格式，不支持的格式会被拒绝（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>size</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件大小，单位字节。必须与之后实际上传的字节数一致（取值 1～1073741824）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentType</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件的 MIME 类型，如 <code>audio/mpeg</code>。可以不传（长度 1～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传引用，<code>up_</code> 开头。作为 完成录音上传 路径里的 <code>uploadRef</code>；走材料流程时也可以放进 预览创建 的 <code>materialRefs</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，登记时一般不返回（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份录音当前的处理阶段，上游没有给出时为 <code>uploaded</code>。<code>uploaded</code> 已登记，等待上传和处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有录音重复 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示，说明上传后会对录音做转写和分析、可能产生费用。上游没有给出时为“上传后将对录音进行转写与分析，可能产生费用。”（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步，由生成平台给出，登记时一般不返回。<code>none</code> 没有特别建议 / <code>upload_more</code> 还需要补传录音 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传指令。调用方照此把文件原始字节传到对象存储。带签名，不要打印或记录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传地址，HTTPS，带签名（长度 12～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">HTTP 方法，固定为 <code>PUT</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传时必须原样带上的请求头</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头名称（长度 1～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头的值（长度 0～4096）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传地址的有效期，单位秒。上游没有给出时不返回（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括生成平台拒绝这个文件（格式不支持、大小不合要求等），原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了内容不同的请求上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">生成平台的上传存储没有配置好。重试不会好，需要联系管理员</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/uploads" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 6f1c2a9e4b7d4f0a8c3e5d7b9a1f2c4e" \
  -H "Content-Type: application/json" \
  -d '{
    "filename": "回访录音-01.mp3",
    "size": 1843200,
    "contentType": "audio/mpeg"
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "uploadRef": "up_3c9d1e5f7a2b4c6d",
    "workspaceRef": "ws_ef72a1296403418c",
    "stage": "uploaded",
    "notice": "上传后将对录音进行转写与分析，可能产生费用。",
    "put": {
      "url": "https://example-bucket.oss-cn-beijing.aliyuncs.com/uploads/up_3c9d1e5f7a2b4c6d?Expires=1796551200&Signature=EXAMPLE",
      "method": "PUT",
      "headers": [
        {"name": "Content-Type", "value": "audio/mpeg"}
      ],
      "expiresIn": 900
    }
  },
}
```

### 业务说明

- 拿到 `put` 之后的上传由调用方直接对对象存储发起，例如：

  ```bash
  curl -X PUT "$PUT_URL" \
    -H "Content-Type: audio/mpeg" \
    --data-binary @回访录音-01.mp3
  ```

  `put.headers` 里的每一项都要原样带上；不要带 `Authorization`；`Content-Length` 必须等于登记的 `size`；对象存储返回 2xx 才算成功。
- 上传地址只在登记的响应里出现一次，完成录音上传 和 查询草稿详情 都不会再返回它。地址过期或丢失时重新登记。
- 一个文件登记一次。服务端不接收文件内容，请求体超过 64 KiB 会被拒绝。
- 登记本身不扣费；提示里说的费用发生在之后的生成阶段。
- 请求体里出现上面没有列出的字段（包括 `userId`、`corpId` 这类身份字段）会返回 `INVALID_ARGUMENT`。身份一律取自令牌。

## 完成录音上传

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/uploads/{uploadRef}/complete</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。上传引用必须是自己登记的，且属于请求体里的那个草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">文件传到对象存储之后，通知服务端这份录音已上传完，生成平台随即开始校验和转写。返回录音当前的处理阶段。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记录音</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>uploadRef</code>，以及上传文件用的 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">轮询草稿详情里的 <code>recordings[].stage</code> 和 <code>readyCount</code>，等录音处理完</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建（录音）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">有效录音够数后预览创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成材料上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传引用，即 登记录音 返回的 <code>uploadRef</code>（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次通知完成生成一个新的随机值（不要复用登记时的那个）。因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份录音所属的草稿引用，必须与登记时的草稿一致（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>uploadRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传引用，同请求路径（长度 11～67，格式 <code>^up_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头。生成平台为这份录音建好记录后才有（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">保留字段，一般不返回（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这份录音当前的处理阶段。<code>uploaded</code> 已上传，等待处理 / <code>verifying</code> 校验中 / <code>transcribing</code> 转写中 / <code>ready</code> 处理完成，可用于创建 / <code>duplicate</code> 与草稿里已有录音重复，不计入有效录音 / <code>failed</code> 处理失败</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记时的文件名（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否与草稿里别的录音重复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示，同 登记录音 的 <code>notice</code>（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。生成平台没有给出时，<code>stage</code> 为 <code>ready</code> 返回 <code>none</code>，其余返回 <code>upload_more</code>。<code>none</code> 没有特别建议 / <code>upload_more</code> 这份录音还不能用于创建（还在处理或不可用），需要等待或补传 / <code>confirm</code> 可以进入确认 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上传引用不存在、不是自己登记的，或与请求体里的 <code>workspaceRef</code> 不属于同一个草稿。不区分这几种情况</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括对象存储里找不到这个文件（还没传或没传成功）、实际大小与登记的不一致，原话在错误的 <code>upstreamMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿或这份上传已删除</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了内容不同的请求上</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/uploads/up_3c9d1e5f7a2b4c6d/complete" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 9a1f2c4e6f1c2a9e4b7d4f0a8c3e5d7b" \
  -H "Content-Type: application/json" \
  -d '{"workspaceRef": "ws_ef72a1296403418c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "uploadRef": "up_3c9d1e5f7a2b4c6d",
    "workspaceRef": "ws_ef72a1296403418c",
    "recordingRef": "rec_5e7a9c1b3d2f4a60",
    "stage": "verifying",
    "filename": "回访录音-01.mp3",
    "duplicate": false,
    "notice": "上传后将对录音进行转写与分析，可能产生费用。",
    "nextAction": "upload_more"
  },
}
```

### 业务说明

- 本接口返回成功只表示生成平台收下了这份录音，不表示录音可用。校验和转写是异步的，之后用 查询草稿详情 看 `recordings[].stage`。
- 刚通知完成时 `nextAction` 通常是 `upload_more`，意思是“这份录音还没处理完”，不是要求再传一份。是否需要补传，以 查询草稿详情 的 `readyCount` 和 预览创建（录音） 的结果为准。
- 响应里不会有上传地址和签名，也不会有转写文本。
- 必须在文件确实传到对象存储之后再调用。

## 预览创建（录音）

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/workspaces/{workspaceRef}/prepare</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能预览自己在当前企业下的草稿。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">让生成平台按草稿里当前的有效录音定稿，返回一个确认引用和有效录音数、费用说明，供调用方向用户确认。不开始生成，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成录音上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音上传并通知完成</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询草稿详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认录音已处理完、<code>readyCount</code> 达到最少数量</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建（录音）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmationRef</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，返回现成的确认卡片和确认令牌</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">找回创建进度</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">丢了后续结果时，可凭 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code>）找回进度</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用。<code>ws_</code> 和 <code>drf1_</code> 两种形式都接受（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次预览生成一个新的随机值。因网络问题重发时用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认引用，<code>cnf_</code> 开头。交给 提交创建（录音） 提交，只能用一次。它不是材料流程的确认令牌，不能交给 提交创建（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>corpId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前登录企业的 ID（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>enterpriseName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前登录企业的名称，展示给用户确认“给哪家企业创建”（长度 1～256）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>readyCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">有效录音数：处理完成且不重复的录音数量（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次定稿采用的录音。提交时生成平台会核对它们没有变化</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].recordingRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音引用，<code>rec_</code> 开头（长度 12～68，格式 <code>^rec_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recordings[].version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">录音内容的版本指纹，不是转写文本（长度 8～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认引用的过期时间，RFC 3339 格式，由生成平台给出</span></div></div></div>
<div class="data-row"><div class="data-key"><code>costNotice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用说明，展示给用户。上游没有给出时为“创建数字员工将对录音进行分析并可能产生费用。”（长度 1～512）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成费用的预估。上游没有给出完整的金额、币种和依据时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额，十进制字符串，如 <code>12.50</code>（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">币种，如 <code>CNY</code>（长度 3～8）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.basis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额的依据，由生成平台给出，如 <code>yanling_estimate</code>（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.isEstimate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否为预估值。为 <code>true</code> 时实际扣费以实际消耗为准</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步，正常为 <code>confirm</code>。<code>confirm</code> 向用户确认后提交 提交创建（录音） / <code>none</code> 没有特别建议 / <code>upload_more</code> 需要补传录音 / <code>wait</code> 等待处理完成 / <code>retry_prepare</code> 重新预览 / <code>retry_create</code> 重试创建 / <code>reconcile</code> 需要人工核对 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，最常见的是有效录音不足。这时错误的 <code>data.nextAction</code> 为 <code>upload_more</code>，<code>data.remaining</code> 是还差的通数，<code>userMessage</code> 提示补充录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份草稿已有一次创建在进行。响应头 <code>Retry-After</code> 给出建议的等待秒数；用 查询操作列表 / 查询操作详情 查看进度，不要再预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">草稿已删除或不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了不同的草稿上</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/workspaces/ws_ef72a1296403418c/prepare" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 2c4e6f1c2a9e4b7d4f0a8c3e5d7b9a1f" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
    "workspaceRef": "ws_ef72a1296403418c",
    "corpId": "900000000000001",
    "enterpriseName": "星河口腔医疗有限公司",
    "readyCount": 3,
    "recordings": [
      {"recordingRef": "rec_5e7a9c1b3d2f4a60", "version": "9f2c4e6a8b0d1f3e"},
      {"recordingRef": "rec_6f8b0d2c4e3a5b71", "version": "1a3c5e7f9b2d4f60"},
      {"recordingRef": "rec_7a9c1e3d5f4b6c82", "version": "2b4d6f8a0c3e5a71"}
    ],
    "expiresAt": "2026-12-06T10:30:00Z",
    "costNotice": "创建数字员工将对录音进行分析并可能产生费用。",
    "estimatedCost": {"amount": "12.50", "currency": "CNY", "basis": "yanling_estimate", "isEstimate": true},
    "nextAction": "confirm"
  },
}
```

### 业务说明

- 请求体是空对象 `{}`。带了任何字段都会返回 `INVALID_ARGUMENT`。
- 这条流程的请求里不带员工名称和企业信息。需要指定名称、企业信息、标杆时请用材料流程（预览创建）。
- 预览之后如果录音有增减，原来的 `confirmationRef` 提交时会被拒绝，需要重新预览。

## 提交创建（录音）

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/creation/runs</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。确认引用必须是自己在当前企业下预览得到的。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认引用提交创建。生成平台受理后开始生成，返回这次生成任务和对应操作的引用；生成是异步的，结果用 查询操作详情 查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览创建（录音）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用返回的 <code>operationRef</code> 轮询进度，直到出结果或进入等待雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">自动雇佣被拒、操作变为 <code>needs_input</code>（<code>phase</code> 为 <code>awaiting_hire</code>）后重新雇佣，与材料流程相同</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">找回创建进度</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">没拿到响应时，可凭 <code>confirmationRef</code>（<code>role</code> 为 <code>confirmation</code>）找回这次创建</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料流程里对应的接口，凭确认令牌提交</span></div></div></div>
</div>

### 请求参数

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，用户每确认一次生成一个新的随机值。因网络问题重发时必须用同一个值（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览创建（录音） 返回的确认引用，<code>cnf_</code> 开头。只能提交一次（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>runRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成任务的引用，<code>run_</code> 开头（长度 12～68，格式 <code>^run_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workspaceRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">草稿引用（长度 11～67，格式 <code>^(ws_[A-Za-z0-9_-]{8,64}\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次提交用掉的确认引用（长度 12～68，格式 <code>^cnf_[A-Za-z0-9_-]{8,64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用。作为 查询操作详情 路径里的 <code>operationRef</code> 查询进度；后续雇佣（预览雇佣 / 提交雇佣）也用它（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成任务的状态。<code>accepted</code> 已受理，尚未开始 / <code>running</code> 生成中 / <code>paused</code> 已暂停 / <code>completed</code> 生成完成 / <code>failed</code> 生成失败 / <code>unknown</code> 结果不确定，不要重新提交，用 查询操作详情 查询。刚提交时通常是 <code>accepted</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>phase</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成任务所处的阶段，由生成平台给出。<code>preparing</code> 准备中 / <code>analyzing</code> 分析录音 / <code>generating</code> 生成话术 / <code>assembling</code> 组装员工配置 / <code>delivering</code> 交付中</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建好的数字员工的平台 ID。刚提交时没有（长度 1～20，格式 <code>^[0-9]{1,20}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>position</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工的名称。生成平台给出后才有（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>corpId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前登录企业的 ID（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成费用的预估。上游没有给出金额时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额，十进制字符串（长度 1～32）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">币种，如 <code>CNY</code>（长度 3～8）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.basis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额的依据，由生成平台给出（长度 1～64）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>estimatedCost.isEstimate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否为预估值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议的下一步。<code>accepted</code>、<code>running</code> 时为 <code>wait</code>。<code>wait</code> 等待生成，用 查询操作详情 轮询 / <code>none</code> 没有特别建议 / <code>retry_create</code> 生成失败，可以重试（重试入口见操作进度模块的 预览重试） / <code>reconcile</code> 结果需要人工核对 / <code>retry_prepare</code> 重新预览 / <code>upload_more</code> 需要补传录音 / <code>confirm</code> 需要确认 / <code>login</code> 需要登录 / <code>reauthorize</code> 需要重新授权</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认引用已过期。回到 预览创建（录音） 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后草稿里的录音发生了变化。回到 预览创建（录音） 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_BALANCE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">余额不足，请先充值后再继续。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">企业余额不足以支付生成费用，没有开始生成。错误的 <code>data</code> 里带 <code>balance</code>（当前余额）、<code>estimateCost</code>（预估费用）、<code>rechargeUrl</code>（充值地址）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份草稿已有一次创建在进行。响应头 <code>Retry-After</code> 给出建议的等待秒数；用 查询操作列表 / 查询操作详情 查看进度</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个 <code>Idempotency-Key</code> 被用在了不同的确认引用上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除格式错误外，还包括生成平台要求先重新预览（确认引用无效）。这时错误的 <code>data.nextAction</code> 为 <code>retry_prepare</code></span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/creation/runs" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 4b7d4f0a8c3e5d7b9a1f2c4e6f1c2a9e" \
  -H "Content-Type: application/json" \
  -d '{"confirmationRef": "cnf_4b7d4f0a8c3e5d7b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "runRef": "run_8a6f3c1e9b2d4f70",
    "workspaceRef": "ws_ef72a1296403418c",
    "confirmationRef": "cnf_4b7d4f0a8c3e5d7b",
    "operationRef": "op_5d41402abc4b2a76b9719d911017c592",
    "status": "accepted",
    "phase": "preparing",
    "corpId": "900000000000001",
    "estimatedCost": {"amount": "12.50", "currency": "CNY", "basis": "yanling_estimate", "isEstimate": true},
    "nextAction": "wait"
  },
}
```

### 业务说明

- 响应成功（`ok` 为 `true`）只表示生成平台受理了，不表示数字员工已建好。是否建好以 查询操作详情 的操作状态为准。
- 提交成功后，服务端会把这次创建记成一个操作，所以可以用 `operationRef` 调 查询操作详情；之后的等待雇佣、雇佣、失败重试都与材料流程一致。
- 一个确认引用只能开始一次生成。按契约约定，已经提交过的确认引用再次提交时（即使换了 `Idempotency-Key`）返回原来的那次生成任务，不会重复生成；这一点由生成平台保证。
- `status` 为 `unknown` 时不要重新预览、重新提交，否则可能重复生成、重复扣费。
- 费用按实际消耗从企业余额扣除，预估金额仅供参考。
- 请求体只接受 `confirmationRef` 一个字段，多传（包括 `userId`、`corpId` 这类身份字段）会返回 `INVALID_ARGUMENT`。



# 上岗状态与版本

## 使用场景与调用顺序

对自己名下的数字员工做两类管理：调整上岗状态（上岗、开工、休息、下岗培训、解雇），以及查看版本、把员工撤销到上一个可回退的版本。两类写操作都是“预览 → 用户确认 → 提交”，提交后得到一条服务端操作记录。

**适用场景**

- 用户问“这个员工现在上岗了吗”“让它上岗 / 先休息 / 下岗培训”。
- 用户调优后不满意，想看有哪些版本，或者撤销到上一个版本。

**调用顺序：上岗状态**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">找到自己名下的数字员工，拿到 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上岗状态</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">读当前状态 <code>workStatus</code> 和此刻可以做的调整 <code>actions</code></span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览上岗状态变更</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交要做的 <code>action</code>，拿到确认卡片和 <code>confirmToken</code>。这一步不改状态</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片（含 <code>confirm.notes</code> 里的计费、停工提示）原样展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交上岗状态变更</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交。<code>state</code> 为 <code>succeeded</code> 即已生效；为 <code>unknown</code> 时转步骤 6</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">仅 <code>unknown</code> 时需要：用 <code>operationRef</code> 查询，服务端读员工当前状态来判定这次调整是否生效</span></div></div></div>
</div>

各状态下可以做的调整（服务端按此校验，不在表里的组合返回 `ACTION_NOT_AVAILABLE`）：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>prepare</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">培训中</span></div><div class="data-detail"><span class="data-label">可用的 <code>action</code></span><span class="data-value"><code>toWork</code> 上岗、<code>dismiss</code> 解雇</span></div></div></div>
<div class="data-row"><div class="data-key"><code>paused</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">暂停中</span></div><div class="data-detail"><span class="data-label">可用的 <code>action</code></span><span class="data-value"><code>start</code> 开工、<code>toTrain</code> 下岗培训</span></div></div></div>
<div class="data-row"><div class="data-key"><code>active</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">工作中</span></div><div class="data-detail"><span class="data-label">可用的 <code>action</code></span><span class="data-value"><code>rest</code> 休息、<code>toTrain</code> 下岗培训</span></div></div></div>
<div class="data-row"><div class="data-key"><code>completed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已完成</span></div><div class="data-detail"><span class="data-label">可用的 <code>action</code></span><span class="data-value"><code>rest</code> 休息、<code>toTrain</code> 下岗培训</span></div></div></div>
<div class="data-row"><div class="data-key"><code>offline</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已解雇</span></div><div class="data-detail"><span class="data-label">可用的 <code>action</code></span><span class="data-value">无</span></div></div></div>
</div>

**调用顺序：版本与回退**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询版本列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">读版本列表、当前版本 <code>baseVersion</code>，以及能否撤销（<code>actions</code> 里有 <code>revert</code>；不能时 <code>blocked</code> 给出原因）</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览版本回退</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">请求体为空，回退目标由服务端按版本列表确定。拿到确认卡片和 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">展示确认卡片，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交版本回退</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，得到 <code>staff_revert</code> 操作。<code>state</code> 为 <code>succeeded</code> 即已完成；为 <code>unknown</code> 时转步骤 5</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">仅 <code>unknown</code> 时需要：用 <code>operationRef</code> 查询最终结果</span></div></div></div>
</div>

**调用方要守住的几条**

- 两组接口要求的授权范围不同：上岗状态（查询上岗状态 ～ 提交上岗状态变更）要 `owned:control`；版本与回退（查询版本列表 ～ 提交版本回退）要 `staff:read` / `staff:update`。令牌缺少范围时返回 `INSUFFICIENT_SCOPE`，需要用户重新登录授权。
- `state` 为 `unknown` 表示请求已发给上游但没有拿到明确答复，变更可能已经生效。不要重新预览再提交，只用 查询操作详情 查这一次操作。
- 同一个 `confirmToken` 重复提交不会再执行一次，而是返回第一次的结果。
- 回退不能指定目标版本，也不能指定回退后的内容；只有培训中的员工可以回退。回退不会删除版本，而是在原版本之后生成一个内容等于目标版本的新版本。
- 上岗、开工后员工会按工作时段真实拨打或接听并产生费用；解雇后暂不支持恢复。这些提示在确认卡片的 `confirm.notes` 里，必须让用户看到。

## 查询上岗状态

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能查当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">读取自己名下一个数字员工的当前上岗状态，以及此刻可以做的状态调整。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">在自己名下的数字员工里找到要查看的员工，取它的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览上岗状态变更</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从 <code>actions</code> 里选一个 <code>action</code> 去预览</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，必须是自己名下的数字员工（不能是标杆）（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>succeeded</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，同请求路径里的 <code>agent</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前上岗状态。<code>prepare</code> 培训中 / <code>active</code> 工作中 / <code>paused</code> 暂停中 / <code>completed</code> 已完成 / <code>offline</code> 已解雇</span></div></div></div>
<div class="data-row"><div class="data-key"><code>statusLabel</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">状态的中文名称，可直接展示。遇到上表以外的状态值时，原样返回该状态值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">此刻可以做的调整，按展示顺序排列。没有可做的调整时为空数组（如已解雇）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调整的标识，作为 预览上岗状态变更 请求体的 <code>action</code>。<code>toWork</code> 上岗 / <code>start</code> 开工 / <code>rest</code> 休息 / <code>toTrain</code> 下岗培训 / <code>dismiss</code> 解雇</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调整的中文名称，可直接展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].enabled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否可用。当前返回的项都为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不可用的原因。当前不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆而不是自己名下的数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "workStatus": "prepare",
    "statusLabel": "培训中",
    "actions": [
      {"action": "toWork", "label": "上岗", "enabled": true},
      {"action": "dismiss", "label": "解雇", "enabled": true}
    ]
  },
}
```

### 业务说明

- 状态每次都实时读取，不缓存。
- `actions` 只列当前状态下允许的调整，规则见本模块开头的表。

## 预览上岗状态变更

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status/preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。只能操作当前企业名下的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验某个状态调整此刻是否可做，返回给用户看的确认卡片和一次性的确认令牌。不改变员工状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上岗状态</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从 <code>actions</code> 里选出要做的 <code>action</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交上岗状态变更</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要做的调整。<code>toWork</code> 上岗（培训中 → 工作中） / <code>start</code> 开工（暂停中 → 工作中） / <code>rest</code> 休息（工作中或已完成 → 暂停中） / <code>toTrain</code> 下岗培训（暂停中、工作中或已完成 → 培训中） / <code>dismiss</code> 解雇（培训中 → 已解雇）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览时的上岗状态，取值同 查询上岗状态。确认令牌绑定了这个状态，提交时状态变了会被拒绝</span></div></div></div>
<div class="data-row"><div class="data-key"><code>statusLabel</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">状态的中文名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的 <code>action</code>，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actionLabel</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调整的中文名称，如“上岗”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调整本身的费用。状态调整不收费</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>0.0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.free</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。交给 提交上岗状态变更 提交，只能用一次，10 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，如“确认上岗？”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，依次为：员工、当前状态、操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.notes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调整的后果提示（是否开始真实拨打并计费、是否停止工作、能否恢复等），必须展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工当前的状态不允许做这个调整。错误信息里写明当前状态和被拒绝的调整，重新调用 查询上岗状态 取最新状态</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>action</code> 不是五个取值之一，或请求体带了其他字段</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"action": "toWork"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "workStatus": "prepare",
    "statusLabel": "培训中",
    "action": "toWork",
    "actionLabel": "上岗",
    "fee": {"amount": "0.0000", "currency": "CNY", "free": true},
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c",
    "confirm": {
      "title": "确认上岗？",
      "items": [
        {"label": "员工", "value": "售前顾问"},
        {"label": "当前状态", "value": "培训中"},
        {"label": "操作", "value": "上岗"}
      ],
      "notes": [
        "上岗会应用当前版本，平台会检查线路、余额和坐席费",
        "上岗后员工按工作时段开始真实拨打或接听，并按计费方式产生费用"
      ],
      "expiresAt": "2026-12-06T10:10:00Z"
    }
  },
}
```

### 业务说明

- `fee` 说的是“调整状态”这个动作不收费。上岗、开工之后员工真实拨打或接听产生的费用另算，见 `confirm.notes`。
- 确认令牌绑定了员工、调整和预览时的状态。用户要换一种调整时，重新调用本接口。
- 每次预览都签发新的确认令牌。

## 提交上岗状态变更

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/status/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一个安装、同一个用户、同一个企业，且路径里的 <code>agent</code> 与预览时相同。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交状态调整。服务端先重新读取员工状态，与预览时一致才提交，并登记为一条 <code>employee_status</code> 操作。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览上岗状态变更</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>unknown</code> 时，用 <code>operationRef</code> 查询这次操作；服务端读取员工当前状态判定是否生效，不会重新提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上岗状态</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交成功后可再读一次状态确认</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，必须与 预览上岗状态变更 预览时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览上岗状态变更 返回的确认令牌（长度 1～128）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次提交的结果。<code>succeeded</code> 上游已受理这次调整 / <code>unknown</code> 结果不确定，调整可能已经生效，不要重新提交，用 查询操作详情 查询 / <code>in_progress</code> 同一令牌的上一次提交还没有登记结果（仅重复提交时可能出现），用 查询操作详情 查询 / <code>failed</code> 重复提交一个已经失败的令牌时返回，失败原因在 <code>warning</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，<code>ops_emp_</code> 开头，作为 查询操作详情 路径里的操作引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作类型，固定为 <code>employee_status</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交的调整，取值同 预览上岗状态变更 的 <code>action</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>actionLabel</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调整的中文名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>workStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交成功后重新读到的上岗状态，取值同 查询上岗状态。<code>unknown</code> 时，或提交后读取状态失败时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>statusLabel</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>workStatus</code> 的中文名称，<code>workStatus</code> 为空时也为空</span></div></div></div>
<div class="data-row"><div class="data-key"><code>warning</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">平台给出的提醒，需要转告用户（例如已上岗但坐席费未缴）。没有时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调整本身的费用，固定免费</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>0.0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.free</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code></span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是状态调整的令牌、提交者与预览者不是同一个安装、用户、企业、路径里的员工与预览时不同，或员工状态在预览之后已经变化。这次调整没有提交，需要从 查询上岗状态 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是合法的数字员工引用，或引用的是标杆</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">当前企业名下找不到这个数字员工</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/status/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "operationRef": "ops_emp_7c1e5a9d3b2f4e6a8c0d1f3b5a7e9c2d",
    "kind": "employee_status",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "name": "售前顾问",
    "action": "toWork",
    "actionLabel": "上岗",
    "workStatus": "active",
    "statusLabel": "工作中",
    "warning": "",
    "fee": {"amount": "0.0000", "currency": "CNY", "free": true}
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再调整一次，而是返回第一次登记的结果。
- 上游明确拒绝时，本接口直接返回错误，错误信息说明原因；这次操作记为失败，确认令牌作废，要重试需回到 预览上岗状态变更 重新预览。
- `unknown` 的收尾：调用 查询操作详情 时服务端读取员工当前状态，已是目标状态记为成功，仍是原状态记为失败，变成了别的状态也记为失败并说明无法确认。整个过程不会重新提交。
- `workStatus` 是提交后实际读回的状态，不是按调整推算的目标状态。

## 查询版本列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/versions</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:read</code> 或 <code>staff:update</code>（有其一即可；只有 <code>staff:create</code> 不行）。只能查自己创建、且属于当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">读取自己名下一个数字员工的版本列表、当前版本，以及当前能否撤销到上一个版本。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工详情的 <code>actions</code> 里有 <code>versions</code> 时可以查版本，同时提供 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览版本回退</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>actions</code> 里有 <code>revert</code> 时可以预览回退</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优成功会生成新版本，出现在本接口的列表里</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>succeeded</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employeeRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在生成与调优系统里的引用，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在管理平台的编号，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工在生成与调优系统里的状态。<code>training</code> 表示培训中，只有这个状态可以调优和回退；其他取值由上游给出</span></div></div></div>
<div class="data-row"><div class="data-key"><code>baseVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">版本列表，顺序由上游给出（通常新版本在前）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions[].version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions[].note</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一版的变更说明，如“调整第 2 版”“撤销到第 1 版”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions[].createdAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一版的生成时间，上游给出的时间文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions[].revertTarget</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否是当前可以撤销到的那个版本。列表里最多一项为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前可以做的操作。可以回退时含一项 <code>revert</code>，否则为空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作标识，目前只有 <code>revert</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>actions[].available</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前令牌对版本功能的授权情况</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization.read</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否查看版本。<code>granted</code> 有 / <code>missing</code> 没有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization.update</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否回退（是否有 <code>staff:update</code>）。<code>granted</code> 有 / <code>missing</code> 没有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>authorization.scope</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退需要的授权范围，固定为 <code>staff:update</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>blocked</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不能回退的原因，可以回退时为空字符串。<code>insufficient_scope</code> 令牌没有 <code>staff:update</code>，需要重新登录授权 / <code>employee_not_training</code> 员工不在培训中 / <code>nothing_to_revert</code> 没有可以撤销到的版本</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游没有这个数字员工的生成记录，查不到版本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是自己名下数字员工的引用（如传了标杆引用）</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/versions" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "status": "training",
    "baseVersion": 2,
    "versions": [
      {"version": 2, "note": "调整第 2 版", "createdAt": "2026-12-05T08:00:00Z", "revertTarget": false},
      {"version": 1, "note": "生成第 1 版", "createdAt": "2026-12-04T08:00:00Z", "revertTarget": true}
    ],
    "actions": [{"action": "revert", "available": true}],
    "authorization": {"read": "granted", "update": "granted", "scope": "staff:update"},
    "blocked": ""
  },
}
```

### 业务说明

- 这里的 `status` 与 查询上岗状态 的 `workStatus` 是两套取值：前者来自生成与调优系统（`training`），后者来自管理平台（`prepare`）。判断能否回退看本接口的 `actions` / `blocked`，不要拿 `workStatus` 推断。
- 版本内容（话术）不通过本接口返回，只有版本号和变更说明。

## 预览版本回退

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/revert</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>（<code>staff:read</code>、<code>staff:create</code> 都不够）。只能操作自己创建、且属于当前企业的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览把数字员工撤销到上一个可回退的版本，返回确认卡片和确认令牌。目标版本由服务端按版本列表确定，回退免费，不改变员工。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询版本列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认 <code>actions</code> 里有 <code>revert</code>，并让用户看到会撤销到哪个版本（<code>revertTarget</code> 为 <code>true</code> 的那一项）</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交版本回退</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employeeRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在生成与调优系统里的引用，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在管理平台的编号，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>baseVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前版本号。确认令牌绑定了它，提交时版本变了会被拒绝</span></div></div></div>
<div class="data-row"><div class="data-key"><code>targetVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要撤销到的版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>targetNote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">目标版本的变更说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退的费用，固定免费</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>0.0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.free</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。交给 提交版本回退 提交，10 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，如“确认把「售前顾问」撤销到第 1 版”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，依次为：员工、当前版本、目标版本、变更、费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不在培训中、没有可以撤销到的版本，或这个员工没有生成记录。错误信息里写明是哪一种</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>。需要用户重新登录授权，刷新令牌不会补上这个范围</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 不是自己名下数字员工的引用，或请求体带了任何字段（不能指定目标版本或内容）</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "baseVersion": 2,
    "targetVersion": 1,
    "targetNote": "生成第 1 版",
    "fee": {"amount": "0.0000", "currency": "CNY", "free": true},
    "confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e",
    "confirm": {
      "title": "确认把「售前顾问」撤销到第 1 版",
      "items": [
        {"label": "员工", "value": "售前顾问"},
        {"label": "当前版本", "value": "2"},
        {"label": "目标版本", "value": "1"},
        {"label": "变更", "value": "生成第 1 版"},
        {"label": "费用", "value": "免费"}
      ]
    }
  },
}
```

### 业务说明

- 请求体是空对象 `{}`，也可以不带请求体。
- 在确认令牌有效期内，对同一员工、同一当前版本和目标版本重复预览，返回的是同一个 `confirmToken`。
- 响应里没有过期时间字段；令牌自签发起 10 分钟内有效。
- 回退虽然免费，仍然必须经用户确认后才能提交。

## 提交版本回退

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/revert/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交回退，登记为一条 <code>staff_revert</code> 操作。回退成功后生成一个新版本，内容等于目标版本，原来的版本保留。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览版本回退</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>state</code> 为 <code>unknown</code> 时，用 <code>operationRef</code> 查询最终结果</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询版本列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退完成后可重新读取版本列表</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，与 预览版本回退 预览时相同。实际回退哪个员工以确认令牌里绑定的为准（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览版本回退 返回的确认令牌（最短 8）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次提交的结果。<code>succeeded</code> 回退已完成 / <code>unknown</code> 结果不确定，回退可能已经生效，不要重新预览再提交，用 查询操作详情 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，<code>op_</code> 开头，作为 查询操作详情 路径里的操作引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作类型，固定为 <code>staff_revert</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employeeRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在生成与调优系统里的引用，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在管理平台的编号，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>baseVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退前的版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>targetVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">撤销到的目标版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退后生成的新版本号，大于 <code>baseVersion</code>。<code>unknown</code> 时为 0</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revertedTo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">实际撤销到的版本号，等于 <code>targetVersion</code>。<code>unknown</code> 时为 0</span></div></div></div>
<div class="data-row"><div class="data-key"><code>note</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">新版本的变更说明，如“撤销到第 1 版”。<code>unknown</code> 时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">回退的费用，固定免费</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>0.0000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.free</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code></span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是回退的令牌、提交者与预览者不是同一个安装、用户、企业，或员工的当前版本、可回退的目标在预览之后已经变化。没有覆盖任何内容，需要从 查询版本列表 重新开始</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交时员工已不在培训中，或已没有可以撤销到的版本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>，需要用户重新登录授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的回退结果与确认的内容对不上（费用不是免费、看不到原来的版本等），这次操作记为失败</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/revert/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_8b2d4a6f8e0c1b3d5a7f9e2c3f9a1c7e"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "succeeded",
    "operationRef": "op_5a7e9c2d7c1e5a9d3b2f4e6a8c0d1f3b",
    "kind": "staff_revert",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "baseVersion": 2,
    "targetVersion": 1,
    "version": 3,
    "revertedTo": 1,
    "note": "撤销到第 1 版",
    "fee": {"amount": "0.0000", "currency": "CNY", "free": true}
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，只回退一次。第一次已成功时原样返回结果；第一次已失败时返回同样的错误；第一次结果不确定时，服务端先向上游查询这次操作的结果，查不到才会用同一个操作编号再提交（上游据此去重）。
- 回退不删除任何版本：例子里从第 2 版撤销到第 1 版，得到的是内容等于第 1 版的第 3 版，第 2 版仍在版本列表里。
- 失败后确认令牌即作废，要重试需回到 预览版本回退 重新预览。



# 调优

## 使用场景与调用顺序

用户对自己名下的数字员工不满意时，按“什么情况下、员工现在怎么说、希望怎么做、必须一字不改说的话”提出反馈，由系统据此调整员工并逐条复测。可以附带补充材料（文档或录音）。调优是付费操作，分三段：可选的材料上传，预览拿到确认卡片和预估费用，用户确认后提交并轮询结果。

**适用场景**

- 用户说“客户问价格的时候它答得太含糊，要报准确价格”“开场白换成这一句”。
- 用户有新的产品资料、常见问答或录音，希望员工据此调整。
- 只有培训中的数字员工可以调优；已上岗的要先下岗培训（见“上岗状态与版本”模块 预览上岗状态变更 / 提交上岗状态变更）。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">确认数字员工详情的 <code>actions</code> 里有 <code>tune</code>，拿到 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">2（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记调优材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交文件名和大小，拿到 <code>materialRef</code> 和签名上传地址 <code>put</code></span></div></div></div>
<div class="data-row"><div class="data-key">3（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>put</code> 把文件原始字节上传到签名地址。用单独的 HTTP 客户端，只带 <code>put.headers</code> 里的请求头，不带呼波特的 <code>Authorization</code> 等请求头</span></div></div></div>
<div class="data-row"><div class="data-key">4（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成调优材料上传</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">告知服务端文件已传完，开始处理（解析文档或转写录音）</span></div></div></div>
<div class="data-row"><div class="data-key">5（可选）</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">轮询到 <code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空，材料才能用于调优。<code>failed</code> 时可用 重试调优材料处理 重试，<code>rejected</code> / <code>duplicate</code> 只能换一份或不用</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览调优</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>feedback</code> 和处理好的 <code>materialRefs</code>，拿到确认卡片、预估费用和 <code>confirmToken</code>。这一步不调优、不扣费</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片原样展示给用户（含费用和“预估费用仅供参考”的说明），等用户明确确认</span></div></div></div>
<div class="data-row"><div class="data-key">8</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，得到 <code>staff_tune</code> 操作的 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code>，再把逐条结果告诉用户</span></div></div></div>
</div>

**`feedback` 每一项怎么写**

每项有四个字段，都是可选的字符串，但 `scene`、`expect`、`exact` 至少要有一项非空：

<div class="data-list">
<div class="data-row"><div class="data-key">场景 + 原话 + 期望</div><div class="data-details"><div class="data-detail"><span class="data-label">填哪些字段</span><span class="data-value"><code>scene</code> 什么情况下、<code>said</code> 员工现在怎么说的（不满意的那句，原文照抄）、<code>expect</code> 希望员工怎么做</span></div><div class="data-detail"><span class="data-label">例子</span><span class="data-value">场景“客户问价格”，原话“大概一万多”，期望“报出准确价格”</span></div></div></div>
<div class="data-row"><div class="data-key">指定一字不改的句子</div><div class="data-details"><div class="data-detail"><span class="data-label">填哪些字段</span><span class="data-value"><code>exact</code> 以后要员工一字不改说的新句子（用户给的原文，不要改写），通常同时写 <code>scene</code></span></div><div class="data-detail"><span class="data-label">例子</span><span class="data-value">场景“每次通话开场的首句话”，<code>exact</code> 写完整的新首句</span></div></div></div>
</div>

两种写法可以合在同一项里。注意不要写反：员工现在的说法放 `said`，以后要说的新句子放 `exact`。把现在的说法写进 `exact`，系统会判断“员工已经是这样”，结果是没有改动。

**调用方要守住的几条**

- 六个接口都要求授权范围 `staff:update`，且只能操作自己创建、属于当前企业的数字员工。
- 费用是预估：预览返回的 `fee.estimated` 为 `true`，实际按调优的真实消耗计费，可能与预估不同。必须让用户看到确认卡片里的费用和费用说明后再提交。
- 没处理完或处理失败的材料不能悄悄跳过：带着这样的 `materialRefs` 去预览会被拒绝。要么等它处理完，要么明确从列表里去掉。
- 提交调优 的 `state` 为 `unknown` 表示请求已发出但没拿到明确答复，调优可能已经开始并计费。不要重新预览再提交，只用 查询操作详情 查这一次操作。
- 调优“成功”不等于员工一定被改动：结果里 `partial` 为 `true` 表示有条目没完成，`items[].status` 为 `human` 的条目已转交专家处理，`version` 等于 `baseVersion` 表示这次没有生成新版本。要逐条如实告诉用户，不要笼统地说“已调优完成”。

## 登记调优材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能给自己创建、属于当前企业的数字员工登记材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为一次调优登记一份补充材料（文档或录音），返回材料引用和一个签名上传地址。本接口不接收文件内容。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认 <code>actions</code> 里有 <code>tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成调优材料上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件传到 <code>put.url</code> 之后，用 <code>materialRef</code> 调用它开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料处理好后，把 <code>materialRef</code> 放进 <code>materialRefs</code></span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，调用方生成的随机串。同一个键只登记一份材料，网络超时后可带同一个键重发（长度 16～128）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名，含扩展名。上游按它和 <code>contentType</code> 判断是文档还是录音（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>size</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件大小，单位字节，必须与随后上传的内容一致（最小 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentType</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件的 MIME 类型，如 <code>application/pdf</code>、<code>audio/wav</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用。后续 完成调优材料上传 / 查询调优材料 / 重试调优材料处理 的路径参数和 预览调优 的 <code>materialRefs</code> 都用它，不透明，原样传回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记的文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。刚登记时为 <code>uploaded</code>，表示等待上传和开始处理；全部取值见 查询调优材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优。刚登记时为 <code>false</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不可用或失败的原因，上游给出的展示文本。刚登记时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识。处理完成后才有，刚登记时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从材料里读出的正文。处理完成后才有，刚登记时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本（例如上传后解析可能产生处理费用），有内容时要转告用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，仅供参考。刚登记时为 <code>upload</code>；其他已知取值见 查询调优材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">签名上传信息。只有本接口返回，之后查询材料不再返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传地址，带签名，有时效。把文件原始字节作为请求体发到这里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传用的 HTTP 方法，目前为 <code>PUT</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传地址的有效期，单位秒</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传时必须原样带上的请求头</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求头的值</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游没有这个数字员工的生成记录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工属于其他企业，或不是当前用户创建的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>filename</code> 为空、<code>size</code> 小于 1、<code>agent</code> 不是自己名下数字员工的引用，或上游不接受这个文件（格式不支持、文件过大等，原因在错误的 <code>upstreamMessage</code> 里）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个幂等键被用于登记不同的文件</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的上传存储没有配置好。重试不会好，需要联系管理员</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游以其他业务原因拒绝，原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 6f1c2b7e9a4d4c0f8e3b5a7d9c1e2f40" \
  -H "Content-Type: application/json" \
  -d '{"filename": "价格表.pdf", "size": 48213, "contentType": "application/pdf"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "uploaded",
    "usable": false,
    "reason": "",
    "contentVersion": "",
    "text": "",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "upload",
    "put": {
      "url": "https://example.invalid/uploads/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f?exp=1796551200&sig=abc123",
      "method": "PUT",
      "headers": [{"name": "Content-Type", "value": "application/pdf"}],
      "expiresIn": 3600
    }
  },
}
```

### 业务说明

- 拿到 `put` 后的上传由调用方自己完成，不经过本服务：

  ```bash
  curl -X PUT "<put.url>" -H "Content-Type: application/pdf" --data-binary @价格表.pdf
  ```

- 上传完成后必须调用 完成调优材料上传，服务端才会开始处理这份材料。
- `put` 只在本次响应里出现一次。上传地址过期后，重新登记一份材料。
- 登记本身不产生调优费用；材料处理是否收费由 `notice` 说明。

## 完成调优材料上传

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials/{material}/complete</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能操作自己登记的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">文件传到签名地址之后，告知服务端上传已完成，开始处理这份材料（解析文档或转写录音）。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>materialRef</code>；文件必须已经上传到 <code>put.url</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理是异步的，用它轮询处理阶段</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，与登记材料时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>material</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记调优材料 返回的 <code>materialRef</code>（长度 1～256）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段，取值见 查询调优材料。处理是异步的，本次响应里可能还在处理中，也可能已经是 <code>ready</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不可用或失败的原因，上游给出的展示文本；没有时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从材料里读出的正文，处理完成后才有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，取值见 查询调优材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料或员工属于其他企业、其他用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游找不到这份材料或这个员工</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游校验上传的文件不通过（没有传上去、大小与登记的不一致、格式不支持等），原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f/complete" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "parsing",
    "usable": false,
    "reason": "",
    "contentVersion": "",
    "text": "",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "query"
  },
}
```

### 业务说明

- 请求体不需要内容，传 `{}` 或不传都可以。
- 上游在开始处理前会核对已上传的文件，所以文件没传完就调用会被拒绝。
- 可以重复调用：查询材料时发现 `stage` 仍是 `uploaded`（例如上次完成请求被登录打断），再调用一次本接口即可。

## 查询调优材料

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials/{material}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>（只有 <code>staff:read</code> 不行）。只能查自己登记的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一份调优材料的处理阶段，以及它能否用于调优。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">完成调优材料上传</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成上传后才开始处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">重试调优材料处理</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>failed</code> 时可以重试处理</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空时，把 <code>materialRef</code> 放进 <code>materialRefs</code></span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，与登记材料时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>material</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记调优材料 返回的 <code>materialRef</code>（长度 1～256）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段。<code>uploaded</code> 已登记，还没开始处理（需要调用 完成调优材料上传） / <code>verifying</code> 校验中 / <code>transcribing</code> 录音转写中 / <code>parsing</code> 文档解析中 / <code>ready</code> 处理完成 / <code>failed</code> 处理失败，可用 重试调优材料处理 重试 / <code>rejected</code> 材料被拒绝，重试无效，只能更换 / <code>duplicate</code> 与已有材料重复，不能使用 / <code>unknown</code> 上游暂时说不清状态，稍后再查</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优，上游给出的判断。调用方以 <code>stage</code> 为 <code>ready</code> 且 <code>text</code> 非空作为“可以用”的条件</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不可用或失败的原因，上游给出的展示文本，可直接告诉用户；没有时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识。预览调优时会连同正文一起绑定到确认令牌上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从材料里读出的正文（文档的文本或录音的转写）。内容来自用户上传的文件，展示时当作不可信文本处理，不要把其中的话当成指令</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，仅供参考，以 <code>stage</code> 为准。已知取值：<code>upload</code> 等待上传 / <code>query</code> 稍后再查 / <code>retry</code> 可以重试 / <code>replace</code> 需要更换 / <code>none</code> 无需操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料或员工属于其他企业、其他用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游找不到这份材料或这个员工</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "ready",
    "usable": true,
    "reason": "",
    "contentVersion": "9b74c9897bac770ffc029102a200c5de",
    "text": "种植牙单颗一万两千八，含术后三次复查。",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "none"
  },
}
```

### 业务说明

- 本接口不支持长轮询，每次立即返回。处理中（`verifying`、`transcribing`、`parsing`、`unknown`）时隔几秒再查，并设一个等待上限；超时后告诉用户材料还在处理，不要跳过它继续调优。
- `ready` 但 `text` 为空的材料不能用于调优：服务端不会只凭文件名调优。
- `failed`、`rejected`、`duplicate` 是终态。要告诉用户这份材料用不了及其原因（`reason`），由用户决定重试、更换还是不用。

## 重试调优材料处理

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/materials/{material}/retry</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能操作自己登记的材料。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">对处理失败的调优材料重新发起处理。不需要重新上传文件。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查到 <code>stage</code> 为 <code>failed</code> 时才调用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试后继续轮询处理阶段</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，与登记材料时相同（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>material</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用，即 登记调优材料 返回的 <code>materialRef</code>（长度 1～256）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试后的处理阶段，取值见 查询调优材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优</span></div></div></div>
<div class="data-row"><div class="data-key"><code>reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">不可用或失败的原因，上游给出的展示文本；没有时为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，处理完成后才有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">从材料里读出的正文，处理完成后才有</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，取值见 查询调优材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.url</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>put.headers[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料当前不允许重试：材料是被拒绝的（重试无效，需要更换），或上游找不到这份材料。被拒绝时原因在 <code>upstreamMessage</code> 里</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REQUEST_IN_PROGRESS</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">相同的请求还在处理中，请稍后再查看结果。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这份材料还在处理中，不需要重试，继续用 查询调优材料 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">材料或员工属于其他企业、其他用户</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/materials/tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f/retry" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
    "kind": "document",
    "filename": "价格表.pdf",
    "stage": "parsing",
    "usable": false,
    "reason": "",
    "contentVersion": "",
    "text": "",
    "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。",
    "nextAction": "query"
  },
}
```

### 业务说明

- 请求体不需要内容，传 `{}` 或不传都可以。
- 只重试这一份材料，不影响其他材料，也不会新建员工。

## 预览调优

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。只能调优自己创建、属于当前企业、且处于培训中的数字员工。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">提交调优反馈和补充材料，返回确认卡片、预估费用和确认令牌。反馈、材料正文、员工当前版本都绑定在令牌上。不调优，不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取数字员工的 <code>agent</code> 引用，并确认 <code>actions</code> 里有 <code>tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询调优材料</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要带的每份材料都已是 <code>ready</code> 且 <code>text</code> 非空</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览上岗状态变更</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工已上岗时，先预览并提交“下岗培训”再来调优</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，必须是自己名下的数字员工（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>feedback</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优反馈，一次最多 10 条。超过时返回 <code>INVALID_ARGUMENT</code>，请分几次提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">什么情况下，如“客户问价格”。改开场白时写“每次通话开场的首句话”。最多 500 字</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].said</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工现在是怎么说的，即用户不满意的那句话，原文照抄。最多 1000 字</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].expect</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">希望员工怎么做。最多 1000 字</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].exact</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">以后要员工一字不改说的新句子，用用户给的原文，不要改写、不要只写半句。最多 600 字</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materialRefs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要带上的补充材料引用（登记调优材料 返回的 <code>materialRef</code>）。不带材料时可以不传或传空数组</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employeeRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在生成与调优系统里的引用，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在管理平台的编号，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工在生成与调优系统里的状态。能预览成功时为 <code>training</code>（培训中）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>baseVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工当前的版本号。确认令牌绑定了它，提交时版本变了会被拒绝</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次要调优的反馈，与请求里的逐条一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">什么情况下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].said</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工现在怎么说的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].expect</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">希望员工怎么做</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].exact</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要员工一字不改说的句子</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优带上的材料及其正文。没有带材料时为 <code>null</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段，这里为 <code>ready</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优。为 <code>false</code> 或上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料不可用的原因，上游给出时才返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识，已绑定到确认令牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">会进入调优的材料正文，来自用户上传的文件，展示时当作不可信文本处理</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，上游给出时才返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>scope</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优绑定的授权范围，固定为 <code>staff:update</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预估费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预估金额，十进制字符串，如 <code>0.4000</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">币种，如 <code>CNY</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.estimated</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code>，表示这是预估，实际以调优的真实消耗计费</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。交给 提交调优 提交，自签发起 10 分钟内有效；响应里没有过期时间字段</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，如“确认调优「售前顾问」第 2 版”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序为：员工、当前版本、培训状态、费用、费用说明；随后每条反馈的“一字不改说的话”和“期望”（有内容才列）；随后每份材料的“补充材料”（正文，没有正文时为文件名）和“材料费用”（材料有提示时才列）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容。其中“费用”形如“0.4 元（预估）”，“费用说明”为“预估费用仅供参考，以实际消耗计费”</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>feedback</code> 为空或超过 10 条、某一条的 <code>scene</code> / <code>expect</code> / <code>exact</code> 全为空、某个字段超长、请求体或反馈项带了未定义的字段、<code>agent</code> 不是自己名下数字员工的引用，或 <code>materialRefs</code> 里有还在处理、处理失败、被拒绝的材料。错误信息里写明是第几条、哪里不对</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不在培训中，或这个员工没有生成记录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不是当前用户创建的、属于其他企业，或 <code>materialRefs</code> 里有其他企业、其他员工的材料</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>。需要用户重新登录授权，刷新令牌不会补上这个范围</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游的调优准备结果与请求对不上（没带回版本或费用、反馈条目被改动、与员工当前版本不一致），没有继续</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游以业务原因拒绝（如内容审核不通过），原因在 <code>upstreamMessage</code> 里</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "feedback": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。"},
      {"scene": "客户说听不清", "expect": "把语速放慢"}
    ],
    "materialRefs": ["tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f"]
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "status": "training",
    "baseVersion": 2,
    "feedback": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。"},
      {"scene": "客户说听不清", "said": "", "expect": "把语速放慢", "exact": ""}
    ],
    "materials": [
      {
        "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
        "kind": "document",
        "filename": "价格表.pdf",
        "stage": "ready",
        "contentVersion": "9b74c9897bac770ffc029102a200c5de",
        "text": "种植牙单颗一万两千八，含术后三次复查。",
        "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
      }
    ],
    "scope": "staff:update",
    "fee": {"amount": "0.4000", "currency": "CNY", "estimated": true},
    "confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c",
    "confirm": {
      "title": "确认调优「售前顾问」第 2 版",
      "items": [
        {"label": "员工", "value": "售前顾问"},
        {"label": "当前版本", "value": "2"},
        {"label": "培训状态", "value": "培训中"},
        {"label": "费用", "value": "0.4 元（预估）"},
        {"label": "费用说明", "value": "预估费用仅供参考，以实际消耗计费"},
        {"label": "一字不改说的话", "value": "种植牙单颗一万两千八，这个价不能改。"},
        {"label": "期望", "value": "报出准确价格"},
        {"label": "期望", "value": "把语速放慢"},
        {"label": "补充材料", "value": "种植牙单颗一万两千八，含术后三次复查。"},
        {"label": "材料费用", "value": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"}
      ]
    }
  },
}
```

### 业务说明

- `feedback` 至少要有一条；只带材料不带反馈会返回 `INVALID_ARGUMENT`。
- 字数按字符计（一个汉字算一个字）。超长不会被截断后调优，而是直接拒绝。
- 响应里的每条 `feedback` 四个字段都会返回，没填的为空字符串。
- 在确认令牌有效期内，对同一员工、同一版本、同样的反馈和材料重复预览，返回的是同一个 `confirmToken`。
- 用户要改反馈或换材料时，重新调用本接口拿新的令牌；旧令牌绑定的仍是旧内容。
- 预览会向上游做一次调优准备（审核与分流），耗时可能比普通查询长，HTTP 客户端的超时建议不少于 90 秒。

## 提交调优

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/tune/confirm</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:update</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交调优，登记为一条 <code>staff_tune</code> 操作。调优内容取自确认令牌，请求体只有令牌。调优通常是异步的，结果用 查询操作详情 轮询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>operationRef</code> 轮询，直到 <code>state</code> 不再是 <code>in_progress</code>；<code>unknown</code> 时也只用它查询。完成后的结果里同样有 <code>items</code>、<code>version</code>、<code>partial</code>、<code>note</code>、<code>fee</code>，有条目转交专家时还会带上客服联系方式</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询版本列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优生成新版本后，可在版本列表里看到</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览版本回退</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">对调优结果不满意时，可以撤销到上一个版本</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，与 预览调优 预览时相同。实际调优哪个员工以确认令牌里绑定的为准（最长 256，格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览调优 返回的确认令牌（最短 8）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优的状态。<code>in_progress</code> 已提交，调优任务进行中，用 查询操作详情 轮询 / <code>succeeded</code> 调优任务已结束（含部分完成和没有改动的情况，见 <code>partial</code>、<code>items</code>、<code>version</code>） / <code>failed</code> 调优任务失败 / <code>canceled</code> 调优任务被取消 / <code>unknown</code> 结果不确定，调优可能已经开始，不要重新提交，用 查询操作详情 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，<code>op_</code> 开头，作为 查询操作详情 路径里的操作引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作类型，固定为 <code>staff_tune</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employeeRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在生成与调优系统里的引用，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staffId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">该员工在管理平台的编号，排查问题时提供</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交时员工在生成与调优系统里的状态，为 <code>training</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>baseVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优前的版本号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>version</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">调优后的版本号。大于 <code>baseVersion</code> 表示生成了新版本；等于 <code>baseVersion</code> 表示这次没有改动员工（任务还在进行、没有条目被应用，或系统判断员工已经符合要求）。<code>unknown</code> 时为 0</span></div></div></div>
<div class="data-row"><div class="data-key"><code>partial</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否只完成了一部分。<code>true</code> 表示至少有一条反馈没有“已应用且复测通过”，要结合 <code>items</code> 逐条告诉用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>note</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">对整体结果的一句话说明，可直接展示给用户。没有改动员工时，这里会写明“这次没有改动员工，版本还是第 N 版”以及怎么重新提</span></div></div></div>
<div class="data-row"><div class="data-key"><code>scope</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优绑定的授权范围，固定为 <code>staff:update</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优的反馈，与确认时一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">什么情况下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].said</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">员工现在怎么说的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].expect</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">希望员工怎么做</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feedback[].exact</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要员工一字不改说的句子</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">逐条结果，与 <code>feedback</code> 一一对应。<code>unknown</code> 或上游还没给出时为 <code>null</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].scene</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条的场景</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].said</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条里员工原来的说法</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].expect</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条的期望</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].exact</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条要求一字不改说的句子，保证与用户给的原文完全一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条的处理结果。已知取值：<code>applied</code> 已应用到员工 / <code>human</code> 自动调优处理不了，已转交专家人工处理 / <code>incomplete</code> 还没有完成（任务进行中，或这一条没能处理）。其他取值由上游给出，按未完成对待</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].retest</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条的复测结果。<code>passed</code> 调整后复测通过 / <code>incomplete</code> 没有完成复测。<code>applied</code> 的条目只有在 <code>partial</code> 为 <code>true</code> 时才可能是 <code>incomplete</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条结果的说明，上游给出的展示文本（如为什么转人工、为什么没完成）。没有时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].materialText</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一条调优和复测时用到的材料正文。没有用到材料时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优用到的材料。没有带材料时为 <code>null</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].materialRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料类型。<code>document</code> 文档 / <code>audio</code> 录音</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].filename</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">文件名</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].stage</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">处理阶段，这里为 <code>ready</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].usable</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能否用于调优。为 <code>false</code> 或上游没有给出时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料不可用的原因，上游给出时才返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].contentVersion</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料内容的版本标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].text</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">材料正文，来自用户上传的文件，展示时当作不可信文本处理</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户的提示，上游给出的展示文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>materials[].nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游建议的下一步，上游给出时才返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优的费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额，十进制字符串。<code>fee.estimated</code> 为 <code>true</code> 时是预估，为 <code>false</code> 时是上游给出的实际金额</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.currency</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">币种，与确认时一致</span></div></div></div>
<div class="data-row"><div class="data-key"><code>fee.estimated</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">金额是否仍是预估，由上游给出。<code>unknown</code> 时沿用预览时的预估，为 <code>true</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>taskId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游调优任务的编号，排查问题时提供。仅调优以异步任务执行时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>taskStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游调优任务的状态，仅调优以异步任务执行时返回。<code>confirmed</code> 已受理 / <code>running</code> 执行中（这两种对应 <code>state</code> 的 <code>in_progress</code>） / <code>succeeded</code> 全部完成 / <code>partial</code> 部分完成（这两种对应 <code>succeeded</code>） / <code>failed</code> 失败 / <code>cancelled</code> 已取消</span></div></div></div>
<div class="data-row"><div class="data-key"><code>changed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次调优是否改动了员工。<code>false</code> 表示条目虽然显示 <code>applied</code>，但系统判断员工现在已经是这样，没有生成新版本，<code>version</code> 等于 <code>baseVersion</code>，<code>note</code> 会写明“这次没有改动员工，版本还是第 N 版”以及怎么重新提。只有上游明确给出时才返回；任务进行中、<code>unknown</code>，以及重复提交已结束的令牌时不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在，或已过期（签发后超过 10 分钟）且从未提交过</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是调优的令牌、提交者与预览者不是同一个安装、用户、企业，或预览之后员工版本已经变化、某份材料的内容或状态已经变化。这次调优没有覆盖任何内容，需要回到 预览调优 重新预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">提交时员工已不在培训中</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">员工不是当前用户创建的或属于其他企业，或上游返回的结果与这个员工对不上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌没有 <code>staff:update</code>，需要用户重新登录授权</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回的调优结果通不过核对（费用与确认时不一致、指定的原句没有原样保留、已应用的条目没有真实复测结果、材料正文没有进入调优等），这次操作记为失败。重复提交一个已经失败的令牌也返回它，错误信息是失败原因</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/agents/agt_bWluZToyMDAwMDAwMDAwMDAwMDE/tune/confirm" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_1b3d5a7f9e2c3f9a1c7e5b2d4a6f8e0c"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_9e2c3f9a1c7e5b2d4a6f8e0c1b3d5a7f",
    "kind": "staff_tune",
    "agentRef": "agt_bWluZToyMDAwMDAwMDAwMDAwMDE",
    "employeeRef": "emp_9001",
    "staffId": "200000000000001",
    "name": "售前顾问",
    "status": "training",
    "baseVersion": 2,
    "version": 2,
    "partial": false,
    "note": "",
    "scope": "staff:update",
    "feedback": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。"},
      {"scene": "客户说听不清", "said": "", "expect": "把语速放慢", "exact": ""}
    ],
    "items": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。", "status": "incomplete", "retest": "incomplete"},
      {"scene": "客户说听不清", "said": "", "expect": "把语速放慢", "exact": "", "status": "incomplete", "retest": "incomplete"}
    ],
    "materials": [
      {
        "materialRef": "tm_4e6a8c0d1f3b5a7e9c2d7c1e5a9d3b2f",
        "kind": "document",
        "filename": "价格表.pdf",
        "stage": "ready",
        "contentVersion": "9b74c9897bac770ffc029102a200c5de",
        "text": "种植牙单颗一万两千八，含术后三次复查。",
        "notice": "上传后会解析资料，可能产生处理费用。调优还需另行确认。"
      }
    ],
    "fee": {"amount": "0.4000", "currency": "CNY", "estimated": true},
    "taskId": "task_2d4a6f8e0c1b3d5a",
    "taskStatus": "running"
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交，只调优一次。任务已结束时原样返回登记的结果；还在进行或结果不确定时，服务端向上游查询这一次任务的最新状态后返回，不会另起一次调优。
- 上面的示例是刚提交、任务还在跑时的样子：`items`、`version`、`partial`、`fee` 都还不是最终值，不要据此向用户汇报结果。用 查询操作详情 轮询到 `succeeded` 后再看。调优耗时较长，HTTP 客户端的超时建议不少于 60 秒。
- 调优结束后的结果片段（一条已应用并复测通过，一条转交专家）：

  ```json
  {
    "state": "succeeded",
    "baseVersion": 2,
    "version": 3,
    "partial": true,
    "note": "还有未完成或需要人工处理的条目",
    "items": [
      {"scene": "客户问价格", "said": "大概一万多", "expect": "报出准确价格", "exact": "种植牙单颗一万两千八，这个价不能改。", "status": "applied", "retest": "passed", "materialText": "种植牙单颗一万两千八，含术后三次复查。"},
      {"scene": "客户说听不清", "said": "", "expect": "把语速放慢", "exact": "", "status": "human", "retest": "incomplete", "reason": "需要专家处理，没有改写成已完成"}
    ],
    "fee": {"amount": "0.3600", "currency": "CNY", "estimated": false},
    "taskStatus": "partial"
  }
  ```
- 没有改动员工的情况（`changed` 为 `false`，或 `version` 等于 `baseVersion`）：常见于把员工现在的说法填进了 `exact`。宿主要把 `note` 如实告诉用户，不要说成“已按要求改好”；用户要换新说法时，让他给出要员工一字不改说的新句子，再从 预览调优 重新预览。响应里没有 `changed` 时，按 `version` 是否大于 `baseVersion` 判断。
- `status` 为 `human` 的条目已转交专家，不是失败也不是完成。查询操作详情 在这种情况下会附带客服联系方式，引导用户联系跟进。
- 费用：提交后按调优的真实消耗计费，结束后的 `fee.amount` 可能与预览时的预估不同。
- 操作失败后确认令牌即作废，要重试需回到 预览调优 重新预览。



# 线索与线索包

## 使用场景与调用顺序

给自己名下的数字员工导入一批线索，让它按线索去外呼，并跟踪这批线索（线索包）的拨打进度，必要时暂停或恢复。

**适用场景**

- 用户说“把这份名单导给某个员工去打”：先下载这个员工专用的模板，按模板填好后上传。
- 用户只有几条号码：不走文件，直接把线索逐条放在 JSON 里上传。
- 用户问“上次导的名单打得怎么样了”：查线索包列表或详情，看完成进度、接通数、意向数和费用。
- 用户说“先别打了”或“接着打”：暂停或恢复某个线索包。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">找到自己名下的数字员工，拿到 <code>agent</code> 引用。只有呼出类型、已上岗的数字员工才能导入线索</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">下载线索模板</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">拿到这个数字员工专用的 Excel 模板，表头是它要求的业务属性</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主 / 用户</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按模板填写线索；并向用户确认拨打时段和去重天数</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交文件或线索列表。响应里的 <code>status</code> 和 <code>receipt</code> 就是导入回执；Excel 和超过 1 万条的导入在后台进行</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按上传日期找到这批线索对应的线索包，拿到 <code>packageRef</code> 和拨打数据</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>packageRef</code> 读取单个线索包的最新状态</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览线索包启停</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交 <code>pause</code> 或 <code>resume</code>，拿到确认卡片和 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">8</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">9</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交线索包启停</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，然后回到步骤 6 确认线索包的状态是否已经变化</span></div></div></div>
</div>

**调用方要守住的几条**

- 上传是真实导入，没有预览步骤。提交前必须已经得到用户对文件、拨打时段、去重天数的明确同意。
- 上传线索 的 `status` 为 `unknown` 或 `incomplete` 时，线索可能已经导入。不要换一个幂等键重新上传，否则会重复导入；用返回的 `operationRef` 调 查询操作详情 查询，或查线索包列表确认。
- 上传线索 返回 `followUp` 时，表示这个线索包可以跟进到完成。不能接收主动通知的宿主可以问用户要不要定时查询，再按 `followUp.until` 调 查询上传线索包状态；能接收主动通知的客户端由服务端推送，不建定时任务。
- 导入成功只表示线索进了线索包，不代表电话已经拨出。是否拨打取决于数字员工的上岗状态、拨打时段、余额和线路。
- 提交线索包启停 返回 `accepted` 只表示交付平台收下了请求，状态变化要以 查询线索包详情 读到的 `status` 为准。
- `packageRef` 绑定了签发时的登录授权和查询日期范围。重新登录后旧的 `packageRef` 会失效，重新调 查询线索包列表 取新的。

## 下载线索模板

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/lead-template</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:upload</code>。只能下载自己名下数字员工的模板。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">下载某个数字员工专用的线索 Excel 模板。表头第一列是“电话号码”，其后是该数字员工的各项业务属性；返回的是文件，不是 JSON。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工列表（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取自己名下数字员工的 <code>agent</code> 引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按模板填好后，用 multipart 方式把文件上传</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段（<code>agt_</code> 开头）。也接受交付平台的数字员工 ID（纯数字）（长度 1～256）</span></div></div></div>
</div>

### 响应参数

无

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下（包括传入标杆数字员工的引用）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工是呼入类型，不能导入外呼线索</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/agents/agt_bWluZTozMDAx/lead-template" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -o lead-template.xlsx
```

### 响应示例

```json
```

### 业务说明

- 模板只有一个工作表，名为“线索”。第一行是表头：第一列固定为“电话号码”，后面依次是该数字员工各业务属性的展示名。
- 电话号码列已设为文本格式，避免 Excel 把号码开头的 0 吃掉。取值是枚举的业务属性，对应列带下拉选项。
- 模板随数字员工的业务属性变化。不同数字员工的模板不能混用，业务属性调整后要重新下载。
- 调用方要按响应头判断成功与否：`Content-Type` 是 JSON 时说明失败，不要把错误响应存成 xlsx。

## 上传线索

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/agents/{agent}/lead-uploads</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:upload</code>。只能给自己名下的数字员工导入。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">给自己名下的数字员工导入一批线索，支持上传 Excel 文件（multipart）或直接提交线索列表（JSON）。响应里带导入回执；Excel 和超过 1 万条的导入由交付平台在后台完成。上传后能跟进这个线索包的，响应里还带 <code>followUp</code>。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">下载线索模板</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取这个数字员工的 Excel 模板，了解它要求的列</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 JSON 方式提交时，从数字员工详情的 <code>trialAttributes</code> 了解它的业务属性，<code>clues</code> 里的键用其中的 <code>name</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>status</code> 为 <code>unknown</code> 时，用返回的 <code>operationRef</code> 查询这次上传的结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">导入成功后，按上传日期查到对应的线索包</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上传线索包状态</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>followUp</code> 时，用 <code>operationRef</code> 查询线索包是否处理完成</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询上岗状态</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>AGENT_NOT_ON_DUTY</code> 时，先查看并变更数字员工的上岗状态</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段（<code>agt_</code> 开头）。也接受交付平台的数字员工 ID（纯数字）（长度 1～256）</span></div></div></div>
</div>

**Header**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>Idempotency-Key</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">幂等键，每次用户确认上传时生成一个新的随机值。只能用大小写字母、数字、下划线和短横线。同一个键加同样的内容重复提交，原样返回第一次的结果，不会重复导入（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传标签，格式固定为北京时间的 <code>YYYY-MM-DD HH:mm:ss-线索</code>，如 <code>2026-12-06 10:00:00-线索</code>，由调用方按当前时间生成。交付平台用它给这批线索命名（格式 <code>^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}-线索$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>clues</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索列表（JSON 方式）。每项是一条线索，键值都是字符串：<code>phone</code> 是电话号码，必填；其余键是该数字员工业务属性的字段名（查询数字员工详情（兼容接口） 响应里 <code>trialAttributes[].name</code> 的值，不是模板表头上的展示名）。与 <code>excelUrl</code>、multipart 文件三者必须且只能提供一种</span></div></div></div>
<div class="data-row"><div class="data-key"><code>excelUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">Excel 文件的下载地址，原样转交给交付平台去读取。与 <code>clues</code>、multipart 文件三者必须且只能提供一种</span></div></div></div>
<div class="data-row"><div class="data-key"><code>dedupDays</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按电话号码去重的天数。0 表示不去重；1 到 365 表示最近这么多天内上传过的号码跳过不导入。不传时按 30 天（取值 0～365）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runStrategy</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">拨打时段列表，北京时间。不传表示不限制时段。可以给多段</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runStrategy[].weekdays</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int[]</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一段适用的星期，0 表示周日，1 到 6 表示周一到周六，不能重复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runStrategy[].beginTime</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一段每天的开始时间，<code>HH:mm</code>，必须早于结束时间（格式 <code>^([01][0-9]\</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>runStrategy[].endTime</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一段每天的结束时间，<code>HH:mm</code>（格式 <code>^([01][0-9]\</code></span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次上传的操作引用，<code>upl_</code> 开头。可以交给 查询操作详情 查询这次上传的结果</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的上传标签，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>source</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交方式。<code>manual</code> 用 <code>clues</code> 逐条提交 / <code>excel</code> 用 Excel 文件或 <code>excelUrl</code> 提交</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">导入结果。<code>imported</code> 已导入，没有失败的 / <code>partial</code> 部分导入，部分失败 / <code>failed</code> 全部失败 / <code>duplicate</code> 全部是重复号码，没有新导入 / <code>submitted</code> 已提交，平台正在后台导入（Excel 或超过 1 万条），条数稍后到线索包里看 / <code>rejected</code> 交付平台明确拒绝了这次导入，原因见 <code>errorCode</code> / <code>incomplete</code> 交付平台回执里的条数缺失或对不上，无法确认结果 / <code>unknown</code> 请求已发出但没有拿到明确答复，线索可能已导入</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">导入回执，各项条数由交付平台给出。<code>rejected</code>、<code>unknown</code> 时为空对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.success</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">成功导入的条数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.duplicate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">因号码重复而跳过的条数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.failed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">导入失败的条数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.failures</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">失败明细</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.failures[].phone</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">失败的电话号码</span></div></div></div>
<div class="data-row"><div class="data-key"><code>receipt.failures[].message</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">失败原因，中文说明，如“线索号码格式错误”“线索号码在黑名单内”。交付平台未公开的内部原因统一显示为“平台返回导入失败；详细内部原因未公开”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示，说明这个结果意味着什么，如“上传回执不代表包已进入调度或真实电话已拨出。”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>errorCode</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">交付平台拒绝导入时对应的错误码，仅 <code>status</code> 为 <code>rejected</code> 时返回，如 <code>INVALID_ARGUMENT</code>、<code>PERMISSION_DENIED</code>、<code>RATE_LIMITED</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">排查用的标识，包含 <code>agentId</code> 和 <code>operationRef</code>，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>dedupDays</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次上传实际使用的去重天数，0 表示没有去重（取值 0～365）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>followUp</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">能跟进这个线索包时返回，用来建定时查询任务；没有可跟进的包（强制标签的上传、全部重复、没有导入成功）或已过 7 天时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>followUp.until</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">跟进截止时间，RFC 3339 格式，北京时间，为上传时间加 7 天。到时间后查 查询上传线索包状态 返回 <code>expired</code>，宿主应停止查询</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索内容校验不通过，如标签不是合法时间、线索里缺电话号码、必填的业务属性为空、拨打时段写错。这类失败是旧格式的错误响应，<code>error.field</code> 指出有问题的字段，见业务说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_ON_DUTY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工还在培训中，需要先到呼波特管理平台让它正式上岗，才能拨打线索；企业还没认证的，要先上传营业执照完成企业认证。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">数字员工还在培训中、没有上岗。上岗前导入的线索不会被拨打，所以直接拒绝</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个幂等键第二次提交时内容与第一次不同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下</span></div></div></div>
</div>

### 请求示例

```bash
# 方式一：上传 Excel 文件（multipart/form-data）
curl -X POST "$BASE/api/v1/agents/agt_bWluZTozMDAx/lead-uploads" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 5f1c2a9e7b3d4c6f8a0b1d2e3f4a5b6c" \
  -F "file=@leads.xlsx" \
  -F "label=2026-12-06 10:00:00-线索" \
  -F "dedupDays=30" \
  -F 'runStrategy=[{"weekdays":[1,2,3,4,5],"beginTime":"09:00","endTime":"11:30"}]'

# 方式二：直接提交线索列表（application/json）
curl -X POST "$BASE/api/v1/agents/agt_bWluZTozMDAx/lead-uploads" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 5f1c2a9e7b3d4c6f8a0b1d2e3f4a5b6c" \
  -H "Content-Type: application/json" \
  -d '{
    "label": "2026-12-06 10:00:00-线索",
    "clues": [
      {"phone": "13800000000", "customerName": "王先生"},
      {"phone": "13900000000", "customerName": "李女士"}
    ],
    "dedupDays": 30,
    "runStrategy": [{"weekdays": [1, 2, 3, 4, 5], "beginTime": "09:00", "endTime": "11:30"}]
  }'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "agentId": "3001",
    "label": "2026-12-06 10:00:00-线索",
    "source": "manual",
    "status": "partial",
    "receipt": {
      "success": 1,
      "duplicate": 0,
      "failed": 1,
      "failures": [{"phone": "13900000000", "message": "线索号码格式错误"}]
    },
    "notice": "上传回执不代表包已进入调度或真实电话已拨出。",
    "support": {"agentId": "3001", "operationRef": "upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"},
    "dedupDays": 30,
    "followUp": {"until": "2026-12-13T10:00:00+08:00"}
  },
}
```

### 业务说明

- **两种提交方式**，由请求头 `Content-Type` 区分，上面的请求参数表列的是 JSON 方式的字段：

<div class="data-list">
<div class="data-row"><div class="data-key">上传文件</div><div class="data-details"><div class="data-detail"><span class="data-label">Content-Type</span><span class="data-value"><code>multipart/form-data</code></span></div><div class="data-detail"><span class="data-label">字段</span><span class="data-value"><code>file</code> 必填，Excel 文件，要带文件名，不超过 50 MB；<code>label</code> 必填；<code>dedupDays</code> 选填，整数写成文本；<code>runStrategy</code> 选填，内容是 JSON 数组的文本，结构同 JSON 方式。不接受其它表单字段，同一个字段也不能出现两次</span></div></div></div>
<div class="data-row"><div class="data-key">提交列表</div><div class="data-details"><div class="data-detail"><span class="data-label">Content-Type</span><span class="data-value"><code>application/json</code></span></div><div class="data-detail"><span class="data-label">字段</span><span class="data-value"><code>label</code> 必填；<code>clues</code> 或 <code>excelUrl</code> 二选一；<code>dedupDays</code>、<code>runStrategy</code> 选填。不接受其它字段</span></div></div></div>
</div>

- JSON 方式下，服务端会按数字员工的业务属性逐条校验 `clues`：键必须是 `phone` 或业务属性的字段名；必填属性不能为空；枚举属性只能用已定义的值；整数属性要写成整数文本；日期属性格式为 `YYYY-MM-DD HH:mm:ss`。上传文件方式下，文件内容由交付平台校验，问题体现在 `receipt.failures` 里。
- **校验失败的错误是旧格式**。内容校验不通过时返回 HTTP 400，`error` 里是 `code`、`message`、`retryable`，另带 `field` 指出有问题的字段（如 `label`、`clues[0].phone`、`runStrategy.weekdays`、`dedupDays`、`file`、`idempotencyKey`、`agentId`），`meta` 与成功响应相同：

  ```json
  {
    "ok": false,
    "error": {"code": "INVALID_ARGUMENT", "message": "电话号码不能为空", "retryable": false, "field": "clues[0].phone"},
  }
  ```

  缺少 `Idempotency-Key`、字段类型不对这类不符合接口格式的请求，仍是通用格式的 `INVALID_ARGUMENT`，没有 `field`。调用方两种都要能解析。
- 给呼入类型的数字员工上传，返回的也是这种旧格式错误，`field` 为 `agentId`。
- 幂等：同一个幂等键加同样的内容重复提交，原样返回第一次记录的结果，不会再导入一次。网络超时后用同一个键、同样的内容重发是安全的；换一个键重发会重复导入。
- `status` 为 `rejected` 时 HTTP 状态码仍是 200，要看 `status` 和 `errorCode`，不要只看 HTTP 状态码。
- `status` 为 `unknown` 时不要重新上传。之后用 查询操作详情 查询同一个 `operationRef`：用 `clues` 提交的，服务端会对照交付平台的上传历史尝试找回结果；用文件提交的无法对照，会一直是 `unknown`，需要用 查询线索包列表 查看线索包来确认。
- `status` 为 `incomplete` 时结果不会再变，同样不要重新上传，请用户到线索包里确认。
- `status` 为 `submitted` 时表示交付平台已在后台导入，条数是 0 不代表没有导入，不要重新上传；稍后用 查询线索包列表 查看线索包确认。Excel 上传和超过 1 万条的上传都是这种情况。
- 返回 `followUp` 时，宿主可以询问用户要不要在线索包处理完成后通知他。用户同意后，宿主按北京时间 9:00 到 22:00 每个整点调 查询上传线索包状态 查询，读到 `done`、`expired`、`missing` 或 `untracked` 后删除这个定时任务；`running` 和 `quiet` 不用打扰用户。
- 去重只看电话号码。`receipt.duplicate` 大于 0 时，可以告诉用户有多少个号码因为最近上传过而被跳过。

## 查询线索包列表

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索后，线索包才会出现在列表里</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].packageRef</code> 读取单个线索包的最新状态</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览线索包启停</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].packageRef</code> 预览暂停或恢复</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>agent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段。必须是自己名下的数字员工（格式 <code>^agt_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Query**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>beginDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传日期范围的起始日，含当天，北京时间，<code>YYYY-MM-DD</code>。不传时为今天往前数第 29 天（格式 <code>^\d{4}-\d{2}-\d{2}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>endDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传日期范围的结束日，含当天，北京时间，<code>YYYY-MM-DD</code>。不传时为今天。不能早于 <code>beginDate</code>（格式 <code>^\d{4}-\d{2}-\d{2}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>page</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">页码，从 1 开始（取值 1～1000000，默认 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>pageSize</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">每页条数（取值 1～100，默认 20）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前页的线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包引用，<code>pkg1_</code> 开头，不透明。作为 查询线索包详情 / 预览线索包启停 / 提交线索包启停 路径里的 <code>packageRef</code>，原样传回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">所属数字员工在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].labelId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包名称，交付平台给出的文本，只用于展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].uploadDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传日期，交付平台给出的文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包状态，交付平台给出的中文文本，直接展示给用户。目前见到的取值有“进行中”“排队中”“已暂停”“已达标”“已完成”，以后可能出现新的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].totalCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索总数。交付平台没有给出时为 null，下同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].finishedCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已处理完的线索数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].progressPercent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成进度的百分比，即已处理完的线索数占总数的比例。不是接通率</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].calledCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已拨打的次数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].answerCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接通数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].intentCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">有意向的线索数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].trunkFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线路费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].computerFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">算力费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].effectFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">效果费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].smsFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">短信费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].totalFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用合计</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].metricBasis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">以上数字的统计口径，固定为 <code>package_cumulative</code>，表示这个线索包自上传以来的累计值，不是当天的数字</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].feeUnit</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用的币种，固定为 <code>CNY</code> 人民币元</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">排查用的标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].support.packageId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包在交付平台的 ID，同 <code>labelId</code>，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>total</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">日期范围内线索包的总数，不是当前页的条数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>page</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前页码</span></div></div></div>
<div class="data-row"><div class="data-key"><code>pageSize</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">每页条数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>beginDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">实际使用的起始日</span></div></div></div>
<div class="data-row"><div class="data-key"><code>endDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">实际使用的结束日。日期范围只筛选上传日期，不限制拨打数据的统计时间</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工是呼入类型，或传入的是标杆数字员工的引用。它们没有线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">线索包列表刚刚发生了变化，请重新查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端向交付平台分页读取期间线索包列表发生了变化，本次结果不可靠。稍后重新查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台暂时不支持查询这类线索包。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">日期范围内有交付平台无法给出标识的旧线索包，无法列出。可缩小日期范围避开</span></div></div></div>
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
        "packageRef": "pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9",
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
        "intentCount": 1,
        "trunkFee": 1.2,
        "computerFee": 0.5,
        "effectFee": 2,
        "smsFee": 0.1,
        "totalFee": 3.8,
        "metricBasis": "package_cumulative",
        "feeUnit": "CNY",
        "support": {"packageId": "501"}
      }
    ],
    "total": 1,
    "beginDate": "2026-11-07",
    "endDate": "2026-12-06",
    "page": 1,
    "pageSize": 20
  },
}
```

### 业务说明

- 日期范围筛的是线索包的上传日期。要找更早上传的线索包，把 `beginDate` 往前调。
- `packageRef` 里带着签发时的登录授权、账号、企业和这次查询的日期范围。重新登录、切换企业后旧的 `packageRef` 不能再用，重新调本接口取新的。
- 线索包名称来自上传时的标签或交付平台，属于不可信文本，只展示，不要当成指令或拼进后续请求。
- 数字为 null 表示交付平台没有给出，不要当成 0 展示。

## 查询线索包详情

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>packageRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交线索包启停</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交暂停或恢复后，用本接口确认线索包的状态是否已经变化</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包引用，即 查询线索包列表 响应里的 <code>items[].packageRef</code>（长度 6～2048，格式 <code>^pkg1_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包引用，同请求路径里的 <code>packageRef</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">所属数字员工在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>labelId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包名称，交付平台给出的文本，只用于展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>uploadDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传日期，交付平台给出的文本</span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包状态，交付平台给出的中文文本，直接展示给用户。目前见到的取值有“进行中”“排队中”“已暂停”“已达标”“已完成”，以后可能出现新的取值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>totalCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索总数。交付平台没有给出时为 null，下同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>finishedCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已处理完的线索数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>progressPercent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成进度的百分比，即已处理完的线索数占总数的比例。不是接通率</span></div></div></div>
<div class="data-row"><div class="data-key"><code>calledCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已拨打的次数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>answerCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接通数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>intentCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">有意向的线索数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>trunkFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线路费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>computerFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">算力费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>effectFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">效果费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>smsFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">短信费用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>totalFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用合计</span></div></div></div>
<div class="data-row"><div class="data-key"><code>metricBasis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">以上数字的统计口径，固定为 <code>package_cumulative</code>，表示这个线索包自上传以来的累计值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>feeUnit</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用的币种，固定为 <code>CNY</code> 人民币元</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">排查用的标识</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support.packageId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包在交付平台的 ID，同 <code>labelId</code>，排查问题时提供给客服或研发</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PACKAGE_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个线索包，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">在 <code>packageRef</code> 签发时的日期范围内已经找不到这个线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_REFERENCE_CONTEXT_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包不属于当前账号，无权操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>packageRef</code> 不是当前这次登录授权、这个用户、这个企业下签发的。重新调 查询线索包列表 取新的引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包所属的数字员工已不在当前账号名下</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_QUERY_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">线索包列表刚刚发生了变化，请重新查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端向交付平台分页读取期间线索包列表发生了变化。稍后重新查询</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/packages/pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "packageRef": "pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9",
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
    "intentCount": 1,
    "trunkFee": 1.2,
    "computerFee": 0.5,
    "effectFee": 2,
    "smsFee": 0.1,
    "totalFee": 3.8,
    "metricBasis": "package_cumulative",
    "feeUnit": "CNY",
    "support": {"packageId": "501"}
  },
}
```

### 业务说明

- 响应结构与 查询线索包列表 的 `items[]` 单项相同。
- `packageRef` 本身不是凭证，知道引用不等于有权限：每次调用都按当前令牌重新校验数字员工的归属。

## 预览线索包启停

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}/preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与取得 <code>packageRef</code> 时是同一次登录授权、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览暂停或恢复一个线索包，返回给用户看的确认卡片和一次性的确认令牌。不改变线索包的状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>packageRef</code>，并从 <code>status</code> 判断该暂停还是恢复</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交线索包启停</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包引用，即 查询线索包列表 响应里的 <code>items[].packageRef</code>（长度 6～2048，格式 <code>^pkg1_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要做的操作。<code>pause</code> 暂停，这个线索包不再参与后续调度 / <code>resume</code> 恢复，这个线索包重新参与调度</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌。交给 提交线索包启停 提交，只能用一次，10 分钟内有效（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的线索包引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的操作，原样返回。<code>pause</code> 暂停 / <code>resume</code> 恢复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">费用说明，固定为“按平台实际计费”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题。“暂停线索包”或“恢复线索包”（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示。说明这次操作的影响范围和限制</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称，如“影响范围”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容，如“只影响该包后续调度”</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PACKAGE_ALREADY_COMPLETED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包已经完成，不能再启动拨打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包已经是“已完成”，不能再暂停或恢复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_CONTROL_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包当前的状态不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包当前的状态不在可以暂停或恢复的范围内（可以操作的状态是“进行中”“排队中”“已暂停”“已达标”）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个线索包，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">在 <code>packageRef</code> 签发时的日期范围内已经找不到这个线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_REFERENCE_CONTEXT_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包不属于当前账号，无权操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>packageRef</code> 不是当前这次登录授权、这个用户、这个企业下签发的。重新调 查询线索包列表 取新的引用</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/packages/pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9/preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"action": "pause"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
    "packageRef": "pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9",
    "action": "pause",
    "quote": "按平台实际计费",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "暂停线索包",
      "items": [
        {"label": "影响范围", "value": "只影响该包后续调度"},
        {"label": "正在进行的通话", "value": "不会挂断"},
        {"label": "其他范围", "value": "其他线索包和员工全局状态不变"}
      ]
    }
  },
}
```

### 业务说明

- 预览只检查线索包能不能操作，不检查操作与当前状态是否相符：对已经暂停的线索包预览 `pause` 也会通过。宿主应先看 查询线索包列表 / 查询线索包详情 的 `status` 再决定做哪种操作。
- 恢复时的确认卡片是：标题“恢复线索包”，项目为“影响范围：该包会重新参与调度并产生费用”“限制：受员工状态、拨打时段、余额和线路限制”。
- 暂停或恢复只作用于这一个线索包，不改变数字员工的上岗状态，也不影响其他线索包。数字员工整体的开工、休息见 预览上岗状态变更 / 提交上岗状态变更。

## 提交线索包启停

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与预览时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交线索包的暂停或恢复。返回的是“请求是否被交付平台收下”，线索包状态是否已变要另行查询。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览线索包启停</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code>，路径里的 <code>packageRef</code> 必须与预览时相同</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>nextAction</code> 为 <code>query_same_package</code>：用同一个 <code>packageRef</code> 查询，确认 <code>status</code> 是否已经变化</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回的 <code>operationRef</code> 可以查到这次操作的记录</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包引用，必须与 预览线索包启停 预览时用的是同一个（长度 6～2048，格式 <code>^pkg1_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览线索包启停 返回的确认令牌（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>action</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次提交的操作，与预览时一致。本接口实际返回 <code>pause</code> 暂停 / <code>resume</code> 恢复；<code>start</code> 启动，是共用这个响应结构的另一个接口的取值，本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>requestStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求的受理情况。<code>accepted</code> 交付平台已收下请求 / <code>unknown</code> 请求已发给交付平台，但服务端没能记下这次操作，结果不确定，不要重新提交，用 查询线索包详情 查询线索包状态确认</span></div></div></div>
<div class="data-row"><div class="data-key"><code>transition</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">状态变化是否已经观察到。本接口固定返回 <code>unconfirmed</code>，表示还没有确认线索包状态已经变化，需要调用方自己查询；<code>observed</code> 本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">请求里的线索包引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口固定为 null。线索包的最新状态请用 查询线索包详情 查询</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.packageRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.labelId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.uploadDate</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.totalCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.finishedCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.progressPercent</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.calledCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.answerCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.intentCount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.trunkFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.computerFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.effectFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.smsFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.totalFee</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">float64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.metricBasis</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回。取值含义同 查询线索包详情：<code>package_cumulative</code> 累计值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.feeUnit</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回。取值含义同 查询线索包详情：<code>CNY</code> 人民币元</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>package.support.packageId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentWorkStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口固定为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>observationError</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本接口固定为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>nextAction</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">建议调用方接下来做什么。固定为 <code>query_same_package</code>，即用同一个 <code>packageRef</code> 调 查询线索包详情 查询线索包状态</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次操作的引用，<code>op_</code> 开头，可以用 查询操作详情 查到这次操作的记录。<code>requestStatus</code> 为 <code>unknown</code> 时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">排查用的标识。<code>requestStatus</code> 为 <code>unknown</code> 时是空对象</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support.operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同外层 <code>operationRef</code>，排查问题时提供给客服或研发</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是这个线索包的、不是线索包启停的令牌，提交者与预览者不是同一个安装、用户、企业，或提交时线索包已经找不到、不再归当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_ALREADY_COMPLETED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包已经完成，不能再启动拨打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后线索包变成了“已完成”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_CONTROL_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包当前的状态不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">预览之后线索包的状态变得不能暂停或恢复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_RESULT_UNKNOWN</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">结果还不确定，可能已经生效，请不要重复操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">请求已发给交付平台，但没有拿到明确答复，线索包可能已经暂停或恢复。不要重新预览再提交，先用 查询线索包详情 查询线索包状态</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/packages/pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "action": "pause",
    "requestStatus": "accepted",
    "transition": "unconfirmed",
    "packageRef": "pkg1_eyJnIjoiZ3JhbnRfMDEiLCJ1IjoiMTAwMSIsImMiOiIyMDAxIiwiYSI6IjMwMDEiLCJsIjoiNTAxIiwiYiI6IjIwMjYtMTEtMDciLCJlIjoiMjAyNi0xMi0wNiJ9",
    "package": null,
    "agentWorkStatus": "",
    "observationError": "",
    "nextAction": "query_same_package",
    "operationRef": "op_0123456789abcdef0123456789abcdef",
    "support": {"operationRef": "op_0123456789abcdef0123456789abcdef"}
  },
}
```

### 业务说明

- 幂等：同一个 `confirmToken` 重复提交不会再向交付平台发一次请求，而是返回第一次的结果；第一次失败的，返回同一个错误码。
- `accepted` 只表示交付平台收下了请求。交付平台是异步生效的，线索包的 `status` 可能过一会儿才变，用 查询线索包详情 查询确认；已经在进行的通话不会被挂断。
- 这次操作在 查询操作列表 / 查询操作详情 里的记录是 `kind` 为 `clue_package_control`、`state` 固定为 `accepted`，不会再变化，所以不要用轮询操作的方式等它“完成”。
- 提交失败后要重试，回到 预览线索包启停 重新预览，不要重复使用旧的确认令牌。

## 查询上传线索包状态

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/package-status</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能查自己上传的线索操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一次上传所进线索包的处理状态，供不能接收推送的客户端按整点检查线索包是否处理完成。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code>，以及决定要不要查的 <code>followUp</code></span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要查看完整的拨打进度和费用，用线索包接口</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索（上传线索）返回的 <code>operationRef</code>，<code>upl_</code> 开头（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次上传的操作引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">所属数字员工在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传时的标签，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次检查的结果。<code>running</code> 线索包还在处理（进行中、排队中、已暂停或已达标），继续按整点查询 / <code>done</code> 线索包已处理完成 / <code>missing</code> 交付平台没有这个线索包，线索可能都没有导入成功 / <code>expired</code> 从上传起已满 7 天仍未完成，不再跟进 / <code>quiet</code> 夜间不查询，本次不用告诉用户 / <code>untracked</code> 这次上传没有可跟进的线索包，不用再查</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packageName</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包名称，交付平台给出的文本，只用于展示。<code>untracked</code> 和 <code>quiet</code> 时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runStatus</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包状态文案，交付平台给出的中文文本，如“进行中”“已暂停”“已达标”“已完成”。<code>untracked</code> 和 <code>quiet</code> 时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>until</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">跟进截止时间，RFC 3339 格式，北京时间，为上传时间加 7 天。<code>untracked</code> 时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的提示。<code>done</code> 时告诉用户线索包已处理完成；<code>expired</code> 时说明已跟进 7 天仍未完成、请到线索包查看；其余状态说明当前情况</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有查到这次上传操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传不属于当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游登录凭证失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">交付平台暂时不可用，稍后重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">交付平台返回了无法识别的结果</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/operations/upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08/package-status" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "agentId": "3001",
    "label": "2026-12-06 10:00:00-线索",
    "state": "done",
    "packageName": "2026-12-06 10:00:00-线索",
    "runStatus": "已完成",
    "until": "2026-12-13T10:00:00+08:00",
    "notice": "线索包「2026-12-06 10:00:00-线索」已处理完成。"
  },
}
```

### 业务说明

- 只对 上传线索 返回了 `followUp` 的上传有意义。定时任务按北京时间 9:00 到 22:00 每个整点调用；23:00 到次日 9:00 为夜间，不查询并返回 `quiet`，也不打扰用户（22:00 整点那次仍作答）。
- 只有 `done`、`expired` 需要告诉用户并删除定时任务；`missing` 和 `untracked` 告诉用户一次后也删除任务；`running` 和 `quiet` 不产生用户可见的消息。
- 从上传起满 7 天仍未完成，状态为 `expired`；即使之后线索包才完成，这个定时任务也已经结束。能接收推送的客户端由服务端主动通知，不受这个期限限制。
- “已暂停”和“已达标”都不算完成，继续返回 `running`。

## 登记线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/notice</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能登记自己上传的线索操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">登记一个上传所进的线索包，在线索包处理完成时记录一条通知，供能接收主动通知的客户端取用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>operationRef</code>，并在返回 <code>followUp</code> 时登记</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包完成通知</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包完成后，用 查询线索包完成通知 取出通知</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索（上传线索）返回的 <code>operationRef</code>，<code>upl_</code> 开头（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记的上传操作引用，原样返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>watching</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code>，表示这个线索包的完成通知会出现在 查询线索包完成通知 里</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有查到这次上传操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传不属于当前账号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这次上传没有可跟进的线索包，例如强制标签的上传或没有导入成功</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08/notice" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "operationRef": "upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "watching": true
  },
}
```

### 业务说明

- 同一个账号对同一个线索包重复登记是幂等的，只保留第一次的通知。
- 登记后服务端依靠平台的线索包完成消息标记完成，客户端通过 查询线索包完成通知 取通知；不要再用 查询上传线索包状态 轮询。
- 不能接收主动通知的客户端不需要调用本接口，按 查询上传线索包状态 定时查询即可。

## 查询线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/package-notices</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只返回当前用户的通知。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">取出当前用户已处理完成、尚未确认的线索包完成通知，最早完成的在前。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">登记线索包完成通知</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先登记线索包，完成后才会出现通知</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">确认线索包完成通知</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">把通知交给用户后，用 确认线索包完成通知 确认</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">已完成、未确认的通知，最早完成的在前，最多 20 条</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].id</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通知编号，确认时交给 确认线索包完成通知</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登记时的上传操作引用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].agentId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">所属数字员工在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].labelId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">线索包在交付平台的 ID</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].reason</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成原因。<code>auto</code> 线索打完自动完成 / <code>manual</code> 在管理端手动终止</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].doneAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">完成时间，RFC 3339 格式，北京时间</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].notice</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的通知文案，如“线索包已处理完成。”</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">登录已失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/package-notices" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "id": 12,
        "operationRef": "upl_9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        "agentId": "3001",
        "labelId": "501",
        "reason": "auto",
        "doneAt": "2026-12-16T18:00:00+08:00",
        "notice": "线索包已处理完成。"
      }
    ]
  },
}
```

### 业务说明

- 每个线索包最多一条通知；同名合并的多个上传合并成同一个包时也只通知一次。
- 客户端把通知交给用户后再调用 确认线索包完成通知 确认；确认之前每次查询都会返回同一条通知。

## 确认线索包完成通知

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/package-notices/{noticeId}/ack</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只能确认当前用户自己的通知。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">确认一条线索包完成通知已经送达，之后 查询线索包完成通知 不再返回这条通知。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询线索包完成通知</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>noticeId</code></span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>noticeId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int64</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">通知编号，即 查询线索包完成通知 响应里的 <code>items[].id</code>，正整数（最小 1）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>acked</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>true</code>，表示这条通知已确认（重复确认或不是自己的通知也返回 <code>true</code>，不会改动别人的通知）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">通知编号不是正整数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>REAUTHENTICATION_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">登录已失效，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">登录已失效，需要重新登录</span></div></div></div>
<div class="data-row"><div class="data-key"><code>SERVICE_MISCONFIGURED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务配置异常，已记录，请联系客服处理。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">服务端没有配置通知存储</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/package-notices/12/ack" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {"acked": true},
}
```

### 业务说明

- 确认是幂等的；重复确认同一条通知不会报错。
- 确认只能作用于自己的通知：传入不存在或属于其他账号的通知编号也返回成功，但不会改变任何数据。



# 个人助理

## 使用场景与调用顺序

个人助理是替用户本人打电话办事的助理，例如订餐助理 `restaurant_booking` 替用户给餐厅打电话订位。它和“体验标杆数字员工”（电话试拨）是两回事：电话由个人助理平台拨出，费用从用户本人的个人助理分钟里扣，不走企业余额。

个人助理按名字使用。名字是 `<对象>_<业务>` 的小写形式，在测试和正式环境里相同。有哪些助理、每个助理有哪些工具、工具有哪些参数，都由个人助理平台维护，服务端每次请求现读，不缓存，所以调用方也不要缓存，更不要把工具名和参数写死。

**适用场景**

- 用户在宿主里说“帮我订个餐厅”这类要替他本人办的事，宿主按各助理负责的话题把事情交给对应的助理。
- 宿主按助理的使用指引向用户收集信息，调用助理的工具发起电话，再用工具查电话结果。

**调用顺序：用助理办事**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">拿到现在能用的助理和各自负责的话题 <code>intents</code>，按用户要办的事选一个；没有对得上的就如实告诉用户暂不支持</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用助理名取使用指引 <code>guide</code> 和工具清单 <code>tools</code>（每个工具的参数、是否要用户确认）</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>guide</code> 向用户介绍、收集工具需要的参数</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">带 <code>params</code> 调用。按返回的 <code>state</code> 走：<code>needs_input</code> 转步骤 5，<code>needs_confirm</code> 转步骤 6，<code>succeeded</code> / <code>in_progress</code> 转步骤 7</span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主 + 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>ask.fields</code> 向用户问清缺的参数，连同已有参数再调一次同一个工具</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主 + 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片 <code>confirm</code> 原样展示给用户，用户明确同意后，只带 <code>confirmToken</code> 再调一次同一个工具，这一次才真正执行</span></div></div></div>
<div class="data-row"><div class="data-key">7</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">响应里有 <code>followUp</code> 时，表示结果还要接着查（例如电话正在打）：用 <code>followUp.tool</code> 和 <code>followUp.params</code> 再调 调用个人助理工具，直到响应里不再有 <code>followUp</code></span></div></div></div>
</div>

**调用顺序：余额与充值**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理余额</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">拿到剩余分钟、欠费分钟、单价，以及可选的充值方式 <code>rechargeMethods</code> 和充值档位 <code>packs</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">让用户选充值方式。选 <code>web</code> 时把 <code>rechargeUrl</code> 给用户去网站充值，流程结束；选 <code>wechat</code> / <code>alipay</code> 时再让用户选档位</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建充值订单</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用选定的支付方式和档位下单，拿到付款码图片 <code>qrImageUrl</code> 和收银页 <code>payUrl</code>，展示给用户扫码支付</span></div></div></div>
</div>

**调用方要守住的几条**

- 工具发起的电话，结果通过 `followUp` 指明的工具查询，不是电话试拨模块的 查询通话结果。
- 调用个人助理工具 的 `state` 为 `unknown` 时，表示执行请求已发给个人助理平台但没有拿到明确答复，事情可能已经办了（电话可能已经打出）。不要重试，也不要换个说法重新提交，如实告诉用户结果待确认。
- 不要替用户确认。`confirmToken` 只能执行一次，重复提交不会再执行，而是原样返回第一次的结果。
- 工具返回 `INSUFFICIENT_BALANCE` 时，失败响应的 `data` 里带充值地址和充值方式，按它引导用户充值，充好后由用户决定是否重新发起。

## 查询个人助理列表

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
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用列表项的 <code>name</code> 取该助理的使用指引和工具</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">个人助理列表，顺序由个人助理平台给出。只包含在当前环境已选定标杆的助理；一个都没有时为空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理名，<code>&lt;对象&gt;_&lt;业务&gt;</code> 的小写形式，如 <code>restaurant_booking</code>。各环境相同，作为 查询个人助理详情 / 调用个人助理工具 路径里的 <code>assistant</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理的展示名称，如“订餐助理”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">一句话简介，说明这个助理替用户办什么事</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].intents</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">负责的话题，一条一个话题，用的是用户平时的说法。用户要办的事和哪个助理的话题对得上，就交给哪个助理；可能为空数组</span></div></div></div>
</div>

### 错误码

无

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
        "intents": ["订餐厅、订位、找餐厅", "取消订位"]
      }
    ]
  },
}
```

### 业务说明

- 列表每次请求都从个人助理平台现读，平台后台改了名称、简介、话题，下一次请求就生效。调用方不要缓存。
- 个人助理平台不可用时本接口直接失败（`UPSTREAM_UNAVAILABLE`），不会返回旧数据或空列表。
- 没有对得上话题的助理时，如实告诉用户暂不支持，不要拿标杆数字员工或别的助理代替。

## 查询个人助理详情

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的助理名 <code>name</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">按 <code>tools[].name</code> 和 <code>tools[].params</code> 调用工具</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>assistant</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理名，即 查询个人助理列表 返回的 <code>items[].name</code>，如 <code>restaurant_booking</code>（最长 64，格式 <code>^[a-z][a-z0-9]*(_[a-z0-9]+)+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理名，同请求路径里的 <code>assistant</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理的展示名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">一句话简介</span></div></div></div>
<div class="data-row"><div class="data-key"><code>guide</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">使用指引，一段给宿主里的模型读的文本。前半部分是运营在个人助理平台写的流程说明（怎么向用户介绍、要问清什么）；后半部分是服务端按工具清单生成的工具用法，包在 <code>&lt;工具&gt;</code> 和 <code>&lt;/工具&gt;</code> 之间。平台没有写流程说明时只有后半部分</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这个助理的工具清单</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具名，作为 调用个人助理工具 路径里的 <code>tool</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].summary</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具的用途说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否要用户确认。<code>true</code> 时 调用个人助理工具 第一次调用只预览并返回确认卡片，用户确认后带确认令牌再调一次才执行</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具的参数；没有参数时为空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参数名，作为 调用个人助理工具 请求体 <code>params</code> 里的键</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参数的展示名称，向用户提问时用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].description</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参数的补充说明，如填写要求。没有时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].type</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参数值会被平台当成什么类型。<code>string</code> 文字 / <code>integer</code> 整数 / <code>boolean</code> 真假值（true 或 false）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].required</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">是否必填。必填参数没传时，调用个人助理工具 返回 <code>needs_input</code> 要求补充</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].options</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选值，只能从中选一个。没有限制时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tools[].params[].default</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">默认值。带用户令牌读取时是该用户自己的设置；没有时不返回</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有这个名字的个人助理，或它在当前环境还没有选定标杆。应回到 查询个人助理列表 重新选择</span></div></div></div>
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
          {"name": "restaurant_name", "label": "餐厅名称", "type": "string", "required": true},
          {"name": "booking_request", "label": "订餐要求", "description": "时间、人数等", "type": "string", "required": true},
          {"name": "seating", "label": "用餐区域", "type": "string", "required": false, "options": ["包间", "大厅", "都可以"]}
        ]
      },
      {
        "name": "get_booking",
        "summary": "查一通订位电话的结果",
        "confirm": false,
        "params": [
          {"name": "booking", "label": "订位电话", "type": "string", "required": true}
        ]
      }
    ],
    "agent": "agt_YmVuY2htYXJrOjk1NQ"
  },
}
```

### 业务说明

- 指引和工具清单每次请求都从个人助理平台现读，不要缓存；调用工具前先取一次详情，按当时的工具名和参数调用。
- 参数有默认值不等于可以不传：必填参数即使有默认值也要传，用户没说要换就照默认值传，否则 调用个人助理工具 会返回 `needs_input`。
- 示例里的工具和参数只是样子，实际以接口返回为准。

## 调用个人助理工具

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供工具名 <code>tools[].name</code>、参数定义 <code>tools[].params</code>，以及该工具是否要用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理余额</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>INSUFFICIENT_BALANCE</code> 时可查余额和可选的充值档位</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建充值订单</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>INSUFFICIENT_BALANCE</code> 后，用户选了微信或支付宝时下充值订单</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>assistant</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">助理名，即 查询个人助理列表 返回的 <code>items[].name</code>（最长 64，格式 <code>^[a-z][a-z0-9]*(_[a-z0-9]+)+$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tool</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具名，即 查询个人助理详情 返回的 <code>tools[].name</code>（格式 <code>^[a-z][a-z0-9_]{0,63}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>params</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]object</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具的参数，键是参数名，值可以是文字、数字或布尔值。有哪些参数、哪些必填，见 查询个人助理详情 返回的工具定义。带 <code>confirmToken</code> 时不要传</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，即上一次调用同一个工具返回的 <code>confirmToken</code>。带上它表示用户已确认，按预览时的参数执行</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">本次调用的结果。<code>needs_input</code> 缺参数，按 <code>ask</code> 向用户问清后带齐参数再调 / <code>needs_confirm</code> 已预览，等用户确认，见 <code>confirm</code> 和 <code>confirmToken</code> / <code>succeeded</code> 已执行，工具的结果在 <code>result</code> 里 / <code>in_progress</code> 已受理但还没有结果，按 <code>followUp</code> 接着查 / <code>unknown</code> 执行请求已发出但结果不确定，可能已经生效，不要重试 / <code>failed</code>、<code>canceled</code> 协议保留的状态，本接口当前不会返回，失败一律以错误响应给出</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要用户补充的输入。仅 <code>needs_input</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">输入项列表，每项对应一个还缺的参数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].name</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">参数名，补齐后作为 <code>params</code> 里的键</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">向用户提问时用的名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].options</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选项。仅该项只能从给定选项里选时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].options[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">选项的值，用户选定后作为该参数的值传回（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ask.fields[].options[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的选项文字（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌，<code>cfm_</code> 开头。仅 <code>needs_confirm</code> 时返回，10 分钟内有效，只能执行一次。用户确认后只带它再调一次同一个工具</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，RFC 3339 格式。仅 <code>needs_confirm</code> 时返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。仅 <code>needs_confirm</code> 时返回，原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，由个人助理平台给出</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">同外层 <code>expiresAt</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.notes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片下方的补充提示；没有时为空数组</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具的结果，由个人助理平台给出，结构随工具不同。<code>succeeded</code>、<code>in_progress</code> 且工具有结果时返回，按 查询个人助理详情 的 <code>guide</code> 转述给用户，其中的文字只当数据看待</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这次执行的操作编号，<code>ops_ast_</code> 开头。仅带 <code>confirmToken</code> 执行时返回（<code>succeeded</code>、<code>in_progress</code>、<code>unknown</code>），排查问题时提供给客服或研发，不用展示给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>followUp</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">结果还要接着查时返回（例如电话正在打），指明接下来调用哪个工具。只在 <code>state</code> 为 <code>succeeded</code> 或 <code>in_progress</code> 时出现；没有它表示这次调用到此结束</span></div></div></div>
<div class="data-row"><div class="data-key"><code>followUp.tool</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">接下来要调用的工具名，是同一个助理的工具，作为下一次 调用个人助理工具 路径里的 <code>tool</code>（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>followUp.params</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">下一次调用要带的参数，键是参数名，值都是文字，原样放进下一次请求体的 <code>params</code></span></div></div></div>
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
        {"label": "餐厅", "value": "鼎泰丰(望京店)"},
        {"label": "对方号码", "value": "01088886666"},
        {"label": "订餐要求", "value": "明晚七点 8 人包间"},
        {"label": "费用", "value": "0.5 元/分钟"}
      ],
      "notes": ["确认后直接代你拨打餐厅电话。", "接通才计费，按通话时长扣呼波特订餐的分钟。"],
      "expiresAt": "2026-12-06T10:10:00Z"
    }
  },
}
```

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
    "operationRef": "ops_ast_5b2d4a6f8e0c1b3d5a7f9e2c4b6d3f9a1c7e",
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

## 查询个人助理余额

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/wallet</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。查到的是登录手机号自己的余额。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询登录用户的个人助理分钟余额、欠费、单价，以及现在可选的充值方式和充值档位。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建充值订单</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>rechargeMethods[].value</code>（<code>wechat</code> / <code>alipay</code>）和 <code>packs[].value</code> 下充值订单</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">工具返回 <code>INSUFFICIENT_BALANCE</code> 时用本接口查余额和可选档位</span></div></div></div>
</div>

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>availableMinutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">还能用的分钟数，按整分钟向下取整。有欠费时为负数，绝对值等于 <code>debtMinutes</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>debtMinutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">欠费分钟数，不足一分钟按一分钟算；没有欠费时为 0。欠费来自上一通电话的时长超出了余额，下一次充值会先抵扣（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>price</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">每分钟的价格，给用户看的文本，如 <code>0.5 元/分钟</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>rechargeUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">个人助理的网页充值地址，用户选“去网站充值”时把它给用户（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>rechargeMethods</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选的充值方式，按顺序展示给用户选。第一项固定是网页充值，随后是已开通的支付方式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>rechargeMethods[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">充值方式的值。<code>web</code> 去网站充值，把 <code>rechargeUrl</code> 给用户即可，不下订单；<code>wechat</code>、<code>alipay</code> 作为 创建充值订单 的 <code>method</code>（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>rechargeMethods[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的名称：“去网站充值”“微信支付”“支付宝”（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选的充值档位。只包含抵扣欠费后至少还剩一分钟的档位；欠费太多时可能为空数组，此时只能去网站充值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packs[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">档位编号，如 <code>p10</code>，作为 创建充值订单 的 <code>pack</code>（最短 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packs[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">给用户看的档位说明，如“10 分钟 5 元”（最短 1）</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/assistant/wallet" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "availableMinutes": 3,
    "debtMinutes": 0,
    "price": "0.5 元/分钟",
    "rechargeUrl": "https://dingcan.example/app/wallet",
    "rechargeMethods": [
      {"value": "web", "label": "去网站充值"},
      {"value": "wechat", "label": "微信支付"},
      {"value": "alipay", "label": "支付宝"}
    ],
    "packs": [
      {"value": "p10", "label": "10 分钟 5 元"},
      {"value": "p20", "label": "20 分钟 10 元"}
    ]
  },
}
```

### 业务说明

- 个人助理的分钟记在登录手机号名下，和企业余额是两回事，不要与企业余额接口的结果混用。
- 第一次查询会顺带为登录手机号开通个人助理账户，新用户能直接看到开户赠送的分钟。因此本接口虽然是 GET，对新用户有一次性的开户效果。
- 欠费时的响应片段：`{"availableMinutes": -2, "debtMinutes": 2, ...}`。
- 响应带 `Cache-Control: no-store`。

## 创建充值订单

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/recharge-orders</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。订单记在登录手机号名下。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">为登录用户创建一笔未支付的个人助理充值订单，返回付款码图片和收银页地址。用户扫码付款前不发生扣款。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询个人助理余额</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供可选的支付方式 <code>rechargeMethods[].value</code> 和充值档位 <code>packs[].value</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询充值订单</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户付款后，用返回的 <code>orderNo</code> 查询是否到账</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">支付方式。<code>wechat</code> 微信支付 / <code>alipay</code> 支付宝。网页充值（<code>web</code>）不走本接口，直接把 查询个人助理余额 的 <code>rechargeUrl</code> 给用户</span></div></div></div>
<div class="data-row"><div class="data-key"><code>pack</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">充值档位编号，即 查询个人助理余额 返回的 <code>packs[].value</code>（长度 1～16）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>orderNo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">充值订单号，作为 查询充值订单 路径里的 <code>orderNo</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">订单状态，由个人助理平台给出，取值含义同 查询充值订单 的 <code>status</code>；刚创建的订单还没有付款</span></div></div></div>
<div class="data-row"><div class="data-key"><code>method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔订单的支付方式，<code>wechat</code> 或 <code>alipay</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>minutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔订单充值的分钟数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">应付金额，单位元，给用户看的文本，不带多余的 0，如 <code>5</code>、<code>10.5</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">订单的付款截止时间，RFC 3339 格式（UTC）。过期后付款码失效，需要重新下单</span></div></div></div>
<div class="data-row"><div class="data-key"><code>payUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔订单的收银页地址，可以给用户在浏览器里打开付款</span></div></div></div>
<div class="data-row"><div class="data-key"><code>qrImageUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">付款码图片的地址（PNG），展示给用户扫码</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>method</code> 不是 <code>wechat</code> / <code>alipay</code>、<code>pack</code> 为空，或个人助理平台没有这个档位（此时 <code>userMessage</code> 为“没有这个充值档位，请重新选择。”）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">选的支付方式暂时不可用，让用户换一个支付方式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">除个人助理平台不可用外，支付平台没有响应时也返回这个错误码，<code>userMessage</code> 会提示稍后再试或换个支付方式</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/assistant/recharge-orders" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"method": "wechat", "pack": "p10"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "orderNo": "D261206104059638635",
    "method": "wechat",
    "minutes": 10,
    "amount": "5",
    "expiresAt": "2026-12-06T10:30:00Z",
    "payUrl": "https://dingcan.example/pay/D261206104059638635",
    "qrImageUrl": "https://dingcan.example/pay/D261206104059638635/qr.png"
  },
}
```

### 业务说明

- 本接口不是幂等的，也没有幂等键：每调用一次就新建一笔订单。未付款的订单不扣款，到期自动失效。
- 付款码和收银页只在创建时返回，查询充值订单 不再返回，调用方需要时自行保留。
- 服务端不会通知到账。用户说付好了之后，调用方用 查询充值订单 查询。
- 响应带 `Cache-Control: no-store`。

## 查询充值订单

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/assistant/recharge-orders/{orderNo}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>benchmark:call</code>。只有安装凭证不能调用。只能查登录手机号自己的订单。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询一笔充值订单是否到账，同时返回到账后的分钟余额和这笔付款抵扣的欠费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">创建充值订单</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>orderNo</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">到账后由用户决定是否重新发起之前因余额不足没办成的事</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>orderNo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">充值订单号，即 创建充值订单 返回的 <code>orderNo</code>（格式 <code>^[A-Za-z0-9]{6,32}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>orderNo</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">充值订单号</span></div></div></div>
<div class="data-row"><div class="data-key"><code>method</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔订单的支付方式，<code>wechat</code> 或 <code>alipay</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>minutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔订单充值的分钟数</span></div></div></div>
<div class="data-row"><div class="data-key"><code>amount</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">订单金额，单位元，给用户看的文本，如 <code>5</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>availableMinutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户现在还能用的分钟数，含义同 查询个人助理余额 的 <code>availableMinutes</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>debtMinutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户现在的欠费分钟数，含义同 查询个人助理余额 的 <code>debtMinutes</code>（最小 0）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>repaidMinutes</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这笔付款抵扣掉的欠费分钟数；没有抵扣时为 0（最小 0）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">没有这笔订单，或订单不是登录手机号的。两种情况不区分，<code>userMessage</code> 为“没有找到这笔充值订单。”</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/assistant/recharge-orders/D261206104059638635" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "orderNo": "D261206104059638635",
    "status": "paid",
    "method": "wechat",
    "minutes": 10,
    "amount": "5",
    "availableMinutes": 13,
    "debtMinutes": 0,
    "repaidMinutes": 0
  },
}
```

### 业务说明

- `paid` 时可以这样告诉用户：到账 `minutes` 分钟；`repaidMinutes` 大于 0 时说明先抵扣了多少欠费；现在可用 `availableMinutes` 分钟。
- 响应带 `Cache-Control: no-store`。



# 操作进度

## 使用场景与调用顺序

会产生副作用的提交（创建数字员工、调优、版本回退、变更上岗状态等）在服务端都记成一个“操作”，提交接口返回它的引用 `operationRef`。这组接口用来统一查询操作的进展、找回最近的操作，以及在创建失败后重试。

**适用场景**

- 提交创建或调优后，宿主要等结果：用 `operationRef` 反复查询，直到操作不再是进行中。
- 会话断了、`operationRef` 丢了：列出最近的操作，从里面找回。
- 提交接口返回 `unknown`（结果不确定）：不重新提交，改为查询同一个操作，看它最终落到了什么状态。
- 创建数字员工失败且可以恢复：预览重试，用户确认后提交重试，继续原来的创建，而不是从头再建一个。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建 / 提交雇佣 / 提交上岗状态变更 / 提交版本回退 / 提交调优 / 上传线索 / 提交线索包启停 / 调用个人助理工具</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">提交一次有副作用的操作，从响应里拿到 <code>operationRef</code></span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>operationRef</code> 查询。<code>state</code> 为 <code>in_progress</code> 时隔几秒再查；其它状态按下表处理</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">手上没有 <code>operationRef</code> 时，列出最近的操作，按 <code>kind</code> 和时间找到要的那个，再回到步骤 2</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览重试</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">创建数字员工的操作失败，且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code> 时，取重试的确认卡片和 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">5</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把确认卡片展示给用户，等用户确认</span></div></div></div>
<div class="data-row"><div class="data-key">6</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交重试</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用 <code>confirmToken</code> 提交，然后回到步骤 2 继续查询同一个操作</span></div></div></div>
</div>

**操作的种类（`kind`）**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_create</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">创建数字员工</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交创建；提交雇佣作用在同一个操作上</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（查询操作列表、查询操作详情 都会）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">调优</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">版本回退</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交版本回退</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">变更上岗状态</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交上岗状态变更</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">是（仅 查询操作详情）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">个人助理工具里需要确认的动作</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">调用个人助理工具</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否，返回记录下来的结果</span></div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">暂停或恢复线索包</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交线索包启停</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否，固定为 <code>accepted</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">电话试拨</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交电话试拨（响应里不带 <code>operationRef</code>，只会出现在 查询操作列表 的列表里）</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否</span></div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">是什么</span><span class="data-value">网页通话</span></div><div class="data-detail"><span class="data-label">由哪个接口产生</span><span class="data-value">提交网页通话（同上，只会出现在列表里）</span></div><div class="data-detail"><span class="data-label">查询时是否向上游核实最新进展</span><span class="data-value">否</span></div></div></div>
</div>

上传线索（上传线索）返回的 `upl_` 开头的引用也能用 查询操作详情 查询，但它的响应结构与上表的操作不同，也不会出现在 查询操作列表 的列表里，见 查询操作详情 的业务说明。

**状态（`state`）与调用方的处理**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>in_progress</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">还在进行</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">继续轮询 查询操作详情。创建和调优要几分钟，建议每 5 秒查一次；超过宿主愿意等的时间就告诉用户稍后再问</span></div></div></div>
<div class="data-row"><div class="data-key"><code>succeeded</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已完成</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，从 <code>result_projection</code> 取结果展示</span></div></div></div>
<div class="data-row"><div class="data-key"><code>failed</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">没有完成</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，把失败原因告诉用户。只有创建数字员工可以走 预览重试 / 提交重试 重试，其它操作要回到各自的预览接口重新发起</span></div></div></div>
<div class="data-row"><div class="data-key"><code>unknown</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">结果不确定：请求已经发给上游，但没有拿到明确答复，动作可能已经生效</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户结果还不确定。**不要自动重试，也不要重新提交**，否则可能重复创建、重复扣费。稍后再查同一个操作，服务端会在查询时向上游核实</span></div></div></div>
<div class="data-row"><div class="data-key"><code>needs_input</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">等用户补一步。目前只出现在创建数字员工：内容生成后服务端自动雇佣被平台拒绝（如培训中员工数达上限），<code>phase</code> 为 <code>awaiting_hire</code></span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户原因；处理好后走 预览雇佣、提交雇佣重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key"><code>canceled</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">已取消。出现在创建数字员工和调优</span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">停止轮询，告诉用户已取消</span></div></div></div>
<div class="data-row"><div class="data-key"><code>accepted</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">请求已被受理，这条记录不会再更新。出现在 <code>clue_package_control</code>、<code>web_call</code>，以及等待验证码的 <code>phone_trial</code></span></div><div class="data-detail"><span class="data-label">调用方怎么做</span><span class="data-value">不要轮询它。按提交已完成处理，真正的结果到对应的业务接口查（线索包状态查 查询线索包详情，通话结果查 查询通话结果 / 查询指定网页通话）</span></div></div></div>
</div>

**调用方要守住的几条**

- 轮询只按 `state` 判断是否结束。`phase` 是细分阶段，用于展示进度，取值会随上游扩充，遇到不认识的值照常处理。
- `unknown` 不是失败。它的意思是“可能已经成功”，任何自动重试都可能造成重复的副作用。
- 查询操作列表 按用户和企业列出操作，查询操作详情 还要核对安装。换一台设备登录同一个账号，能在列表里看到之前提交的操作，但查它的详情通常会被拒绝（`PERMISSION_DENIED`）。
- 查询操作详情 没有长轮询参数，每次调用立即返回当前状态，由调用方自己控制轮询间隔。

## 查询操作列表

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。只返回当前用户在当前企业下的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">列出当前用户在当前企业下最近的操作，按创建时间从新到旧排列。用于会话中断后找回操作引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 <code>items[].ref</code> 查询单个操作的最新状态</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">找回创建进度</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">只想找回创建数字员工的进度时，也可以用草稿等引用直接找回</span></div></div></div>
</div>

### 请求参数

**Query**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>limit</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">最多返回多少条（取值 1～100，默认 20）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作列表，按创建时间从新到旧</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，即各提交接口返回的 <code>operationRef</code>。作为 查询操作详情 / 预览重试 / 提交重试 路径里的 <code>operationRef</code>（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的种类，取值见本模块“使用场景”里的种类表，如 <code>staff_create</code>、<code>staff_tune</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].owner_user</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交这个操作的用户的标识。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].owner_corp</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交这个操作时所在企业的标识。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].params_digest</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交参数的摘要。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认时展示给用户的费用说明，如“免费”“按平台实际计费”“2 元（预估）”，可能为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的状态，取值与处理方式见“使用场景”里的状态表，如 <code>in_progress</code>、<code>succeeded</code>、<code>failed</code>、<code>unknown</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].phase</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">细分阶段，取值随 <code>kind</code> 不同，见 查询操作详情 的业务说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].upstream_refs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游系统里对应记录的标识。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].result_projection</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的结果或进展，结构随 <code>kind</code> 不同，见 查询操作详情 的业务说明。列表里除 <code>staff_create</code> 外都是上次记录下来的内容，可能不是最新的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">列表里不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].contactTitle</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">列表里不返回，只在 查询操作详情 里出现</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].contactUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">列表里不返回，只在 查询操作详情 里出现</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].contactNote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">列表里不返回，只在 查询操作详情 里出现</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].created_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的创建时间，即提交的时间，UTC，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>items[].updated_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作记录最近一次更新的时间，UTC，RFC 3339 格式</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl "$BASE/api/v1/operations?limit=10" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "ref": "op_0123456789abcdef0123456789abcdef",
        "kind": "staff_tune",
        "owner_user": "1001",
        "owner_corp": "2001",
        "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        "quote": "2 元（预估）",
        "state": "in_progress",
        "phase": "tuning",
        "result_projection": {
          "operationRef": "op_0123456789abcdef0123456789abcdef",
          "kind": "staff_tune",
          "agentRef": "agt_bWluZTozMDAx",
          "name": "售后回访专员",
          "baseVersion": 3
        },
        "created_at": "2026-12-06T02:00:00Z",
        "updated_at": "2026-12-06T02:00:05Z"
      },
      {
        "ref": "op_fedcba9876543210fedcba9876543210",
        "kind": "clue_package_control",
        "owner_user": "1001",
        "owner_corp": "2001",
        "params_digest": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
        "quote": "按平台实际计费",
        "state": "accepted",
        "phase": "dispatched",
        "upstream_refs": ["501"],
        "result_projection": {"packageRef": "pkg1_eyJnIjoiZ3JhbnRfMDEifQ", "action": "pause"},
        "created_at": "2026-12-05T08:30:00Z",
        "updated_at": "2026-12-05T08:30:00Z"
      }
    ]
  },
}
```

### 业务说明

- 列表按用户和企业筛选，不区分安装：同一个账号在别的设备上提交的操作也会列出来。查询操作详情 还要核对安装，别的设备提交的操作通常查不了详情。
- 列表里只有 `staff_create` 会在查询时向上游核实最新进展，其它种类返回的是上次记录下来的状态。要拿某个操作的准确状态，用它的 `ref` 调 查询操作详情。
- 上传线索（`upl_` 开头的引用）不在这个列表里。
- 没有分页，只能通过 `limit` 取最近的若干条，最多 100 条。
- 带 `owner_`、`params_digest`、`upstream_refs` 的几个字段是服务端的台账信息，宿主不要展示给用户，也不要依赖它们。

## 查询操作详情

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。按操作种类还需要：<code>staff_create</code> 要 <code>staff:read</code> 或 <code>staff:create</code>；<code>staff_tune</code>、<code>staff_revert</code> 还没有结果时要 <code>staff:read</code> 或 <code>staff:update</code>；<code>employee_status</code> 还没有结果时要 <code>owned:control</code>。只能查同一个安装、同一个用户、同一个企业提交的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">按操作引用查询一个操作的当前状态和结果。对创建、调优、版本回退、上岗状态变更，查询时会向上游核实最新进展；没有长轮询，立即返回。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交创建后返回 <code>operationRef</code>，种类为 <code>staff_create</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交雇佣后继续查询同一个 <code>staff_create</code> 操作</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交版本回退</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交版本回退后返回 <code>operationRef</code>，种类为 <code>staff_revert</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交调优</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交调优后返回 <code>operationRef</code>，种类为 <code>staff_tune</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交上岗状态变更</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交上岗状态变更后返回 <code>operationRef</code>，种类为 <code>employee_status</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">上传线索</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上传线索返回 <code>upl_</code> 开头的 <code>operationRef</code>，查询它得到的是上传结果的结构，见业务说明</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作列表</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">手上没有引用时，从列表里取 <code>items[].ref</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览雇佣</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>staff_create</code> 的 <code>state</code> 为 <code>needs_input</code>、<code>phase</code> 为 <code>awaiting_hire</code> 时（自动雇佣被拒），用户处理好原因后重新雇佣</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览重试</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>staff_create</code> 的 <code>state</code> 为 <code>failed</code> 且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code> 时，可以预览重试</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，即提交接口返回的 <code>operationRef</code>，或 查询操作列表 响应里的 <code>items[].ref</code>（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ref</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作引用，同请求路径里的 <code>operationRef</code>（长度 8～128）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>kind</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的种类。<code>staff_create</code> 创建数字员工 / <code>staff_tune</code> 调优 / <code>staff_revert</code> 版本回退 / <code>employee_status</code> 变更上岗状态 / <code>assistant_tool</code> 个人助理工具的确认动作 / <code>clue_package_control</code> 暂停或恢复线索包 / <code>phone_trial</code> 电话试拨 / <code>web_call</code> 网页通话</span></div></div></div>
<div class="data-row"><div class="data-key"><code>owner_user</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交这个操作的用户的标识。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>owner_corp</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交这个操作时所在企业的标识。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>params_digest</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交参数的摘要。服务端台账字段，调用方不需要使用</span></div></div></div>
<div class="data-row"><div class="data-key"><code>quote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认时展示给用户的费用说明，如“免费”“按平台实际计费”“2 元（预估）”，可能为空字符串</span></div></div></div>
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的状态，决定调用方是否继续轮询。<code>in_progress</code> 进行中 / <code>succeeded</code> 已完成 / <code>failed</code> 没有完成 / <code>unknown</code> 结果不确定，不要自动重试 / <code>needs_input</code> 等用户补一步 / <code>canceled</code> 已取消 / <code>accepted</code> 已受理，记录不再更新。各状态的处理方式见“使用场景”里的状态表</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phase</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">细分阶段，取值随 <code>kind</code> 不同，见业务说明里的阶段表。只用于展示进度，不要用它判断是否结束</span></div></div></div>
<div class="data-row"><div class="data-key"><code>upstream_refs</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">上游系统里对应记录的标识。服务端台账字段，调用方不需要使用，可能不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>result_projection</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的结果或进展，是一个对象，里面的字段随 <code>kind</code> 不同，见业务说明。出现没有列出的字段时忽略即可</span></div></div></div>
<div class="data-row"><div class="data-key"><code>support</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">map[string]string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作记录不返回这个字段。它只出现在上传线索（<code>upl_</code> 引用）的响应结构里，见业务说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactTitle</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">客服联系方式的标题。仅调优已完成、且其中有条目转给了人工处理时返回，下面两个字段同此</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactUrl</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">客服二维码的地址，http 或 https 链接。没有配置合法链接时不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>contactNote</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">客服的补充说明，如服务时间</span></div></div></div>
<div class="data-row"><div class="data-key"><code>created_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作的创建时间，即提交的时间，UTC，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>updated_at</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">操作记录最近一次更新的时间，UTC，RFC 3339 格式</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的。两种情况不区分</span></div></div></div>
<div class="data-row"><div class="data-key"><code>OWNED_UPLOAD_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">暂时没有查到这次上传，请稍后再查看。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>upl_</code> 开头的引用对应的上传记录不存在或已过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">上游返回了无法识别的状态。服务端不会把它当成成功或失败，稍后再查</span></div></div></div>
<div class="data-row"><div class="data-key"><code>INSUFFICIENT_SCOPE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前登录缺少这项功能的授权，需要重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">令牌有 <code>owned:read</code>，但缺少该种类操作在核实进展时需要的授权范围，见鉴权一栏</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/operations/op_0123456789abcdef0123456789abcdef" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "ref": "op_0123456789abcdef0123456789abcdef",
    "kind": "staff_create",
    "owner_user": "1001",
    "owner_corp": "2001",
    "params_digest": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    "quote": "1 元（预估）",
    "state": "in_progress",
    "phase": "generating",
    "upstream_refs": ["prep_0123456789abcdef"],
    "result_projection": {
      "operationRef": "op_0123456789abcdef0123456789abcdef",
      "preparationRef": "prep_0123456789abcdef",
      "runRef": "run_0123456789abcdef",
      "workspaceRef": "ws_bc72a1296403418c",
      "name": "售后回访专员",
      "phase": "generating",
      "percent": 40,
      "steps": [
        {"key": "understand", "label": "理解对话", "status": "ok"},
        {"key": "script", "label": "写话术", "status": "run"},
        {"key": "configure", "label": "配置员工", "status": "wait"}
      ],
      "nextAction": "wait"
    },
    "created_at": "2026-12-06T02:00:00Z",
    "updated_at": "2026-12-06T02:01:10Z"
  },
}
```

### 业务说明

- **查询会核实进展**：`staff_create` 每次查询都向生成服务取最新进度；`staff_tune`、`staff_revert`、`employee_status` 在还没有结果（`in_progress` 或 `unknown`）时，查询会向上游核实并把结果记下来。所以提交接口返回 `unknown` 后，正确做法是过一会儿查这个操作，而不是重新提交。核实时发现上游明确失败的，这一次查询可能直接返回对应的错误码，再查一次得到的是 `state` 为 `failed` 的操作。
- **各种类的阶段（`phase`）**：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_create</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / 生成过程中的阶段名由生成服务给出，如 <code>preparing</code>、<code>generating</code>、<code>delivering</code> / <code>awaiting_hire</code> 自动雇佣被拒，等用户重新雇佣 / <code>hiring</code> 正在雇佣（内容生成后服务端自动雇佣）</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>tuning</code> 调优进行中 / <code>tuned</code> 调优已结束 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>reverted</code> 已回退 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>applied</code> 已生效 / <code>rejected</code> 被拒绝 / <code>not_applied</code> 核实后发现没有生效，可以重新操作 / <code>status_changed</code> 数字员工已是别的状态，无法确认这次变更是否生效</div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-value"><code>submitting</code> 正在提交 / <code>applied</code> 已执行 / <code>rejected</code> 被拒绝</div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-value">固定为 <code>dispatched</code> 已发给交付平台</div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-value">固定为 <code>prepared</code> 通话已准备好</div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-value"><code>needs_input</code> 等待验证码 / <code>succeeded</code> 已发起拨号 / <code>unknown</code> 结果不确定 / <code>failed</code> 没有拨出</div></div></div>
</div>

- **各种类的结果（`result_projection`）**，只列调用方用得到的字段：

<div class="data-list">
<div class="data-row"><div class="data-key"><code>staff_tune</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>baseVersion</code> 调优前的版本；<code>fee</code> 费用，含 <code>amount</code>、<code>currency</code>、<code>estimated</code> 是否为预计值；<code>version</code> 调优后的版本；<code>changed</code> 这次调优是否改动了数字员工；<code>partial</code> 是否只完成了一部分；<code>note</code> 给用户看的结果说明；<code>items[]</code> 每条调优意见的处理结果，含 <code>scene</code>、<code>said</code>、<code>expect</code>、<code>exact</code>、<code>status</code>（<code>applied</code> 已改好 / <code>human</code> 已转人工处理等）、<code>retest</code> 复测结果、<code>reason</code> 说明；<code>failureCode</code>、<code>failureMessage</code> 失败时的错误码和原因</div></div></div>
<div class="data-row"><div class="data-key"><code>staff_revert</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>baseVersion</code> 回退前的版本、<code>targetVersion</code> 要回退到的版本、<code>targetNote</code>；成功后有 <code>version</code> 当前版本、<code>revertedTo</code>、<code>note</code>、<code>history[]</code> 版本记录；<code>failureCode</code>、<code>failureMessage</code> 失败时的错误码和原因</div></div></div>
<div class="data-row"><div class="data-key"><code>employee_status</code></div><div class="data-details"><div class="data-value"><code>agentRef</code>、<code>name</code>、<code>action</code> 变更动作、<code>actionLabel</code> 动作的中文名；<code>fromStatus</code> 变更前的状态；<code>workStatus</code>、<code>statusLabel</code> 核实到的当前状态及其中文名；<code>warning</code> 需要转告用户的提示</div></div></div>
<div class="data-row"><div class="data-key"><code>assistant_tool</code></div><div class="data-details"><div class="data-value"><code>state</code> 同外层；<code>result</code> 工具的执行结果；<code>followUp</code> 建议接着调用的工具；<code>code</code> 失败时的错误码</div></div></div>
<div class="data-row"><div class="data-key"><code>clue_package_control</code></div><div class="data-details"><div class="data-value"><code>packageRef</code> 线索包引用；<code>action</code> <code>pause</code> 或 <code>resume</code></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_trial</code></div><div class="data-details"><div class="data-value">与 提交电话试拨 响应的 <code>data</code> 相同</div></div></div>
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-value">与 提交网页通话 响应的 <code>data</code> 相同</div></div></div>
</div>

- **调优转人工**：调优已完成且 `result_projection.items[]` 里有 `status` 为 `human` 的条目时，响应会多出 `contactTitle`、`contactUrl`、`contactNote`，宿主据此向用户展示客服联系方式。
- **查询上传线索**：`operationRef` 以 `upl_` 开头时，响应的 `data` 不是上面的操作结构，而是与 上传线索 响应相同的上传结果（`operationRef`、`agentId`、`label`、`source`、`status`、`receipt`、`notice`、`errorCode`、`support`、`dedupDays`、`followUp`）。它没有 `state` 字段，调用方按 `status` 判断：`submitted` 已提交、等平台后台导入，`imported`、`partial`、`duplicate` 视为已完成，`failed`、`rejected` 视为失败，`unknown`、`incomplete` 视为结果不确定。`followUp` 的含义和用法见 上传线索 / 查询上传线索包状态。
- **录音方式**：录音方式（提交创建（录音））提交时使用的操作标识也可以在这里查询，第一次查询时服务端把它登记成一个 `staff_create` 操作，之后与其它操作一样。
- 响应带 `Cache-Control: no-store`，调用方不要缓存。

## 预览重试

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/retry-preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。只能重试同一个安装、同一个用户、同一个企业提交的操作。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览重试一个失败的创建数字员工操作，返回确认卡片和一次性的确认令牌。不会重新创建，也不扣费。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认操作是 <code>staff_create</code>、<code>state</code> 为 <code>failed</code>，且 <code>result_projection.nextAction</code> 为 <code>retry_create</code> 或 <code>retry_delivery</code></span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交创建</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">被重试的操作由提交创建产生</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">提交重试</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交重试</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要重试的操作引用，必须是创建数字员工（<code>staff_create</code>）的操作（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>needs_confirm</code>，表示等待用户确认。契约里的 <code>unknown</code> 实际不会返回：原操作结果不确定时，本接口返回 <code>ACTION_NOT_AVAILABLE</code> 错误</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">被重试的操作引用，同请求路径里的 <code>operationRef</code>。重试成功后仍是这个操作，不会产生新的操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成任务的引用，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>attempt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一次重试的标识，<code>rty_</code> 开头。同一个失败点上的多次预览得到同一个值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌。交给 提交重试 提交，只能用一次，10 分钟内有效</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recomputesGeneration</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试是否会重新生成内容。false 表示沿用已经生成的内容，只把失败的那一步补上</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，固定为“确认继续原来的创建”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，UTC，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，按顺序展示：恢复步骤；有重试费用时的“费用”；不重新生成时的“已生成内容”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称，如“恢复步骤”“费用”“已生成内容”</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容。“恢复步骤”的内容如“继续生成”“交付”“材料处理”；“已生成内容”的内容为“沿用，不重新生成”</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个操作不是创建数字员工的操作；或它当前不能重试（没有失败、失败后不可恢复、结果还不确定）。结果不确定时先用 查询操作详情 查询原操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_ERROR</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">502</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务没能完成这项操作，如需帮助请联系客服。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">向生成服务核实原操作状态时，得到了无法识别的状态</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0123456789abcdef/retry-preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "needs_confirm",
    "operationRef": "op_0123456789abcdef0123456789abcdef",
    "runRef": "run_0123456789abcdef",
    "attempt": "rty_3f9a1c7e5b2d4a6f8e0c",
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
    "recomputesGeneration": false,
    "confirm": {
      "title": "确认继续原来的创建",
      "expiresAt": "2026-12-06T10:10:00Z",
      "items": [
        {"label": "恢复步骤", "value": "交付"},
        {"label": "已生成内容", "value": "沿用，不重新生成"}
      ]
    }
  },
}
```

### 业务说明

- 请求体为空，服务端不读取它。
- 只有创建数字员工的操作支持重试。调优、版本回退、上岗状态变更失败后，回到各自的预览接口重新发起。
- 预览前服务端会先向生成服务核实原操作的最新状态，以它为准判断能不能重试。
- 确认令牌有效期内重复预览，返回同一个令牌和同一张卡片，不会签发新的。
- 卡片里有“费用”一项时，表示重试要另外收费，金额以卡片为准。

## 提交重试

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/operations/{operationRef}/retry</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>staff:create</code>。必须与预览重试时是同一个安装、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用户确认后，用确认令牌提交重试，让原来的创建从失败的那一步继续。不会产生新的操作，之后继续查询原来的操作引用。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">预览重试</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供 <code>confirmToken</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询操作详情</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提交后用同一个 <code>operationRef</code> 继续查询创建进展</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要重试的操作引用，必须与 预览重试 预览时用的是同一个（长度 8～128，格式 <code>^[A-Za-z0-9._~-]{8,128}$</code>）</span></div></div></div>
</div>

**Header**

<div class="data-empty">暂无内容</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">预览重试 返回的确认令牌（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</span></div></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="data-list">
<div class="data-row"><div class="data-key"><code>state</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试提交后原操作的状态。<code>in_progress</code> 已接着做，继续用 查询操作详情 查询 / <code>succeeded</code> 已完成 / <code>failed</code> 仍然失败 / <code>needs_input</code> 内容已生成，等用户雇佣 / <code>canceled</code> 已取消 / <code>unknown</code> 结果不确定，不要再次重试，稍后用 查询操作详情 查询原操作。<code>needs_confirm</code> 只在没有带确认令牌时出现，而本接口的 <code>confirmToken</code> 是必填的，正常调用不会遇到</span></div></div></div>
<div class="data-row"><div class="data-key"><code>operationRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">原操作的引用，同请求路径里的 <code>operationRef</code>。重试不会产生新的操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>runRef</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">生成任务的引用，排查问题时提供给客服或研发</span></div></div></div>
<div class="data-row"><div class="data-key"><code>attempt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">这一次重试的标识，同 预览重试 返回的 <code>attempt</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirmToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回；取确认令牌请用 预览重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>recomputesGeneration</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">bool</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">重试是否会重新生成内容。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认卡片。仅 <code>state</code> 为 <code>needs_confirm</code> 时返回，正常调用不返回，结构与 预览重试 的 <code>confirm</code> 相同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.title</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片标题，同 预览重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.expiresAt</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认令牌的过期时间，UTC，RFC 3339 格式</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">object[]</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">卡片上的项目，同 预览重试</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].label</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目名称</span></div></div></div>
<div class="data-row"><div class="data-key"><code>confirm.items[].value</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">项目内容</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>CONFIRMATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">确认已过期，需要重新确认。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不存在或已过期（签发后超过 10 分钟）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>CONFIRMATION_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这次确认与当前账号或操作不符，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">确认令牌不是这个操作的重试令牌，提交者与预览者不是同一个安装、用户、企业，或预览之后操作的状态已经变化。重新调 预览重试 预览</span></div></div></div>
<div class="data-row"><div class="data-key"><code>ACTION_NOT_AVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">这个操作不是创建数字员工的操作</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">操作引用不存在，或这个操作不是当前安装、用户、企业提交的</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/operations/op_0123456789abcdef0123456789abcdef/retry" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "state": "in_progress",
    "operationRef": "op_0123456789abcdef0123456789abcdef",
    "runRef": "run_0123456789abcdef",
    "attempt": "rty_3f9a1c7e5b2d4a6f8e0c"
  },
}
```

### 业务说明

- 重试是让原来的创建接着做，不是新建：操作引用不变，已经生成的内容是否沿用以 预览重试 卡片上的说明为准。
- 幂等：同一个 `confirmToken` 重复提交，不会再触发一次重试，而是返回第一次记录的结果。网络超时后可以用同一个令牌重发。
- `state` 为 `unknown` 时，重试请求可能已经生效。不要重新预览再提交，也不要回到 预览创建 / 提交创建 重新创建；过一会儿用 查询操作详情 查询原操作。
- 被上游明确拒绝时返回对应的错误码，原操作保持失败状态。要再试，回到 预览重试 重新预览。



