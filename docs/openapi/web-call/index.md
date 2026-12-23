---
layout: openapi
title: 网页通话
---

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


## 接口列表

- [预览网页通话](preview-web-call.html)
- [提交网页通话](create-web-call.html)
- [查询当前网页通话](get-web-call-current.html)
- [取消当前网页通话](delete-web-call-current.html)
- [查询指定网页通话](get-web-call.html)
