---
layout: openapi
title: 上传线索
api_method: POST
api_path: /api/v1/agents/{agent}/lead-uploads
api_summary: 上传线索
api_request: |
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
api_response: |
  {
    "ok": true,
    "data": {
      "operationRef": "upl_n4bQgYhMfWWaL-qg",
      "agentId": "3001",
      "label": "2026-12-06 10:00:00-线索",
      "source": "manual",
      "status": "partial",
      "receipt": {
        "success": 1,
        "duplicate": 0,
        "failed": 1,
        "failures": [
          {
            "phone": "13900000000",
            "message": "线索号码格式错误"
          }
        ]
      },
      "notice": "上传回执不代表包已进入调度或真实电话已拨出。",
      "support": {
        "agentId": "3001",
        "operationRef": "upl_n4bQgYhMfWWaL-qg"
      },
      "dedupDays": 30,
      "followUp": {
        "until": "2026-12-13T10:00:00+08:00"
      }
    }
  }
---


# 上传线索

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
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-agent-lead-template.html">下载线索模板</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">取这个数字员工的 Excel 模板，了解它要求的列</span></div></div></div>
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">查询数字员工详情（兼容接口）</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用 JSON 方式提交时，从数字员工详情的 <code>trialAttributes</code> 了解它的业务属性，<code>clues</code> 里的键用其中的 <code>name</code></span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../operations/get-operation.html">查询操作详情</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value"><code>status</code> 为 <code>unknown</code> 时，用返回的 <code>operationRef</code> 查询这次上传的结果</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-owned-packages.html">查询线索包列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">导入成功后，按上传日期查到对应的线索包</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="get-upload-package-status.html">查询上传线索包状态</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>followUp</code> 时，用 <code>operationRef</code> 查询线索包是否处理完成</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../employee/get-employee-status.html">查询上岗状态</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">返回 <code>AGENT_NOT_ON_DUTY</code> 时，先查看并变更数字员工的上岗状态</span></div></div></div>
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
    "operationRef": "upl_n4bQgYhMfWWaL-qg",
    "agentId": "3001",
    "label": "2026-12-06 10:00:00-线索",
    "source": "manual",
    "status": "partial",
    "receipt": {
      "success": 1,
      "duplicate": 0,
      "failed": 1,
      "failures": [
        {
          "phone": "13900000000",
          "message": "线索号码格式错误"
        }
      ]
    },
    "notice": "上传回执不代表包已进入调度或真实电话已拨出。",
    "support": {
      "agentId": "3001",
      "operationRef": "upl_n4bQgYhMfWWaL-qg"
    },
    "dedupDays": 30,
    "followUp": {
      "until": "2026-12-13T10:00:00+08:00"
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agent</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">数字员工引用，来自 查询数字员工列表（兼容接口） / 查询数字员工详情（兼容接口） 的 <code>agent</code> 字段（<code>agt_</code> 开头）。也接受交付平台的数字员工 ID（纯数字）（长度 1～256）</div></div>
</div>

**Header**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>Idempotency-Key</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">幂等键，每次用户确认上传时生成一个新的随机值。只能用大小写字母、数字、下划线和短横线。同一个键加同样的内容重复提交，原样返回第一次的结果，不会重复导入（长度 16～128，格式 <code>^[A-Za-z0-9._~-]{16,128}$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>label</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">上传标签，格式固定为北京时间的 <code>YYYY-MM-DD HH:mm:ss-线索</code>，如 <code>2026-12-06 10:00:00-线索</code>，由调用方按当前时间生成。交付平台用它给这批线索命名（格式 <code>^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}-线索$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>clues</code></span><span class="field-type">map[string]string[]</span><span class="field-required">可选</span></div><div class="field-description">线索列表（JSON 方式）。每项是一条线索，键值都是字符串：<code>phone</code> 是电话号码，必填；其余键是该数字员工业务属性的字段名（查询数字员工详情（兼容接口） 响应里 <code>trialAttributes[].name</code> 的值，不是模板表头上的展示名）。与 <code>excelUrl</code>、multipart 文件三者必须且只能提供一种</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>excelUrl</code></span><span class="field-type">string</span><span class="field-required">可选</span></div><div class="field-description">Excel 文件的下载地址，原样转交给交付平台去读取。与 <code>clues</code>、multipart 文件三者必须且只能提供一种</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>dedupDays</code></span><span class="field-type">int</span><span class="field-required">可选</span></div><div class="field-description">按电话号码去重的天数。0 表示不去重；1 到 365 表示最近这么多天内上传过的号码跳过不导入。不传时按 30 天（取值 0～365）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runStrategy</code></span><span class="field-type">object[]</span><span class="field-required">可选</span></div><div class="field-description">拨打时段列表，北京时间。不传表示不限制时段。可以给多段</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runStrategy[].weekdays</code></span><span class="field-type">int[]</span><span class="field-required">必填</span></div><div class="field-description">这一段适用的星期，0 表示周日，1 到 6 表示周一到周六，不能重复</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runStrategy[].beginTime</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">2[0-3]):[0-5][0-9]$<code>）</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>runStrategy[].endTime</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">2[0-3]):[0-5][0-9]$<code>）</code></div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>operationRef</code></span><span class="field-type">string</span></div><div class="field-description">这次上传的操作引用，<code>upl_</code> 开头，固定 20 位。可以交给 查询操作详情 查询这次上传的结果</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>agentId</code></span><span class="field-type">string</span></div><div class="field-description">数字员工在交付平台的 ID</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>label</code></span><span class="field-type">string</span></div><div class="field-description">请求里的上传标签，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>source</code></span><span class="field-type">string</span></div><div class="field-description">提交方式。<code>manual</code> 用 <code>clues</code> 逐条提交 / <code>excel</code> 用 Excel 文件或 <code>excelUrl</code> 提交</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>status</code></span><span class="field-type">string</span></div><div class="field-description">导入结果。<code>imported</code> 已导入，没有失败的 / <code>partial</code> 部分导入，部分失败 / <code>failed</code> 全部失败 / <code>duplicate</code> 全部是重复号码，没有新导入 / <code>submitted</code> 已提交，平台正在后台导入（Excel 或超过 1 万条），条数稍后到线索包里看 / <code>rejected</code> 交付平台明确拒绝了这次导入，原因见 <code>errorCode</code> / <code>incomplete</code> 交付平台回执里的条数缺失或对不上，无法确认结果 / <code>unknown</code> 请求已发出但没有拿到明确答复，线索可能已导入</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt</code></span><span class="field-type">object</span></div><div class="field-description">导入回执，各项条数由交付平台给出。<code>rejected</code>、<code>unknown</code> 时为空对象</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.success</code></span><span class="field-type">int</span></div><div class="field-description">成功导入的条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.duplicate</code></span><span class="field-type">int</span></div><div class="field-description">因号码重复而跳过的条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.failed</code></span><span class="field-type">int</span></div><div class="field-description">导入失败的条数</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.failures</code></span><span class="field-type">object[]</span></div><div class="field-description">失败明细</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.failures[].phone</code></span><span class="field-type">string</span></div><div class="field-description">失败的电话号码</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>receipt.failures[].message</code></span><span class="field-type">string</span></div><div class="field-description">失败原因，中文说明，如“线索号码格式错误”“线索号码在黑名单内”。交付平台未公开的内部原因统一显示为“平台返回导入失败；详细内部原因未公开”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">给用户看的提示，说明这个结果意味着什么，如“上传回执不代表包已进入调度或真实电话已拨出。”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>errorCode</code></span><span class="field-type">string</span></div><div class="field-description">交付平台拒绝导入时对应的错误码，仅 <code>status</code> 为 <code>rejected</code> 时返回，如 <code>INVALID_ARGUMENT</code>、<code>PERMISSION_DENIED</code>、<code>RATE_LIMITED</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>support</code></span><span class="field-type">map[string]string</span></div><div class="field-description">排查用的标识，包含 <code>agentId</code> 和 <code>operationRef</code>，排查问题时提供给客服或研发</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>dedupDays</code></span><span class="field-type">int</span></div><div class="field-description">这次上传实际使用的去重天数，0 表示没有去重（取值 0～365）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>followUp</code></span><span class="field-type">object</span></div><div class="field-description">能跟进这个线索包时返回，用来建定时查询任务；没有可跟进的包（强制标签的上传、全部重复、没有导入成功）或已过 7 天时不返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>followUp.until</code></span><span class="field-type">string</span></div><div class="field-description">跟进截止时间，RFC 3339 格式，北京时间，为上传时间加 7 天。到时间后查 查询上传线索包状态 返回 <code>expired</code>，宿主应停止查询</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>INVALID_ARGUMENT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">提供的信息有误，请检查并修改。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索内容校验不通过，如标签不是合法时间、线索里缺电话号码、必填的业务属性为空、拨打时段写错。这类失败是旧格式的错误响应，<code>error.field</code> 指出有问题的字段，见业务说明</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_ON_DUTY</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个数字员工还在培训中，需要先到呼波特管理平台让它正式上岗，才能拨打线索；企业还没认证的，要先上传营业执照完成企业认证。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">数字员工还在培训中、没有上岗。上岗前导入的线索不会被拨打，所以直接拒绝</span></div></div></div>
<div class="data-row"><div class="data-key"><code>IDEMPOTENCY_CONFLICT</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">同一个请求的内容发生了变化，已停止处理，请重新发起。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">同一个幂等键第二次提交时内容与第一次不同</span></div></div></div>
<div class="data-row"><div class="data-key"><code>AGENT_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个数字员工，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>agent</code> 对应的数字员工不存在</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PERMISSION_DENIED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">当前账号没有权限进行这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">该数字员工不在当前账号名下</span></div></div></div>
</div>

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
