# 自有员工的音色、语速与业务属性

## 业务属性和企业事实不是一回事

- `businessInfo` 是创建员工时的企业事实：品牌、产品、行业、目标、卖点、必须说和不能承诺。
- 业务属性是每通电话可能变化的运行时变量：客户姓名、到期日期、金额等。
- 用户说“给员工增加客户姓名变量”或“改业务属性”时，不要把它写进 `businessInfo`，走业务属性入口。

## CLI

查看当前业务属性：

```text
whobot agents business-attributes <agent>
```

准备修改（每个属性一条，格式为 `field=中文名称[,默认值]`）：

```text
whobot agents business-attributes <agent> --attribute customer_name=客户姓名 --attribute due_date=到期日期,2026-12-31
```

这是预览，不代表已经保存。把返回的确认内容给用户看，用户明确同意后原样执行 `next.command`，不要自己拼确认令牌。保存结果如果返回 `syncState=unknown`，只能说本地业务属性已保存、平台同步结果未确认，不能说平台一定已经生效。

## 音色和语速

查看当前配置和可用音色：

```text
whobot agents voices <agent>
```

试听，不修改员工：

```text
whobot agents voices <agent> --sample --voice <voice> --speed <speed>
```

修改音色或语速时先预览：

```text
whobot agents voices <agent> --voice <voice> --speed <speed>
```

把返回的确认内容展示给用户，用户明确同意后原样执行 `next.command`。试听不是修改，不需要修改确认；修改结果为 `unknown` 时说明结果未确定，查询原操作，不重复提交。

不要向用户展示或让模型填写平台内部的 TTS 配置（例如 `speaker`、`length_scale` 或完整 `ttsConfig`），只使用接口返回的音色引用和语速档位。

## 资格和状态

只使用系统返回的自有员工引用，不编造员工编号。只有服务端返回允许操作时才继续；已上岗员工不能从 CLI 或 MCP 绕过状态限制修改，按返回原因说明用户需要先下岗培训或到管理平台处理。

## 意向判定调优

意向判定调优不单独建命令。用户明确提出“客户明明有意向却判错”“调整意向等级”等要求时，按 [adjust-agent](adjust-agent.md) 走通用员工调优；把场景、当前判定和期望结果整理进调优反馈，必要时附录音或通话资料，等待调优确认卡。不要从线索导出结果自动提交调优。
