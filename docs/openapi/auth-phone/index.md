---
layout: openapi
title: 手机号短信授权
---

# 手机号短信授权


## 使用场景与调用顺序

HTTP 客户端通过手机号和短信验证码完成授权。服务端保留设备、客户端和 OAuth 细节，客户只需保存返回的授权会话和令牌。

**首次授权顺序**

1. 发起手机号授权，得到授权会话。
2. 给手机号发送验证码。
3. 提交用户收到的验证码。
4. 用授权会话换取访问令牌和刷新令牌。
5. 携带访问令牌调用 API。


## 接口列表

- [发起手机号授权](start-phone-authorization.html)
- [发送登录验证码](send-phone-authorization-sms.html)
- [校验登录验证码](verify-phone-authorization-sms.html)
- [换取访问令牌](exchange-phone-authorization-token.html)
- [刷新访问令牌](refresh-phone-authorization-token.html)
- [退出授权](revoke-phone-authorization-token.html)
