# 在 Python 工程中使用

Python SDK 通过统一的 `Client` 访问运动与电池接口。

## 最小工程

```text
my_latentos_python_project/
├── config/
│   └── client.yaml
└── main.py
```

## 配置环境

```bash
export PYTHONPATH="/data/latentos/sdk_python/python/site-packages:/data/latentos/sdk_runtime/python/site-packages${PYTHONPATH:+:$PYTHONPATH}"
python3 -c 'from latentos_sdk import Client'
```

需要 Python 3.9 或以上。不需要现场 `pip install`。

## 创建 Client

`client_config_path` 必须指向有效的 Echo client yaml。用完后调用 `close()`。

```python showLineNumbers
from latentos_sdk import Client, CommandOptions

client = Client(client_config_path="config/client.yaml")
try:
    result = client.switch_group("stand", "", CommandOptions(timeout_ms=1000))
    result = client.switch_group("locomotion", "default", CommandOptions(timeout_ms=1000))
    result = client.switch_current_policy("policy2", CommandOptions(timeout_ms=1000))
    client.set_remote_velocity_control(False)
    client.set_velocity_smoothing(False)
    acquired = client.acquire_control()
    if acquired:
        client.send_velocity(0.1, 0.0, 0.0)
        client.release_control()

    client.subscribe_battery()
    status = client.get_latest_battery()
    if status is not None:
        print(status.power_state)
finally:
    client.close()
```

常用接口：

| 接口 | 说明 |
| --- | --- |
| `switch_group(group, policy)` | 切换运动 group |
| `query_motion_control_state()` | 查询当前/目标 group 与是否正在切换 |
| `switch_current_policy(policy)` | 切换当前 group 的 policy |
| `query_policy_snapshot()` | 查询策略授权快照 |
| `set_velocity_smoothing(enabled)` | 开启或关闭速度平滑 |
| `is_velocity_smoothing()` | 查询速度平滑是否开启。1.2.1 新增 |
| `set_remote_velocity_control(enabled)` | 开启或关闭遥控速度控制 |
| `query_control_authority()` | 查询当前速度控制者。1.2.1 新增 |
| `acquire_control()` / `release_control()` | 申请 / 释放速度控制权。1.2.1 新增 |
| `send_velocity(x, y, yaw)` | 发送速度指令。1.2.1 起须先申请控制权 |
| `query_device_info()` | 查询设备标识和版本。1.2.1 新增 |
| `query_status()` | 阻塞查询一次整机健康状态。1.2.1 新增 |
| `subscribe_status()` / `get_latest_status()` | 订阅并读取整机状态缓存。1.2.1 新增 |
| `subscribe_events()` / `drain_events()` | 订阅并取走故障变化提示。1.2.1 新增 |
| `subscribe_battery(callback=None)` | 订阅电池；可传入回调 |
| `get_latest_battery()` | 读取本地缓存的最新电池状态，包括 `power_state` |
| `switch_battery_pack(pack)` | 切换活动电池包。1.2.1 新增；`pack` 为 `BatteryPack.PACK1` 或 `PACK2` |
| `request_power_sleep()` | 在 passive 模式下请求延时休眠。1.2.1 新增 |

命令类接口返回 `CommandResult`。至少同时检查 `ok` 和 `accepted`，不要只看 `ok`。字段含义见 [C++ 工程集成](./cpp.md#命令返回值)。

## 1.2.1 新增接口

上面标为 1.2.1 的方法在 SDK `v1.2.0-rc` 的 Python 绑定里没有。`query_policy_snapshot()` 从 1.2.0 起就有。语义与 C++ 相同，见 [状态与故障](../api/cpp/robot-status.md)、[Motion](../api/cpp/motion.md)、[Core](../api/cpp/core.md) 和 [Power](../api/cpp/power.md)。

```python showLineNumbers
from latentos_sdk import BatteryPack, Client

with Client(client_config_path="config/client.yaml") as client:
    device = client.query_device_info()
    if device:
        print(device.info.model, device.info.software_version)

    status = client.query_status()
    if status:
        print(status.status.health_state)

    acquired = client.acquire_control()
    if acquired and acquired.state.is_self:
        client.send_velocity(0.1, 0.0, 0.0)
        client.release_control()

    client.switch_battery_pack(BatteryPack.PACK1)
    client.request_power_sleep()
```

`acquire_control()` 的结果支持用 `if acquired` 判断。`PowerSummary` 从 1.2.1 起使用 `cell_voltage_warn` 和 `cell_voltage_critical`。同一批能力的 ROS 服务见 [在 ROS 2 中使用](./ros.md)。

SDK 1.1 仍提供 `latentos_high_level_sdk` 作为 `latentos_sdk` 的兼容 re-export，供 1.0.x 项目迁移。新代码统一从 `latentos_sdk` 导入。
