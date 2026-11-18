---
sidebar_label: 整机状态（Status）
---

# 整机状态 API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `core` |
| 客户端头文件 | `<latentos/sdk/core/status/status_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/core/status/types.h>`<br />`<latentos/sdk/core/status/codes.h>` |
| 客户端命名空间 | `latentos::sdk::status` |
| 类 | `latentos::sdk::status::StatusClient` |
| 数据类型命名空间 | `latentos::sdk::status` |
| CMake package | `latentos_sdk_core` |
| 链接 target | `latentos::sdk_core` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `StatusClient(core::Session &session, Options options = {})` | — | 使用共享 Session 构造客户端 |
| `QueryStatus(int timeout_ms = 1000)` | `QueryResult` | 主动查询完整健康状态与故障列表，不更新订阅缓存 |
| `SubscribeStatus()` | `void` | 开始状态订阅 |
| `UnsubscribeStatus()` | `void` | 停止状态订阅，保留最后缓存 |
| `GetLatestStatus() const` | `std::optional<CachedStatus>` | 读取本地状态缓存，不发网络请求 |
| `SubscribeEvents()` | `void` | 开始故障提示事件订阅，不回放已有活动故障 |
| `UnsubscribeEvents()` | `void` | 停止事件订阅，保留未读取队列 |
| `DrainEvents()` | `EventBatch` | 取走当前提示事件队列 |

### 辅助函数

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ToString(HealthState state)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(FaultLevel level)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(EventState state)` | `const char *` | 将枚举转换为显示字符串 |

## 结构体

### Options

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `status_topic` | `std::string` | 整机状态 Topic，默认 latentos/safety/status |
| `query_service` | `std::string` | 整机状态查询服务，默认 latentos/safety/query_status |
| `event_topic` | `std::string` | 整机事件 Topic，默认 latentos/safety/event |
| `freshness_timeout_ms` | `int` | 状态接收新鲜度阈值，默认 3000 ms |
| `connect_timeout_ms` | `int` | 连接等待超时，默认 1000 ms |
| `event_capacity` | `std::size_t` | 提示事件队列容量，默认 128 |

### QueryResult

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `error` | `QueryError` | 查询或调用错误；None 表示无错误 |
| `service_result` | `int` | 机端服务返回的结果码 |
| `message` | `std::string` | 可读状态或错误说明 |
| `status` | `std::optional<RobotStatus>` | 查询返回的可选完整整机状态 |

### RobotStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `health_state` | `HealthState` | 整机健康状态 |
| `faults` | `std::vector<Fault>` | 当前完整故障列表 |

### Fault

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_key` | `std::string` | 故障事件标识 |
| `source_id` | `std::string` | 故障来源标识 |
| `level` | `FaultLevel` | 故障级别 |
| `message` | `std::string` | 可读状态或错误说明 |

### CachedStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `status` | `RobotStatus` | 完整整机状态 |
| `receive_age_ms` | `std::int64_t` | 本地接收年龄，ms；初始为 -1 |
| `fresh` | `bool` | 是否在当前订阅中近期收到合法消息 |
| `invalid_messages` | `std::uint64_t` | 客户端生命周期内状态 Topic 非法消息累计数 |

### StatusEvent

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `state` | `EventState` | 事件状态 |
| `fault` | `Fault` | 事件关联的故障详情 |

### EventBatch

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `events` | `std::vector<StatusEvent>` | 本批取出的提示事件 |
| `overflowed` | `bool` | 自上次 DrainEvents 后是否发生队列溢出 |
| `dropped_events` | `std::uint64_t` | 客户端生命周期内丢弃事件累计数 |
| `invalid_messages` | `std::uint64_t` | 客户端生命周期内事件 Topic 非法消息累计数 |

## 枚举

### HealthState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Normal` | `1` | 正常 |
| `Warning` | `2` | 警告 |
| `Restricted` | `3` | 受限 |
| `Fault` | `4` | 故障 |
| `RecoveryPending` | `5` | 等待恢复 |

### FaultLevel

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Warning` | `1` | 警告 |
| `Restricted` | `2` | 受限 |
| `Fault` | `3` | 故障 |

### EventState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Active` | `1` | 故障激活 |
| `Clear` | `2` | 故障解除 |
| `Stale` | `3` | 状态过期 |

### QueryError

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `None` | `0` | 无错误 |
| `Timeout` | `1` | 请求超时 |
| `Transport` | `2` | 传输失败 |
| `Protocol` | `3` | 协议或消息解析错误 |
| `Rejected` | `4` | 请求被拒绝 |

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 结果判断 | 使用 `if (result)` 判断查询成功，要求无错误且 status 有值；成功不等于健康 |
| 查询与缓存 | QueryStatus 不刷新订阅缓存；持续读取使用 SubscribeStatus 和 GetLatestStatus |
| 新鲜度 | 首条合法消息前缓存为空；退订保留缓存但 fresh=false，重新订阅后需收到新合法消息才恢复 |
| 事件边界 | 事件不回放已有活动故障，不能用于重建故障表；以完整状态为准 |
| 队列与统计 | DrainEvents 取走队列并清除本批 overflowed；队列满丢弃最旧事件，累计统计不清零；状态和事件错误分开计数 |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/robot-status.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
