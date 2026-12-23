---
layout: openapi
title: 创建数字员工：提交雇佣
---

# 创建数字员工：提交雇佣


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


## 接口列表

- [保存草稿内容](save-staff-draft.html)
- [预览创建](prepare-staff-creation.html)
- [提交创建](confirm-staff-creation.html)
- [找回创建进度](recover-staff-creation.html)
- [预览雇佣](preview-staff-hire.html)
- [提交雇佣](confirm-staff-hire.html)
