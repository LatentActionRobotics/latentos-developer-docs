---
sidebar_label: 速度控制权（Authority）
---

# 速度控制权 API

:::info[SDK 版本适用说明]

本页接口和类型按 SDK 1.2.1 展示。SDK 1.2.2 已移除 `AcquireControl`、`ReleaseControl`、`ControlAuthorityOptions` 和租约机制，查询结果不再包含 `lease_remaining_ms`。SDK 1.2.3 进一步移除 `QueryControlAuthority`、`ControlAuthorityClient`、相关结果与枚举类型以及 `<latentos/sdk/motion/control_authority.h>`。新版发送速度请使用 `MotionClient::SendVelocity` 或统一 `Client::SendVelocity`，详见[版本差异与使用流程](../../examples/control-authority.md)。

:::

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `motion` |
| 客户端头文件 | `<latentos/sdk/motion/control_authority.h>` |
| 客户端命名空间 | `latentos::sdk::motion` |
| 类 | `latentos::sdk::motion::ControlAuthorityClient` |
| 数据类型命名空间 | `latentos::sdk::motion` |
| CMake package | `latentos_sdk_motion` |
| 链接 target | `latentos::sdk_motion` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ControlAuthorityClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `QueryControlAuthority(int timeout_ms = 1000)` | `ControlAuthorityResult` | 查询速度控制来源与租约 |
| `AcquireControl(ControlAuthorityOptions options = {})` | `ControlAuthorityResult` | 申请速度控制权，SDK 自动续租 |
| `ReleaseControl(ControlAuthorityOptions options = {})` | `ControlAuthorityResult` | 释放当前客户端持有的速度控制权 |
| `SendVelocity(double x, double y, double yaw)` | `void` | 发送一帧速度；x/y 为 m/s，yaw 为 rad/s，须先取得控制权并持续发送 |

### 辅助函数

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ToString(ControlSource source)` | `const char *` | 将枚举转换为显示字符串 |

## 结构体

### ControlAuthorityOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `timeout_ms` | `int` | 等待回复超时，默认 1000 ms |
| `lease_ms` | `int` | 申请租期，默认 1800 ms，范围 600–10000 ms |
| `request_id` | `std::string` | 相同客户端使用相同参数及非空 ID 重试，返回原操作结果 |

### ControlAuthorityResult

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `error` | `ControlAuthorityError` | 查询或调用错误；None 表示无错误 |
| `service_result` | `int` | 机端服务返回的结果码 |
| `request_id` | `std::string` | 请求标识 |
| `message` | `std::string` | 可读状态或错误说明 |
| `state` | `std::optional<ControlAuthorityState>` | 可选控制权状态；失败时可能为空，不能据此判断无人控制 |

### ControlAuthorityState

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `source` | `ControlSource` | 当前速度控制来源 |
| `session_id` | `std::string` | SDK 控制者的唯一 ID，非 SDK 来源为空 |
| `owner_name` | `std::string` | 控制者显示名称，不能代替 session_id |
| `is_self` | `bool` | 控制权是否属于当前查询客户端 |
| `command_active` | `bool` | 是否存在未超时速度消息，不代表实际运动 |
| `lease_remaining_ms` | `int` | 控制权剩余租期，ms |
| `reason` | `std::string` | 原因或说明 |

## 枚举

### ControlSource

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `None` | `0` | 无控制来源 |
| `Sbus` | `1` | SBUS 遥控输入 |
| `F710` | `2` | F710 遥控输入 |
| `Mavlink` | `3` | MAVLink 输入 |
| `Sdk` | `4` | SDK 速度输入 |

### ControlAuthorityError

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `None` | `0` | 无错误 |
| `Timeout` | `1` | 请求超时 |
| `Transport` | `2` | 传输失败 |
| `Protocol` | `3` | 协议或消息解析错误 |
| `Rejected` | `4` | 请求被拒绝 |

### ControlAuthorityResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `InvalidRequest` | `1` | 请求无效 |
| `Busy` | `2` | 资源忙或控制权已被占用 |
| `Conflict` | `3` | 请求冲突 |
| `NotOwner` | `4` | 请求方不是当前控制者 |
| `SourceUnavailable` | `5` | 控制来源不可用 |
| `Expired` | `6` | 控制租约已过期 |

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 结果判断 | 使用 `if (result)`，要求无错误且 state 有值；查询失败不能解释为无人控制 |
| 速度前提 | 先关闭 SBUS 和 F710 输入，再申请控制权；无有效本地租约发速度抛 std::logic_error |
| 租约 | 默认 1800 ms，可设 600–10000 ms，SDK 自动续租；停止发速度不会自动释放租约 |
| 交接 | 只能释放自己的租约；需要立即交接时显式调用 ReleaseControl |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/control-authority.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
