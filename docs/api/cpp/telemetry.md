---
sidebar_label: 传感器遥测（Telemetry）
---

# Telemetry API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `telemetry` |
| 客户端头文件 | `<latentos/sdk/telemetry/telemetry_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/telemetry/imu.h>`<br />`<latentos/sdk/telemetry/gnss.h>` |
| 客户端命名空间 | `latentos::sdk::telemetry` |
| 类 | `latentos::sdk::telemetry::TelemetryClient` |
| 数据类型命名空间 | `latentos::sdk` |
| CMake package | `latentos_sdk_telemetry` |
| 链接 target | `latentos::sdk_telemetry` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `TelemetryClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `SubscribeImu(ImuCallback callback)` | `void` | 订阅 IMU；无回调时传 `{}` |
| `UnsubscribeImu()` | `void` | 停止 IMU 订阅，保留缓存 |
| `GetLatestImu() const` | `std::optional<ImuState>` | 读取最近 IMU 缓存，首帧前为空 |
| `SubscribeGnss(GnssCallback callback)` | `void` | 订阅 GNSS；无回调时传 `{}` |
| `UnsubscribeGnss()` | `void` | 停止 GNSS 订阅，保留缓存 |
| `GetLatestGnss() const` | `std::optional<GnssState>` | 读取最近 GNSS 缓存，首帧前为空 |

### 回调类型

| 类型别名 | 定义 |
| --- | --- |
| `ImuCallback` | `std::function<void(const ImuState &)>` |
| `GnssCallback` | `std::function<void(const GnssState &)>` |

## 结构体

### GnssState

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `sample_time_ns` | `std::int64_t` | 数据采样时间，ns |
| `sequence` | `std::int64_t` | 消息序号 |
| `valid` | `bool` | 定位结果是否有效 |
| `fix_type` | `std::int32_t` | 定位解类型 |
| `satellites_used` | `std::int32_t` | 参与定位的卫星数 |
| `hdop` | `double` | 水平精度因子 |
| `latitude` | `double` | 纬度 |
| `longitude` | `double` | 经度 |
| `altitude` | `double` | 高度 |
| `vel_e` | `double` | 东向速度，m/s |
| `vel_n` | `double` | 北向速度，m/s |
| `vel_d` | `double` | 下向速度，m/s |
| `h_acc` | `double` | 水平精度 |
| `v_acc` | `double` | 垂直精度 |

### ImuState

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `send_time_ns` | `std::int64_t` | 消息发送时间，ns |
| `sample_time_ns` | `std::int64_t` | 加速度、角速度和四元数的解码时间，ns；重发时保持不变 |
| `ax` | `double` | X 轴加速度，m/s² |
| `ay` | `double` | Y 轴加速度，m/s² |
| `az` | `double` | Z 轴加速度，m/s² |
| `wx` | `double` | X 轴角速度，rad/s |
| `wy` | `double` | Y 轴角速度，rad/s |
| `wz` | `double` | Z 轴角速度，rad/s |
| `qx` | `double` | 姿态四元数 X 分量 |
| `qy` | `double` | 姿态四元数 Y 分量 |
| `qz` | `double` | 姿态四元数 Z 分量 |
| `qw` | `double` | 姿态四元数 W 分量，初始为 1 |
| `pitch_deg` | `double` | 设备俯仰角，度；帧无对应字段时为 0 |
| `roll_deg` | `double` | 设备横滚角，度；帧无对应字段时为 0 |
| `yaw_deg` | `double` | 设备航向角，度；帧无对应字段时为 0 |

## 枚举

本模块未定义独立公开枚举。

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 订阅与读取 | 先 Subscribe，再 GetLatest；首帧前为空，GNSS 还需检查 valid |
| 回调与生命周期 | 回调可能在通信线程执行，避免长时间阻塞；保持 Session 和模块 Client 存活 |
| 数据边界 | IMU 提供朝向与惯性数据，不包含地图位置；关节状态见[Low Level](./low-level.md) |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/telemetry.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
