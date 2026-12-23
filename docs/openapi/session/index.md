---
layout: openapi
title: 会话与账户
---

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


## 接口列表

- [查询账户余额](get-account-balance.html)
- [查询客服联系方式](get-support-contact.html)
- [查询可切换的企业](list-enterprises.html)
- [切换当前企业](switch-enterprise.html)
