---
sidebar_label: C++ 总览
---

# C++ API 参考

文档中的接口声明以 `latentos_sdk_cpp/include/latentos/sdk` 公开头文件为依据；使用流程见[功能指南](../../examples/index.md)，构建方式见[C++ 工程接入](../../integrate/cpp.md)。

规范头文件为 `<latentos/sdk/...>`，命名空间为 `latentos::sdk`，模块包为 `latentos_sdk_<module>`，target 为 `latentos::sdk_<module>`。

| 模块 | 入口类 | 参考 |
| --- | --- | --- |
| core | `core::Session` | [连接与配置](./core.md) |
| core | `device::DeviceClient` | [设备信息](./device-info.md) |
| core | `status::StatusClient` | [整机状态](./robot-status.md) |
| motion | `motion::MotionClient` | [运动控制](./motion.md)、[速度控制权](./control-authority.md) |
| telemetry | `telemetry::TelemetryClient` | [传感器](./telemetry.md) |
| power | `power::PowerClient` | [电源与电池](./power.md) |
| camera | `camera::CameraClient` | [相机](./camera.md) |
| low_level | `low_level::LowLevelClient` | [关节](./low-level.md) |
| nav | `nav::NavClient` | [点云端点](./nav.md) |

完整模块交付提供 `<latentos/sdk/client.h>` / `latentos::sdk::Client`，链接 `latentos_sdk` / `latentos::sdk`。裁剪交付采用 Session + 模块 Client，详见[会话与 Client](../../integrate/session.md)。

## 统一 Client 中的命名差异

按当前公开头文件，以下 **14 个方法**在统一 Client 与模块 Client 中名称不同。其余双方都提供的方法名称相同；方法的默认参数和可用接口仍需分别查阅对应声明。

| 模块 Client | 统一 Client 方法 | 模块 Client 方法 |
| --- | --- | --- |
| `PowerClient` | `SubscribePowerStatus` | `SubscribeStatus` |
| `PowerClient` | `GetLatestPowerStatus` | `GetLatestStatus` |
| `PowerClient` | `SubscribePowerEvent` | `SubscribeEvent` |
| `PowerClient` | `GetLatestPowerEvent` | `GetLatestEvent` |
| `CameraClient` | `QueryCameraCapabilities` | `QueryCapabilities` |
| `CameraClient` | `SetCameraControl` | `SetControl` |
| `CameraClient` | `SubscribeCameraControlStatus` | `SubscribeControlStatus` |
| `CameraClient` | `GetLatestCameraControlStatus` | `GetLatestControlStatus` |
| `CameraClient` | `SendCameraStreamCommand` | `SendStreamCommand` |
| `CameraClient` | `SubscribeCameraStreamStatus` | `SubscribeStreamStatus` |
| `CameraClient` | `GetLatestCameraStreamStatus` | `GetLatestStreamStatus` |
| `CameraClient` | `SetCameraStreamParams` | `SetStreamParams` |
| `CameraClient` | `SubscribeCameraStreamParamsStatus` | `SubscribeStreamParamsStatus` |
| `CameraClient` | `GetLatestCameraStreamParamsStatus` | `GetLatestStreamParamsStatus` |

## 模块 Client 独有的退订方法

以下方法由模块 Client 提供，统一 Client 当前未公开对应入口。需要单独停止某类数据订阅时，使用相应模块 Client。

| 模块 | 仅模块 Client 提供的方法 |
| --- | --- |
| telemetry | `UnsubscribeImu`、`UnsubscribeGnss` |
| power | `UnsubscribeSummary`、`UnsubscribeStatus`、`UnsubscribeBattery`、`UnsubscribeEvent` |
| camera | `UnsubscribeControlStatus`、`UnsubscribeStreamStatus`、`UnsubscribeStreamParamsStatus` |
| low_level | `UnsubscribeJointState` |

各公开结构体按“字段、类型、说明”逐项列在对应模块页面；Python 使用相同数据字段，见[Python API 索引](../python.md)。ROS 消息与服务的对应关系见[ROS 2 接口参考](../ros2.md)。
