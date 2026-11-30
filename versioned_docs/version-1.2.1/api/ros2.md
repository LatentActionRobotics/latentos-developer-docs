# ROS 2 接口参考

:::info[SDK 版本适用说明]

本页服务和消息按 SDK 1.2.1 展示。SDK 1.2.2 起移除 `motion/acquire_control`、`motion/release_control` 及对应服务类型和 `ControlAuthorityOptions` 消息；SDK 1.2.3 起再移除 `motion/query_control_authority`、`QueryControlAuthority` 服务类型及 `ControlAuthorityState`、`ControlAuthorityResult` 消息。`motion/velocity_command`、遥控速度开关和速度平滑接口保留；新版无需申请、续租或释放控制权。详见[版本差异与使用流程](../examples/control-authority.md)。

:::

## 接口信息

| 项目 | 内容 |
| --- | --- |
| 驱动包 | `latentos_ros_driver` |
| 启动入口 | `ros2 launch latentos_bringup driver.launch.py`，连接配置与环境见[ROS 2 接入](../integrate/ros2.md) |
| 默认命名空间 | `/latentos`；launch 参数 `namespace` 可以修改 |
| 默认节点 | 使用上述 launch 时为 `/latentos/latentos_driver`；直接运行驱动时默认为 `/latentos/latentos_ros_driver` |
| 消息包 | `latentos_msgs`，所有数据接口使用自定义消息 |
| 可用模块 | core 总是包含；其他接口取决于驱动实际编译的模块，消息类型存在不代表对应接口已启用 |

下文接口名均相对于驱动命名空间。例如 `motion/query_state` 的默认完整名称是 `/latentos/motion/query_state`。服务类型前缀为 `latentos_msgs/srv/`，消息类型前缀为 `latentos_msgs/msg/`。

## Service 索引

请求和响应列使用“类型 字段名”，标注的默认值来自服务定义。复合 `options` 的字段见[公共请求选项](#公共请求选项)。未标注默认值的普通字段按 ROS 消息规则初始化：字符串为空、布尔值为 false、数字为 0。

### core

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `core/query_device_info` | `QueryDeviceInfo` | `int32 timeout_ms = 1000` | `DeviceQueryResult result` |
| `status/query_status` | `QueryStatus` | `int32 timeout_ms = 1000` | `StatusQueryResult result` |
| `status/get_latest_status` | `GetLatestStatus` | 无 | `bool available`<br />`CachedStatus cached` |
| `status/subscribe_events` | `SubscribeEvents` | 无 | `bool success`<br />`string message` |
| `status/unsubscribe_events` | `UnsubscribeEvents` | 无 | `bool success`<br />`string message` |
| `status/drain_events` | `DrainEvents` | 无 | `StatusEventBatch batch` |

### motion

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `motion/query_control_authority` | `QueryControlAuthority` | `int32 timeout_ms = 1000` | `ControlAuthorityResult result` |
| `motion/acquire_control` | `AcquireControl` | `ControlAuthorityOptions options` | `ControlAuthorityResult result` |
| `motion/release_control` | `ReleaseControl` | `ControlAuthorityOptions options` | `ControlAuthorityResult result` |
| `motion/query_state` | `QueryMotionState` | `int32 timeout_ms = 1000`<br />`string request_id` | `MotionState state` |
| `motion/query_policy_snapshot` | `QueryPolicySnapshot` | `int32 timeout_ms = 1000`<br />`string request_id` | `PolicySnapshot snapshot` |
| `motion/query_policy_operation` | `QueryPolicyOperation` | `string operation_id`<br />`MotionCommandOptions options` | `MotionCommandResult result` |
| `motion/switch_group` | `SwitchGroup` | `string target_group`<br />`string policy`<br />`MotionCommandOptions options` | `MotionCommandResult result` |
| `motion/switch_policy` | `SwitchPolicy` | `string policy`<br />`MotionCommandOptions options` | `MotionCommandResult result` |
| `motion/is_velocity_smoothing` | `IsVelocitySmoothing` | `int32 timeout_ms = 1000` | `bool ok`<br />`bool enabled`<br />`string message` |
| `motion/set_velocity_smoothing` | `SetVelocitySmoothing` | `bool enabled`<br />`MotionCommandOptions options` | `MotionCommandResult result` |
| `motion/set_remote_velocity_control` | `SetRemoteVelocityControl` | `uint8 remote`<br />`bool enabled`<br />`MotionCommandOptions options` | `MotionCommandResult result` |

### telemetry

无 Service，数据通过下方 Topic 提供。

### power

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `power/set_rail` | `SetPowerRail` | `int32 rail`<br />`bool on`<br />`PowerControlOptions options` | `PowerControlResult result` |
| `power/set_light` | `SetPowerLight` | `int32 light`<br />`bool on`<br />`PowerControlOptions options` | `PowerControlResult result` |
| `power/set_fan_speed` | `SetPowerFanSpeed` | `int32 fan`<br />`int32 percent`<br />`PowerControlOptions options` | `PowerControlResult result` |
| `power/switch_battery_pack` | `SwitchBatteryPack` | `int32 pack`<br />`PowerControlOptions options` | `PowerControlResult result` |
| `power/request_sleep` | `RequestPowerSleep` | `PowerControlOptions options` | `PowerControlResult result` |
| `power/clear_faults` | `ClearPowerFaults` | `PowerControlOptions options` | `PowerControlResult result` |
| `power/query_version` | `QueryPowerVersion` | `PowerControlOptions options` | `PowerControlResult result` |

### camera

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `camera/query_capabilities` | `QueryCameraCapabilities` | `string camera_id`<br />`bool force_refresh`<br />`int32 timeout_ms = 1000` | `CameraCapabilities result` |
| `camera/set_control` | `SetCameraControl` | `string camera_id`<br />`int32 feature`<br />`int64 value` | `CameraCommandReceipt receipt` |
| `camera/send_stream_command` | `SendCameraStreamCommand` | `string camera_id`<br />`int32 operation`<br />`string rtsp_ip` | `CameraCommandReceipt receipt` |
| `camera/set_stream_params` | `SetCameraStreamParams` | `string camera_id`<br />`int32 width`<br />`int32 height`<br />`int32 fps`<br />`int32 bitrate_kbps` | `CameraCommandReceipt receipt` |

### low_level

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `low_level/joint_command` | `JointCommand` | `JointCommand command` | `bool sent`<br />`string message` |

### nav

| 服务 | 类型 | 请求字段 | 响应字段 |
| --- | --- | --- | --- |
| `nav/advertise_point_cloud_stream` | `AdvertisePointCloudStream` | `string ip`<br />`int32 port`<br />`bool enabled = true` | `bool sent`<br />`string message` |

`status/*` 属于 core 的整机健康接口；`power/status` 是 PMU 电源状态，两者含义不同。`status/get_latest_status` 只读取缓存，不启动订阅，也不会向机器人查询新数据。

## Topic 索引

方向以驱动为参照：“发布”表示应用订阅数据，“订阅”表示应用向驱动发送数据。best effort 适合允许丢帧的传感器流；reliable 表示采用可靠传输策略。

| 模块 | Topic | 消息类型 | 驱动方向 | QoS |
| --- | --- | --- | --- | --- |
| core | `status/global` | `CachedStatus` | 发布 | reliable，深度 10 |
| motion | `motion/velocity_command` | `VelocityCommand` | 订阅 | best effort，深度 1 |
| telemetry | `telemetry/imu` | `Imu` | 发布 | SensorDataQoS（best effort） |
| telemetry | `telemetry/gnss` | `Gnss` | 发布 | SensorDataQoS（best effort） |
| power | `power/battery_status` | `BatteryStatus` | 发布 | SensorDataQoS（best effort） |
| power | `power/summary` | `PowerSummary` | 发布 | reliable，深度 10 |
| power | `power/status` | `PowerStatus` | 发布 | reliable，深度 10 |
| power | `power/event` | `PowerEvent` | 发布 | reliable，深度 10 |
| camera | `camera/control_status` | `CameraControlStatus` | 发布 | reliable，深度 10 |
| camera | `camera/stream_status` | `CameraStreamStatus` | 发布 | reliable，深度 10 |
| camera | `camera/stream_params_status` | `CameraStreamParamsStatus` | 发布 | reliable，深度 10 |
| low_level | `low_level/joint_state` | `JointState` | 发布 | SensorDataQoS（best effort） |

这些 Topic 使用 volatile，即 ROS 中间件不保留历史消息供新订阅者回放。整机状态仍可能发布驱动保留的旧缓存，因此必须检查 fresh。发布型数据 Topic 按 ROS 订阅需求启停机端接收，驱动约每 200 ms 检查一次需求；首条数据还需等待通信发现和机器人产生数据。事件服务不受这套 Topic 按需订阅机制管理。

| 时间字段 | 含义 |
| --- | --- |
| 普通数据 Topic 的 `header.stamp` | 驱动收到对应 SDK 数据时的 ROS 时间 |
| `status/global.header.stamp` | 驱动本次发布缓存的 ROS 时间，不代表状态刚从机器人更新 |
| `status/get_latest_status` 响应的 `cached.header.stamp` | 保持为零；使用 receive_age_ms 和 fresh 判断接收年龄与新鲜度 |
| 原始 `sample_time_ns`、`send_time_ns` 等 | 保留 SDK 原始时间含义，不与 ROS header 时间混用 |

驱动不填写 `header.frame_id`，坐标系按实际安装解释。Topic 中的单位和业务字段与对应 SDK 类型一致，见[C++ 数据类型参考](./cpp/index.md)；额外的 ROS 字段以消息定义为准。

## 公共请求选项

### MotionCommandOptions

用于运动组、策略切换及运动开关等命令。

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `timeout_ms` | `int32` | 1000 | SDK 等待应答超时，ms |
| `force` | `bool` | false | 请求强制执行，机端仍可拒绝 |
| `expected_group` | `string` | 空 | 可选的当前组前置条件 |
| `command_id` | `string` | 空 | 命令标识 |

### ControlAuthorityOptions

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `timeout_ms` | `int32` | 1000 | SDK 等待应答超时，ms |
| `lease_ms` | `int32` | 1800 | 申请租期，范围 600–10000 ms，驱动中的 SDK 自动续租 |
| `request_id` | `string` | 空 | 相同客户端和参数重试时复用的请求 ID |

### PowerControlOptions

| 字段 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `timeout_ms` | `int32` | 1000 | SDK 等待应答超时，ms，不改变休眠延迟 |
| `force` | `bool` | false | 请求绕过允许的软联锁，不能绕过休眠的 passive 模式条件 |
| `reason` | `string` | 空 | 操作原因 |
| `requester` | `string` | 空 | 请求方标识，留空时使用 SDK 默认值 |

## 使用约定

| 场景 | 约定 |
| --- | --- |
| 速度控制 | 先设置 remote=3、enabled=false 关闭 SBUS 和 F710，再申请控制权，按控制周期发布速度，结束显式释放；x/y 为 m/s、yaw 为 rad/s |
| 共享驱动 | 同一驱动下的 ROS 节点共用 SDK 控制身份；节点退出不会停止驱动续租。驱动不自动申请控制权，也不重发速度或补发停止速度 |
| 整机缓存 | 保持 status/global 的 ROS 订阅才能持续接收机端状态；QueryStatus 不更新缓存，GetLatestStatus 不主动取新状态 |
| 整机事件 | 通过服务显式订阅、取出、退订；多个程序共用驱动中的一个队列，取出会消费事件，退订也影响其他使用者；事件不回放已有故障 |
| 休眠 | hardware_interface 必须已稳定处于 passive，且无组切换；Accepted 只表示已发送延迟约 10 秒休眠指令，不代表 PMU ACK 或已休眠 |
| 电池切换 | 请求被接受后，用 power/status 中的 pack1_mos_on / pack2_mos_on 确认 MOS 实际状态 |
| 服务排队 | 服务在同一组中串行执行，较长调用也会延迟整机状态缓存发布；SDK timeout_ms 不等于 ROS 服务发现、排队和往返的总等待时间 |

## 查看实际接口

以下为只读检查命令；接口存在不代表机器人当前正在产生数据。

```bash
ros2 node list
ros2 service list -t
ros2 topic list -t
ros2 interface show latentos_msgs/srv/QueryPolicySnapshot
ros2 interface show latentos_msgs/srv/SetRemoteVelocityControl
ros2 interface show latentos_msgs/msg/CameraCommandReceipt
ros2 service call /latentos/core/query_device_info latentos_msgs/srv/QueryDeviceInfo '{}'
ros2 service call /latentos/motion/query_state latentos_msgs/srv/QueryMotionState '{}'
ros2 topic echo /latentos/telemetry/imu --qos-reliability best_effort
```

在实际 ROS 环境中，可用以下命令检查驱动交付模块：

```bash
cat "$(ros2 pkg prefix latentos_ros_driver)/share/latentos_ros_driver/modules.txt"
```

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [ROS 2 接入](../integrate/ros2.md) | 环境、构建与驱动启动 |
| [功能指南概述](../examples/index.md) | 按任务运行 ROS C++ / Python 示例 |
| [C++ API 参考](./cpp/index.md) | 业务类型、枚举数值和调用限制 |
