---
layout: openapi
title: 查询当前账户
api_method: GET
api_path: /api/v1/me
api_summary: 查询当前账户
api_request: |
  curl "$BASE/api/v1/me" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "account": {
        "state": "signed_in",
        "phoneMasked": "138****0000",
        "enterprise": {
          "id": "2003",
          "name": "某某企业"
        }
      },
      "capabilities": {
        "webCall": true,
        "phoneCall": true,
        "myAgents": true,
        "createAgent": true,
        "leads": true
      }
    },
    "meta": {
      "requestId": "req_0123456789abcdef0123456789abcdef",
      "apiVersion": "v1",
      "protocolVersion": 1
    }
  }
---


# 查询当前账户

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/me</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>。必须是有效的用户令牌。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">查询当前登录账户所在的企业和当前可用的 API 能力。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">换取与刷新令牌</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登录并换取用户访问令牌</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../session/get-account-balance.html">查询账户余额</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">查询当前企业账户余额</span></div></div></div>
<div class="data-row"><div class="data-key">相关</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../session/list-enterprises.html">查询可切换的企业</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">需要切换企业时先查询可切换的企业</span></div></div></div>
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
      "enterprise": {
        "id": "2003",
        "name": "某某企业"
      }
    },
    "capabilities": {
      "webCall": true,
      "phoneCall": true,
      "myAgents": true,
      "createAgent": true,
      "leads": true
    }
  },
  "meta": {
    "requestId": "req_0123456789abcdef0123456789abcdef",
    "apiVersion": "v1",
    "protocolVersion": 1
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account</code></span><span class="field-type">object</span></div><div class="field-description">当前登录账户</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account.state</code></span><span class="field-type">string</span></div><div class="field-description">固定为 <code>signed_in</code></div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account.phoneMasked</code></span><span class="field-type">string</span></div><div class="field-description">登录手机号的脱敏形式（最长 32）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account.enterprise</code></span><span class="field-type">object</span></div><div class="field-description">当前企业</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account.enterprise.id</code></span><span class="field-type">string</span></div><div class="field-description">当前企业 ID（格式 <code>^[1-9][0-9]{0,18}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>account.enterprise.name</code></span><span class="field-type">string</span></div><div class="field-description">当前企业名称（最长 256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities</code></span><span class="field-type">object</span></div><div class="field-description">当前账户可使用的 API 能力</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities.webCall</code></span><span class="field-type">bool</span></div><div class="field-description">是否可以使用网页通话</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities.phoneCall</code></span><span class="field-type">bool</span></div><div class="field-description">是否可以使用电话试拨</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities.myAgents</code></span><span class="field-type">bool</span></div><div class="field-description">是否可以查询自己名下的数字员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities.createAgent</code></span><span class="field-type">bool</span></div><div class="field-description">是否可以创建数字员工</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>capabilities.leads</code></span><span class="field-type">bool</span></div><div class="field-description">是否可以上传线索</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>AUTH_REQUIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">401</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">需要先登录呼波特账号。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户令牌缺失、过期或已撤销</span></div></div></div>
<div class="data-row"><div class="data-key"><code>TENANT_CONTEXT_CHANGED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">账号所在的企业发生了变化，需要重置本机身份后重新登录。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">用户身份或企业归属与授权记录不一致，需要重新登录</span></div></div></div>
</div>

### 业务说明

- 不带用户令牌不能查询账户；需要登录时走手机号短信授权流程。
- `capabilities` 是服务端实时计算结果，客户不要根据本地配置自行推断权限。
