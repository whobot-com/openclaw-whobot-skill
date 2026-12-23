---
layout: openapi
title: 创建数字员工：草稿材料
---

# 创建数字员工：草稿材料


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


## 接口列表

- [查询创建能力](get-staff-capabilities.html)
- [检查标杆能否用于创建](check-staff-benchmark.html)
- [检查参考员工能否用于创建](check-staff-reference.html)
- [创建草稿](create-staff-workspace.html)
- [查询草稿列表](list-staff-workspaces.html)
- [查询当前草稿](get-current-staff-workspace.html)
- [查询草稿详情](get-staff-workspace.html)
- [登记材料](create-staff-material.html)
- [完成材料上传](complete-staff-material.html)
- [查询材料](get-staff-material.html)
- [重试材料处理](retry-staff-material.html)
