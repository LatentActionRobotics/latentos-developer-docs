---
sidebar_label: 功能指南概述
---

# 功能指南概述

:::info[SDK 版本适用说明]

此文档版本同时提供 SDK 1.2.2 / 1.2.3 的速度控制差异说明：1.2.2 起不再获取、释放控制权，1.2.3 起不再查询控制权信息；其余内容继续按原章节查阅。新版的使用流程见[速度控制权](./control-authority.md)。

:::

这里按任务组织使用流程和示例命令。方法签名、类型与枚举集中在[API 参考](../api/cpp/index.md)。首次使用先运行[第一个示例](../getting-started/first-example.md)。

## 示例环境准备

原生示例均从示例包根目录执行：

```bash
cd /path/to/latentos_sdk_example
CLIENT="$PWD/config/echo/mode/client.yaml"
```

C++ 示例的公共编译步骤：

```bash
export CMAKE_PREFIX_PATH="/data/latentos/sdk_cpp:/data/latentos/sdk_runtime:/data/latentos/sdk_runtime/third_party"
cmake -S examples/cpp -B build/examples
cmake --build build/examples -j
```

core 模块默认包含；其他模块按已安装 CMake package 编译，未安装模块打印 `skipping ... examples` 并跳过。Python 先加载[环境](../integrate/python.md)。ROS 按[ROS 2 接入](../integrate/ros2.md)编译示例、启动驱动，并在每个新终端加载 SDK 和示例环境。

## 按任务查找

| 功能 | 示例程序 |
| --- | --- |
| [设备信息](./device-info.md) | `query_device_info` |
| [整机健康与故障](./robot-status.md) | `query_status`、`get_status`、`subscribe_status`、`get_status_event`、`subscribe_status_event` |
| [运动模式与策略切换](./switch-group.md) | `switch_group`、`switch_policy` |
| [运动状态](./query-motion-state.md) | `query_motion_state` |
| [策略快照](./policy-snapshot.md) | `query_policy_snapshot` |
| [速度控制权](./control-authority.md) | `query_control_authority`、`acquire_control`、`release_control` |
| [发送速度与输入设置](./send-velocity.md) | `send_velocity`、`is_velocity_smoothing`、`set_remote_velocity_control` |
| [遥测数据](./telemetry.md) | `get_imu` / `subscribe_imu`、`get_gnss` / `subscribe_gnss` |
| [电源与电池](./battery.md) | `get_battery` / `subscribe_battery`、`get_power_*` / `subscribe_power_*`、`power_control` |
| [请求休眠](./power-sleep.md) | `request_power_sleep` |
| [相机控制](./camera.md) | `camera_capabilities`、`camera_set_control`、`camera_set_stream`、`camera_set_stream_params` |
| [关节状态与直接控制](./low-level.md) | `get_joint_state` / `subscribe_joint_state`、`send_joint_command` |
| [点云流端点广播](./pointcloud.md) | `advertise_pointcloud` |

## 四种运行入口

| 方式 | 源码目录 | 运行入口 |
| --- | --- | --- |
| C++ | `examples/cpp/<模块>/` | `./build/examples/<示例>` |
| Python | `examples/python/<模块>/` | `python3 examples/python/<模块>/<示例>.py` |
| ROS C++ | `examples/ros2/src/latentos_ros_examples_cpp/src/` | `ros2 run latentos_ros_examples_cpp <示例>` |
| ROS Python | `examples/ros2/src/latentos_ros_examples_py/latentos_ros_examples_py/` | `ros2 run latentos_ros_examples_py <示例>` |

原生入口支持 `--client-config`；ROS 入口使用驱动连接，参数通过 `--ros-args -p 名称:=值` 传入。

`get_*` 等待一帧后退出，通常最多 5 秒；`subscribe_*` 持续运行至 Ctrl-C。ROS 可用 `-p wait_seconds:=10.0` 调整单帧等待时间。没有源端数据时，接口或 Topic 即使存在也不会保证收到数据。
