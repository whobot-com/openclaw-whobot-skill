---
layout: openapi
title: OpenAPI 概览
---

# WhoBot（呼波特）OpenAPI

把呼波特数字员工接入你的 CRM、业务后台和自动化流程。这个专区描述呼波特 HTTP API：登录、资源、请求、响应、权限和服务端确认协议。

## 服务地址

正式环境的 `$BASE` 是 `https://phonecall.whoagent.cn`。所有示例都以 `$BASE` 代表这个地址。

## 接入顺序

1. 按“手机号短信授权”完成手机号短信验证码登录。
2. 使用 `Authorization: Bearer <access_token>` 调用需要权限的 API。
3. 先读取资源和能力，再按接口返回的确认要求执行写操作。
4. 产生副作用的操作遵循预览、确认、幂等和结果未知恢复。

## API 资源

- [手机号短信授权](auth-phone/index.html)
- [会话与账户](session/index.html)
- [账户与能力](me/index.html)
- [数字员工查询](agents/index.html)
- [电话试拨](phone-trial/index.html)
- [网页通话](web-call/index.html)
- [创建数字员工：草稿材料](staff-create/index.html)
- [创建数字员工：提交雇佣](staff-submit/index.html)
- [创建数字员工：录音方式](staff-create-recording/index.html)
- [上岗状态与版本](employee/index.html)
- [数字员工配置](employee-config/index.html)
- [调优](tune/index.html)
- [线索与线索包](leads/index.html)
- [个人助理](assistant/index.html)
- [操作进度](operations/index.html)

## Agent 可读

- [Auth API JSON](generated/auth.openapi.json)
- [Auth API YAML](generated/auth.openapi.yaml)
- [Capability API JSON](generated/capability.openapi.json)
- [Capability API YAML](generated/capability.openapi.yaml)
- [llms.txt](llms.txt)
- [llms-full.txt](llms-full.txt)
