---
layout: openapi
title: 数字员工查询
---

# 数字员工查询


## 使用场景与调用顺序

数字员工有两类：平台公开的**标杆**数字员工，和企业**自己名下**的数字员工。两类使用各自的列表和详情接口查询、同一种引用（`agent`）表示。电话试拨、网页通话、创建、调优、上岗、上传线索等几乎所有业务，都要先从这里拿到 `agent` 引用，并根据返回的 `actions` 判断这个数字员工现在能做什么。

**适用场景**

- 用户还没登录，想先看看有哪些标杆数字员工可以体验（标杆的列表和详情不需要登录）。
- 用户用自己的话描述需求（卖什么、打给谁、要达成什么），宿主据此找出合适的标杆。
- 用户要对自己名下的某个数字员工做事（试拨、调优、上传线索等），先列出名下的数字员工让用户选。
- 发起试拨或网页通话之前，查详情拿到该数字员工要求的业务属性 `trialAttributes`。

**调用顺序**

<div class="data-list">
<div class="data-row"><div class="data-key">1</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询标杆员工列表 / 查询自有员工列表 查询数字员工列表</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">查询标杆员工列表 查标杆，查询自有员工列表 查自己名下的。标杆可带 <code>need</code> 按用户原话排序</span></div></div></div>
<div class="data-row"><div class="data-key">2</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">宿主</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">把候选展示给用户，由用户选定一个；按 <code>need</code> 排序的结果只是候选，哪个合适由宿主结合用户需求判断</span></div></div></div>
<div class="data-row"><div class="data-key">3</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询标杆员工详情 / 查询自有员工详情 查询数字员工详情</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">用选定项的 <code>agent</code> 取详情：<code>actions</code>、<code>trialAttributes</code>、示例录音等</span></div></div></div>
<div class="data-row"><div class="data-key">4</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">后续业务接口</span></div><div class="data-detail"><span class="data-label">做什么</span><span class="data-value">按 <code>actions</code> 里有的动作，把 <code>agent</code> 原样传给对应接口（见下表）</span></div></div></div>
</div>

**`actions` 与后续接口**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>web_call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以网页通话</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">标杆、自己名下</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">预览网页通话</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_call</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以让它给手机号打电话</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">外呼类标杆、自己名下</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">预览电话试拨</span></div></div></div>
<div class="data-row"><div class="data-key"><code>phone_inbound</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">呼入类标杆，用户自己拨打 <code>experiencePhone</code> 体验，没有对应接口</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">呼入类标杆</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">无</span></div></div></div>
<div class="data-row"><div class="data-key"><code>create_from_benchmark</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以照着它创建自己的数字员工</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">标杆</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">检查标杆能否用于创建</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tune</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以调优</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">自己名下、培训中</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">预览调优</span></div></div></div>
<div class="data-row"><div class="data-key"><code>versions</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以查看版本</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">自己名下、培训中</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">查询版本列表</span></div></div></div>
<div class="data-row"><div class="data-key"><code>revert</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以回退版本</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">自己名下、培训中</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">预览版本回退</span></div></div></div>
<div class="data-row"><div class="data-key"><code>leads</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以上传线索</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">自己名下、已上岗的外呼类</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">下载线索模板 / 上传线索</span></div></div></div>
<div class="data-row"><div class="data-key"><code>packages</code></div><div class="data-details"><div class="data-detail"><span class="data-label">含义</span><span class="data-value">可以查看和启停线索包</span></div><div class="data-detail"><span class="data-label">出现在</span><span class="data-value">自己名下、已上岗的外呼类</span></div><div class="data-detail"><span class="data-label">后续接口</span><span class="data-value">查询线索包列表</span></div></div></div>
</div>

**调用方要守住的几条**

- `agent` 引用是不透明的：`agt_` 开头，原样保存、原样传回，不要解析、拼接或自己构造。标杆和自己名下的引用格式相同，用 `kind` 区分。
- 能做什么以 `actions` 为准，不要根据名称、行业、状态文字自行推断。`actions` 里没有的动作，调对应接口会被拒绝。
- `actions[].cost` 为 `paid` 的动作会产生费用，发起前要让用户知情；实际费用以各业务接口的确认卡片为准。
- `trialAttributes` 只在详情（查询数字员工详情（兼容接口））里返回，列表里没有。发起试拨或网页通话前必须先查详情。
- 自己名下的数字员工属于当前企业。切换企业（切换当前企业）后要重新查列表，原企业的 `agent` 引用在新企业里不能用。
- 被个人助理选用的标杆不出现在标杆列表里。个人助理有自己的流程，从 查询个人助理列表 / 查询个人助理详情 进入，不要把它当普通标杆试拨。


## 接口列表

- [查询标杆员工列表](list-benchmark-agents.html)
- [查询标杆员工详情](get-benchmark-agent.html)
- [查询自有员工列表](list-owned-agents.html)
- [查询自有员工详情](get-owned-agent.html)
