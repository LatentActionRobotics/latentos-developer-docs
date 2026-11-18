---
sidebar_label: ROS 2
---

# 在 ROS 2 中使用

ROS 2 驱动在 1.2.0 就已经随 SDK 提供。下面这些服务是 **1.2.1**（`v1.2.1-rc`）新增的，1.2.0 的驱动里没有。Python 绑定的对应方法也从 1.2.1 开始，只有 `query_policy_snapshot()` 在 1.2.0 的 Python 里已经存在，ROS 服务仍是 1.2.1 才有。

驱动节点默认命名空间是 `/latentos`。下表是相对该命名空间的服务名。字段含义与 C++ API 相同，见 [Core](../api/cpp/core.md)、[状态与故障](../api/cpp/robot-status.md)、[Motion](../api/cpp/motion.md) 和 [Power](../api/cpp/power.md)。

| 服务 | 类型 | 作用 |
| --- | --- | --- |
| `core/query_device_info` | `QueryDeviceInfo` | 查询设备标识和版本 |
| `status/query_status` | `QueryStatus` | 阻塞查询一次整机健康状态 |
| `status/get_latest_status` | `GetLatestStatus` | 读取驱动缓存的最近状态 |
| `status/subscribe_events` | `SubscribeEvents` | 开始收集故障变化提示 |
| `status/unsubscribe_events` | `UnsubscribeEvents` | 停止收集故障变化提示 |
| `status/drain_events` | `DrainEvents` | 取走已收集的提示 |
| `motion/query_policy_snapshot` | `QueryPolicySnapshot` | 查询策略授权快照 |
| `motion/is_velocity_smoothing` | `IsVelocitySmoothing` | 查询速度平滑开关；`ok` 为真时才使用 `enabled` |
| `motion/query_control_authority` | `QueryControlAuthority` | 查询当前速度控制者 |
| `motion/acquire_control` | `AcquireControl` | 申请速度控制权 |
| `motion/release_control` | `ReleaseControl` | 释放当前驱动持有的速度控制权 |
| `power/switch_battery_pack` | `SwitchBatteryPack` | 切换活动电池包，`pack` 为 `PACK1`（31）或 `PACK2`（32） |
| `power/request_sleep` | `RequestPowerSleep` | 在 passive 模式下请求 10 秒后休眠 |

整机状态的持续读取走话题 `status/global`（`latentos_msgs/msg/CachedStatus`）。有订阅者时驱动才向机器人订阅，并按周期发布缓存。事件服务只提供变化提示，不能用来拼出当前故障列表。

速度仍发到原有话题 `motion/velocity_command`。1.2.1 起要先调用 `motion/acquire_control` 并确认 `result.ok`，结束时调用 `motion/release_control`。驱动不会在收到速度时自动申请控制权。一个驱动实例共用一份控制权，`state.is_self` 表示这份控制权属于当前驱动。

`AcquireControl` 和 `ReleaseControl` 的请求是 `ControlAuthorityOptions`：`timeout_ms` 默认 1000，`lease_ms` 默认 1800，可设 600–10000。申请成功后驱动自动续租。

```bash
ros2 service call /latentos/core/query_device_info latentos_msgs/srv/QueryDeviceInfo '{}'

ros2 service call /latentos/motion/acquire_control latentos_msgs/srv/AcquireControl '{}'
# result.ok 之后，向 /latentos/motion/velocity_command 发送 VelocityCommand
ros2 service call /latentos/motion/release_control latentos_msgs/srv/ReleaseControl '{}'

ros2 service call /latentos/power/request_sleep latentos_msgs/srv/RequestPowerSleep '{}'
```

`request_sleep` 的 `accepted` 表示延时休眠命令已经发出，不是设备已经确认进入休眠。`force` 不能绕过 passive 模式要求。

电源摘要话题 `power/summary` 从 1.2.1 起使用 `cell_voltage_warn` 和 `cell_voltage_critical`。
