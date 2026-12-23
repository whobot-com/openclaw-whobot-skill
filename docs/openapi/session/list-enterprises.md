---
layout: openapi
title: 查询可切换的企业
api_method: GET
api_path: /api/v1/enterprises
api_summary: 查询可切换的企业
api_request: |
  curl "$BASE/api/v1/enterprises" \
    -H "Authorization: Bearer $ACCESS_TOKEN"
api_response: |
  {
    "ok": true,
    "data": {
      "items": [
        {
          "corpId": "2003",
          "name": "某某口腔",
          "current": true,
          "loginDefault": true
        },
        {
          "corpId": "2017",
          "name": "某某医疗器械",
          "current": false,
          "loginDefault": false
        }
      ],
      "notice": "切换企业后，这台电脑上的 whobot（包括同时在进行的其他任务）都会改用新企业，不只是当前这次对话；退出后重新登录会回到登录时的企业「某某口腔」。"
    }
  }
---


# 查询可切换的企业

### 基本信息

<div class="data-list">
<div class="data-row"><div class="data-key">方法</div><div class="data-details"><div class="data-value">GET</div></div></div>
<div class="data-row"><div class="data-key">路径</div><div class="data-details"><div class="data-value"><code>/api/v1/enterprises</code></div></div></div>
<div class="data-row"><div class="data-key">鉴权</div><div class="data-details"><div class="data-value">用户令牌：<code>Authorization: Bearer &lt;access_token&gt;</code>，需要授权范围 <code>owned:read</code>。</div></div></div>
<div class="data-row"><div class="data-key">Content-Type</div><div class="data-details"><div class="data-value">无</div></div></div>
<div class="data-row"><div class="data-key">说明</div><div class="data-details"><div class="data-value">列出当前账号可以切换到的企业，标出当前企业和登录时的企业，并给出切换影响范围的说明文字。</div></div></div>
</div>

### 关联接口

<div class="data-list">
<div class="data-row"><div class="data-key">前置</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="../me/get-current-account.html">查询当前账户</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">确认已登录；<code>account.corpId</code> 与本接口里 <code>current</code> 为 true 的那一项一致</span></div></div></div>
<div class="data-row"><div class="data-key">后续</div><div class="data-details"><div class="data-detail"><span class="data-label">接口</span><span class="data-value"><a href="switch-enterprise.html">切换当前企业</a></span></div><div class="data-detail"><span class="data-label">说明</span><span class="data-value">用户选定后，把那一项的 <code>corpId</code> 提交给切换接口</span></div></div></div>
</div>

### 请求示例

```bash
curl "$BASE/api/v1/enterprises" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

### 响应示例

```json
{
  "ok": true,
  "data": {
    "items": [
      {
        "corpId": "2003",
        "name": "某某口腔",
        "current": true,
        "loginDefault": true
      },
      {
        "corpId": "2017",
        "name": "某某医疗器械",
        "current": false,
        "loginDefault": false
      }
    ],
    "notice": "切换企业后，这台电脑上的 whobot（包括同时在进行的其他任务）都会改用新企业，不只是当前这次对话；退出后重新登录会回到登录时的企业「某某口腔」。"
  }
}
```

### 请求参数

无

### 响应参数

以下为 `data` 内的字段。

<div class="field-list">
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items</code></span><span class="field-type">object[]</span></div><div class="field-description">账号下的企业。只列企业，不列个人空间；顺序由上游给出</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].corpId</code></span><span class="field-type">string</span></div><div class="field-description">企业 ID，作为 切换当前企业 请求体里的 <code>corpId</code>（格式 <code>^[1-9][0-9]{0,18}$</code>）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].name</code></span><span class="field-type">string</span></div><div class="field-description">企业名称，上游给出的展示文本，原样展示（最长 256）</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].current</code></span><span class="field-type">bool</span></div><div class="field-description">是否是当前企业，即现在所有请求所在的企业。列表里至多一项为 true</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>items[].loginDefault</code></span><span class="field-type">bool</span></div><div class="field-description">是否是登录时的企业。退出后重新登录会回到这个企业。列表里至多一项为 true；登录时的企业已不在列表里时，全部为 false</div></div>
<div class="field-row"><div class="field-meta"><span class="field-name"><code>notice</code></span><span class="field-type">string</span></div><div class="field-description">切换会影响什么的说明文字，由服务端按接入方式生成。在用户选择之前原样展示（长度 1～512）</div></div>
</div>

### 错误码

无

### 业务说明

- `items` 只有一项时没有可切换的企业，直接告诉用户不用切换，不必再调 切换当前企业。
- 登录时的企业已不在账号的企业列表里时，`notice` 的后半句改为“退出后重新登录会进入账号的默认企业”。
- 列表每次实时向上游读取，不缓存。
