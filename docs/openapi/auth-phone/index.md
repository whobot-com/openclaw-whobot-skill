---
layout: openapi
title: 手机号短信授权
---

# 手机号短信授权


## 使用场景与调用顺序

企业 HTTP 客户端通过手机号和短信验证码完成授权。服务端保留设备、客户端和 OAuth 细节，客户只需保存返回的授权会话和令牌。

**首次授权顺序**

1. 发起手机号授权，得到授权会话。
2. 给手机号发送验证码。
3. 提交用户收到的验证码。
4. 用授权会话换取访问令牌和刷新令牌。
5. 携带访问令牌调用企业 API。


## 接口列表

- [发起手机号授权](startphoneauthorization.html)
- [发送登录验证码](sendphoneauthorizationsms.html)
- [校验登录验证码](verifyphoneauthorizationsms.html)
- [换取访问令牌](exchangephoneauthorizationtoken.html)
- [刷新访问令牌](refreshphoneauthorizationtoken.html)
- [退出授权](revokephoneauthorizationtoken.html)
