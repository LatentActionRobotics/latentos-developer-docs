---
sidebar_label: 点云端点（Nav）
---

# Nav API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `nav` |
| 客户端头文件 | `<latentos/sdk/nav/nav_client.h>` |
| 客户端命名空间 | `latentos::sdk::nav` |
| 类 | `latentos::sdk::nav::NavClient` |
| 数据类型命名空间 | `latentos::sdk` |
| CMake package | `latentos_sdk_nav` |
| 链接 target | `latentos::sdk_nav` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `NavClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `AdvertisePointCloudStream(std::string ip, std::int32_t port, bool enabled = true)` | `void` | 广播点云流地址及启用状态，建议约 1 Hz 周期调用 |

## 结构体

本模块未定义独立公开结构体。

## 枚举

本模块未定义独立公开枚举。

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 发布周期 | 建议约 1 Hz 重复广播，便于后加入或重连的接收端发现 |
| 地址要求 | ip 为接收端可达的流服务地址；跨设备时不使用 127.0.0.1 |
| 功能边界 | 只广播流端点，不编码、传输点云，也不执行导航规划 |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/pointcloud.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
