---
layout: openapi
title: 上岗状态与版本
---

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


## 接口列表

- [查询上岗状态](get-employee-status.html)
- [预览上岗状态变更](preview-employee-status.html)
- [提交上岗状态变更](confirm-employee-status.html)
- [查询版本列表](get-staff-versions.html)
- [预览版本回退](preview-staff-revert.html)
- [提交版本回退](confirm-staff-revert.html)
