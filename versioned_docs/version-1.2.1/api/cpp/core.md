---
sidebar_label: 连接与会话（Core）
---

# Core API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `core` |
| 客户端头文件 | `<latentos/sdk/core/session.h>` |
| 数据与辅助头文件 | `<latentos/sdk/core/options.h>`<br />`<latentos/sdk/core/qos.h>`<br />`<latentos/sdk/core/subscription.h>` |
| 客户端命名空间 | `latentos::sdk::core` |
| 类 | `latentos::sdk::core::Session` |
| CMake package | `latentos_sdk_core` |
| 链接 target | `latentos::sdk_core` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `Session(SdkOptions options)` | — | 创建共享会话，配置文件路径必须有效 |
| `options() const` | `const SdkOptions&` | 读取当前连接配置 |

## 结构体

### SdkOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `client_config_path` | `std::string` | Echo client YAML 路径，必须设置 |
| `instance_id` | `std::string` | 客户端显示名称；默认 latentos_high_level_sdk，不作为唯一身份 |
| `boot_id` | `std::string` | 可选启动实例标识 |
| `retry_interval_ms` | `std::uint64_t` | 重连重试间隔，默认 2000 ms |

### ChannelConfig

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `full_key` | `std::string` | 完整通信 Key |
| `backend` | `latentos::echo::TransportBackend` | 传输后端，默认 latentos::echo::TransportBackend::kZenoh |
| `qos` | `latentos::echo::QosOptions` | 该通信通道的 QoS 配置 |

## 枚举

本页未单独定义枚举；设备与整机状态的枚举见[设备信息](./device-info.md#枚举)和[整机状态](./robot-status.md#枚举)。

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 会话生命周期 | Session 必须晚于所有引用它的模块 Client 销毁；连接配置无效时构造可能抛异常 |
| 共享基础能力 | 设备信息与整机状态均属于 core，见[设备信息](./device-info.md)和[整机状态](./robot-status.md) |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [会话与 Client](../../integrate/session.md) | 会话与对象生命周期 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
