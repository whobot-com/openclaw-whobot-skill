---
layout: openapi
title: 预览线索包启停
api_method: POST
api_path: /api/v1/packages/{packageRef}/preview
api_summary: 预览线索包启停
api_request: |
  curl -X POST "$BASE/api/v1/packages/pkg_0123456789abcdef/preview" \
    -H "Authorization: Bearer $ACCESS_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"action": "pause"}'
api_response: |
  {
    "ok": true,
    "data": {
      "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
      "packageRef": "pkg_0123456789abcdef",
      "action": "pause",
      "quote": "按平台实际计费",
      "expiresAt": "2026-12-06T10:10:00Z",
      "confirm": {
        "title": "暂停线索包",
        "items": [
          {
            "label": "影响范围",
            "value": "只影响该包后续调度"
          },
          {
            "label": "正在进行的通话",
            "value": "不会挂断"
          },
          {
            "label": "其他范围",
            "value": "其他线索包和员工全局状态不变"
          }
        ]
      }
    }
  }
---


# 预览线索包启停

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">POST</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/packages/{packageRef}/preview</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:control</code>。必须与取得 <code>packageRef</code> 时是同一次登录授权、同一个用户、同一个企业。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">application/json</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">预览暂停或恢复一个线索包，返回给用户看的确认卡片和一次性的确认令牌。不改变线索包的状态。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="list-owned-packages.html">查询线索包列表</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">提供路径里的 <code>packageRef</code>，并从 <code>status</code> 判断该暂停还是恢复</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="confirm-owned-package.html">提交线索包启停</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户确认后，用本接口返回的 <code>confirmToken</code> 提交</span></div></div></div>
</div>

### 请求示例

```bash
curl -X POST "$BASE/api/v1/packages/pkg_0123456789abcdef/preview" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"action": "pause"}'
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "confirmToken": "cfm_3f9a1c7e5b2d4a6f8e0c1b3d5a7f9e2c1a2b",
    "packageRef": "pkg_0123456789abcdef",
    "action": "pause",
    "quote": "按平台实际计费",
    "expiresAt": "2026-12-06T10:10:00Z",
    "confirm": {
      "title": "暂停线索包",
      "items": [
        {
          "label": "影响范围",
          "value": "只影响该包后续调度"
        },
        {
          "label": "正在进行的通话",
          "value": "不会挂断"
        },
        {
          "label": "其他范围",
          "value": "其他线索包和员工全局状态不变"
        }
      ]
    }
  }
}
```

### 请求参数

**Path**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">线索包引用，即 查询线索包列表 响应里的 <code>items[].packageRef</code>（长度 6～2048，格式 <code>^pkg(?:1)?_[A-Za-z0-9_-]+$</code>）</div></div>
</div>

**Body**

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span><span class="field-required">必填</span></div><div class="field-description">要做的操作。<code>pause</code> 暂停，这个线索包不再参与后续调度 / <code>resume</code> 恢复，这个线索包重新参与调度</div></div>
</div>

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirmToken</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌。交给 提交线索包启停 提交，只能用一次，10 分钟内有效（长度 12～128，格式 <code>^cfm_[A-Za-z0-9_-]+$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>packageRef</code></span><span class="field-type">string</span></div><div class="field-description">请求里的线索包引用，原样返回</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>action</code></span><span class="field-type">string</span></div><div class="field-description">请求里的操作，原样返回。<code>pause</code> 暂停 / <code>resume</code> 恢复</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>quote</code></span><span class="field-type">string</span></div><div class="field-description">费用说明，固定为“按平台实际计费”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>expiresAt</code></span><span class="field-type">string</span></div><div class="field-description">确认令牌的过期时间，RFC 3339 格式</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm</code></span><span class="field-type">object</span></div><div class="field-description">确认卡片。宿主把它原样展示给用户，不要改写或省略其中的项目</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.title</code></span><span class="field-type">string</span></div><div class="field-description">卡片标题。“暂停线索包”或“恢复线索包”（最短 1）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items</code></span><span class="field-type">object[]</span></div><div class="field-description">卡片上的项目，按顺序展示。说明这次操作的影响范围和限制</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].label</code></span><span class="field-type">string</span></div><div class="field-description">项目名称，如“影响范围”</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>confirm.items[].value</code></span><span class="field-type">string</span></div><div class="field-description">项目内容，如“只影响该包后续调度”</div></div>
</div>

### 错误码

<div class="data-list">
<div class="data-row"><div class="data-key"><code>PACKAGE_ALREADY_COMPLETED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包已经完成，不能再启动拨打。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包已经是“已完成”，不能再暂停或恢复</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_CONTROL_UNSUPPORTED</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">409</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包当前的状态不支持这项操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">线索包当前的状态不在可以暂停或恢复的范围内（可以操作的状态是“进行中”“排队中”“已暂停”“已达标”）</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_NOT_FOUND</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">404</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">没有找到这个线索包，请重新选择。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value">在 <code>packageRef</code> 签发时的日期范围内已经找不到这个线索包</span></div></div></div>
<div class="data-row"><div class="data-key"><code>PACKAGE_REFERENCE_CONTEXT_MISMATCH</code></div><div class="data-details"><div class="data-detail"><span class="data-label">HTTP 状态</span><span class="data-value">403</span></div><div class="data-detail"><span class="data-label">错误信息</span><span class="data-value">这个线索包不属于当前账号，无权操作。</span></div><div class="data-detail"><span class="data-label">触发条件</span><span class="data-value"><code>packageRef</code> 不是当前这次登录授权、这个用户、这个企业下签发的。重新调 查询线索包列表 取新的引用</span></div></div></div>
</div>

### 业务说明

- 预览只检查线索包能不能操作，不检查操作与当前状态是否相符：对已经暂停的线索包预览 `pause` 也会通过。宿主应先看 查询线索包列表 / 查询线索包详情 的 `status` 再决定做哪种操作。
- 恢复时的确认卡片是：标题“恢复线索包”，项目为“影响范围：该包会重新参与调度并产生费用”“限制：受员工状态、拨打时段、余额和线路限制”。
- 暂停或恢复只作用于这一个线索包，不改变数字员工的上岗状态，也不影响其他线索包。数字员工整体的开工、休息见 预览上岗状态变更 / 提交上岗状态变更。
