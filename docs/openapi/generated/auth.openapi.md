# WhoBot（呼波特）OpenAPI 参考

> 本页面面向企业开发者，接口说明、权限、参数、响应和业务注意事项以中文展示。机器调用请下载同目录的 OpenAPI JSON/YAML。

## 公开接口目录

# 手机号短信授权

## 使用场景与调用顺序

企业 HTTP 客户端通过手机号和短信验证码完成授权。服务端保留设备、客户端和 OAuth 细节，客户只需保存返回的授权会话和令牌。

**首次授权顺序**

1. 发起手机号授权，得到授权会话。
2. 给手机号发送验证码。
3. 提交用户收到的验证码。
4. 用授权会话换取访问令牌和刷新令牌。
5. 携带访问令牌调用企业 API。

## 发起手机号授权

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">发起一次手机号短信授权，返回不透明的授权会话引用。</div></div></div>
</div>

### 关联接口

无

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>space</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选目标空间：<code>enterprise</code> 企业空间（默认，不传即可）；<code>personal</code> 个人空间（只使用个人助理时传）</span></div></div></div>
</div>

### 响应参数

<div class="data-list">
<div class="data-row"><div class="data-key"><code>sessionId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">授权会话引用，只能原样传给本模块后续接口（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">授权会话有效秒数（最小 1）</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### 响应示例

```json
{"sessionId":"pas_0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef","expiresIn":600}
```

### 业务说明

- `sessionId` 是不透明引用，不要解析、拼接或当作访问令牌使用。
- 每次调用都会创建新的授权会话。

## 发送登录验证码

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions/{sessionId}/sms</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">给用户手机号发送登录验证码。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">发起手机号授权</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供授权会话引用</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">校验登录验证码</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户收到短信后提交验证码</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>sessionId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>phone</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">登录手机号，可带国家区号，不要包含空格或短横线（长度 8～20，格式 <code>^[0-9+][0-9]{7,19}$</code>）</span></div></div></div>
</div>

### 响应参数

<div class="data-list">
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>sent</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expiresIn</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">验证码有效秒数（最小 1）</span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>RATE_LIMITED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">429</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">请求太频繁了，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">短信发送过于频繁</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">账号平台拒绝发送验证码</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_UNAVAILABLE</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">503</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">服务暂时不可用，请稍后再试。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">短信通道暂时不可用</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/sms" \
  -H "Content-Type: application/json" \
  -d '{"phone":"13800000000"}'
```

### 响应示例

```json
{"status":"sent","expiresIn":300}
```

### 业务说明

- 用户没有收到短信时，可以在限流允许的情况下用同一个授权会话再次发送。

## 校验登录验证码

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/sessions/{sessionId}/verify</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">校验用户收到的登录验证码。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">发送登录验证码</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">先发送登录验证码</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">换取访问令牌</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">校验成功后换取访问令牌</span></div></div></div>
</div>

### 请求参数

**Path**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>sessionId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</span></div></div></div>
</div>

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>code</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户收到的 4～8 位数字验证码（长度 4～8，格式 <code>^[0-9]{4,8}$</code>）</span></div></div></div>
</div>

### 响应参数

<div class="data-list">
<div class="data-row"><div class="data-key"><code>status</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>accepted</code></span></div></div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>VERIFICATION_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码不正确，请核对后重新输入。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">验证码不正确</span></div></div></div>
<div class="data-row"><div class="data-key"><code>VERIFICATION_EXPIRED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">400</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">验证码已过期，请重新获取。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">授权会话或验证码已过期</span></div></div></div>
<div class="data-row"><div class="data-key"><code>UPSTREAM_REJECTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">422</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">平台没有接受这次操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">账号平台拒绝登录</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/sessions/$AUTH_SESSION/verify" \
  -H "Content-Type: application/json" \
  -d '{"code":"123456"}'
```

### 响应示例

```json
{"status":"accepted"}
```

### 业务说明

- 本接口只确认验证码，不返回访问令牌。请继续调用 换取访问令牌。

## 换取访问令牌

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用已通过短信校验的授权会话换取访问令牌和刷新令牌。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">校验登录验证码</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">短信校验必须已经通过</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">刷新访问令牌</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">访问令牌到期前用刷新令牌换新令牌</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>sessionId</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">发起手机号授权 返回的授权会话引用（格式 <code>^pas_[0-9A-Fa-f]{64}$</code>）</span></div></div></div>
</div>

### 响应参数

<div class="data-list">
<div class="data-row"><div class="data-key"><code>access_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">企业 API 访问令牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>refresh_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用于刷新访问令牌的刷新令牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>token_type</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>bearer</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expires_in</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">访问令牌有效秒数（最小 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>id_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">OpenID 身份令牌，客户业务调用不使用</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens" \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"'$AUTH_SESSION'"}'
```

### 响应示例

```json
{"access_token":"$ACCESS_TOKEN","refresh_token":"$REFRESH_TOKEN","token_type":"bearer","expires_in":28800,"scope":"openid offline_access"}
```

### 业务说明

- 访问令牌只在 `Authorization: Bearer` 请求头中使用，不要放进 URL。
- 换取失败时不要自动重新发送短信；先根据错误决定是否回到 发起手机号授权。

## 刷新访问令牌

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens/refresh</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。刷新令牌本身就是本次请求的凭证。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">用刷新令牌换取一对新的访问令牌和刷新令牌。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value">换取访问令牌</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供上一次换取的刷新令牌</span></div></div></div>
</div>

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>refreshToken</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">当前持有的刷新令牌</span></div></div></div>
</div>

### 响应参数

<div class="data-list">
<div class="data-row"><div class="data-key"><code>access_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">新的企业 API 访问令牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>refresh_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">新的刷新令牌，必须覆盖保存旧值</span></div></div></div>
<div class="data-row"><div class="data-key"><code>token_type</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">固定为 <code>bearer</code></span></div></div></div>
<div class="data-row"><div class="data-key"><code>expires_in</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">int</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">访问令牌有效秒数（最小 1）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>id_token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">OpenID 身份令牌，客户业务调用不使用</span></div></div></div>
</div>

### 错误码

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens/refresh" \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"'$REFRESH_TOKEN'"}'
```

### 响应示例

```json
{"access_token":"$ACCESS_TOKEN","refresh_token":"$REFRESH_TOKEN_2","token_type":"bearer","expires_in":28800,"scope":"openid offline_access"}
```

### 业务说明

- 每次刷新返回新的刷新令牌。成功后立即覆盖保存，避免继续使用旧令牌。

## 退出授权

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/auth/phone/tokens/revoke</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">无需鉴权。令牌本身就是本次请求的凭证。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">吊销访问令牌或刷新令牌，结束授权。</div></div></div>
</div>

### 关联接口

无

### 请求参数

**Body**

<div class="data-list">
<div class="data-row"><div class="data-key"><code>token</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">是</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">要吊销的访问令牌或刷新令牌</span></div></div></div>
<div class="data-row"><div class="data-key"><code>tokenTypeHint</code></div><div class="data-details"><div class="data-detail"><span class="data-label">类型</span><span class="data-value">string</span></div><div class="data-detail"><span class="data-label">必填</span><span class="data-value">否</span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">可选令牌类型提示，<code>access_token</code> 或 <code>refresh_token</code></span></div></div></div>
</div>

### 响应参数

无

### 错误码

无

### 请求示例

```bash
curl -X POST "$BASE/api/v1/auth/phone/tokens/revoke" \
  -H "Content-Type: application/json" \
  -d '{"token":"'$REFRESH_TOKEN'","tokenTypeHint":"refresh_token"}'
```

### 响应示例

```json
HTTP 204，无响应体。
```

### 业务说明

- 吊销刷新令牌可以让这次授权彻底失效。



