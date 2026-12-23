---
layout: openapi
title: 线索与线索包
---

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
- `packageRef` 绑定签发时的登录授权和查询日期范围，有效期 7 天。重新登录或引用过期后旧的 `packageRef` 不能再用，重新调 查询线索包列表 取新的。


## 接口列表

- [下载线索模板](get-agent-lead-template.html)
- [上传线索](submit-agent-lead-upload.html)
- [查询线索包列表](list-owned-packages.html)
- [查询线索包详情](get-owned-package.html)
- [导出线索包拨打结果](export-owned-package.html)
- [预览线索包启停](preview-owned-package.html)
- [提交线索包启停](confirm-owned-package.html)
- [查询上传线索包状态](get-upload-package-status.html)
- [登记线索包完成通知](watch-upload-package.html)
- [查询线索包完成通知](list-package-notices.html)
- [确认线索包完成通知](ack-package-notice.html)
