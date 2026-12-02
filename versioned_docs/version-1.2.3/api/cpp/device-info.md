---
sidebar_label: 设备信息（Device）
---

# 设备信息 API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `core` |
| 客户端头文件 | `<latentos/sdk/core/device/device_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/core/device/types.h>`<br />`<latentos/sdk/core/device/codes.h>` |
| 客户端命名空间 | `latentos::sdk::device` |
| 类 | `latentos::sdk::device::DeviceClient` |
| 数据类型命名空间 | `latentos::sdk::device` |
| CMake package | `latentos_sdk_core` |
| 链接 target | `latentos::sdk_core` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `DeviceClient(core::Session &session, Options options = {})` | — | 使用共享 Session 构造客户端 |
| `QueryDeviceInfo(int timeout_ms = 1000)` | `QueryResult` | 查询设备身份、型号和软硬件版本 |

## 结构体

### QueryResult

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `error` | `QueryError` | 查询或调用错误；None 表示无错误 |
| `service_result` | `int` | 机端服务返回的结果码 |
| `message` | `std::string` | 可读状态或错误说明 |
| `info` | `std::optional<DeviceInfo>` | 可选设备信息；软件版本不可用时仍可能带有其他信息 |

### DeviceInfo

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `device_id` | `std::string` | 设备唯一标识 |
| `serial_number` | `std::string` | 设备序列号，允许为空 |
| `model` | `std::string` | 设备型号 |
| `robot_id` | `std::string` | 机器人型号标识 |
| `platform` | `std::string` | 运行平台 |
| `software_version` | `std::string` | 软件版本 |
| `hardware_version` | `std::string` | 硬件版本，允许为空 |

## 枚举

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
| 结果判断 | 使用 `if (result)` 判断查询成功，要求无错误且 info 有值；软件版本不可用时也可能返回其他设备信息 |
| 可空字段 | serial_number 和 hardware_version 允许为空 |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/device-info.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
