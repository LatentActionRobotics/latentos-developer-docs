import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 发送速度

:::info[SDK 版本适用说明]

SDK 1.2.2 起，发送速度不再需要获取或释放控制权；SDK 1.2.3 起也不再提供控制权查询。关闭 SBUS / F710 遥控速度输入并确认成功后，直接周期调用 `SendVelocity` / `send_velocity`，ROS 2 仍使用 `motion/velocity_command`。下文涉及申请、释放的流程和示例说明适用于 SDK 1.2.1；新版请使用配套示例包。详见[版本差异](./control-authority.md)。

:::

控制机器人前后左右移动和转向，机器人应已进入允许速度控制的模式（通常是 `locomotion`）。先确认[运动模式](./groups-and-policies.md)和[速度控制权](./control-authority.md)。速度单位为 x/y：m/s、yaw：rad/s。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## send_velocity

关闭遥控速度后，申请控制权，约 10Hz 发 10 帧 SE2 速度，结束时释放控制权。需先切到 `locomotion`。示例自身完成申请和释放，无需预先运行 `acquire_control`；同一 ROS 驱动下的其他节点也会共用这份控制权。

| 参数              | 必选 | 默认                                  | 作用             |
| ----------------- | ---- | ------------------------------------- | ---------------- |
| `x` `y` `yaw`     | 是   |                                       | SE2 速度         |
| `--client-config` | 否   | 仓库内 `config/echo/mode/client.yaml` | Echo client 配置 |

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/send_velocity 0.2 0 0 --client-config "$CLIENT"
./build/examples/send_velocity 0 0 0.2 --client-config "$CLIENT"   # 原地左转
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/send_velocity.py 0.2 0 0 --client-config "$CLIENT"
python3 examples/python/motion/send_velocity.py 0 0 0.2 --client-config "$CLIENT"   # 原地左转
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp send_velocity --ros-args -p x:=0.2 -p y:=0.0 -p yaw:=0.0
ros2 run latentos_ros_examples_cpp send_velocity --ros-args -p x:=0.0 -p y:=0.0 -p yaw:=0.2
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py send_velocity --ros-args -p x:=0.2 -p y:=0.0 -p yaw:=0.0
ros2 run latentos_ros_examples_py send_velocity --ros-args -p x:=0.0 -p y:=0.0 -p yaw:=0.2
```

</TabItem>
</Tabs>

## is_velocity_smoothing

查询速度平滑开关，输出 `enabled=true/false`。

用法：`is_velocity_smoothing [--client-config PATH]`。默认超时 1 秒；Python 可用 `--timeout-s` 调整，ROS 可用 `--ros-args -p timeout_ms:=1000` 调整。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/is_velocity_smoothing --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/is_velocity_smoothing.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp is_velocity_smoothing
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py is_velocity_smoothing
```

</TabItem>
</Tabs>

## set_remote_velocity_control

设置遥控速度控制权，用于 SBUS / F710 与 SDK 速度输入之间的切换。

| 目标 | SDK 参数 | 作用 |
| --- | --- | --- |
| `sbus` | 1 | 只设置 SBUS |
| `f710` | 2 | 只设置 F710 |
| `both` | 3 | 分别设置两者 |

Python / C++ 使用显式动作 `enable` 或 `disable`；ROS 使用 `enabled:=true` 或 `enabled:=false`。示例只调用一次服务并输出结果，不切换 group，也不发送速度。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/set_remote_velocity_control sbus disable --client-config "$CLIENT"
./build/examples/set_remote_velocity_control sbus enable --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/set_remote_velocity_control.py sbus disable --client-config "$CLIENT"
python3 examples/python/motion/set_remote_velocity_control.py sbus enable --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp set_remote_velocity_control --ros-args -p remote:=sbus -p enabled:=false
ros2 run latentos_ros_examples_cpp set_remote_velocity_control --ros-args -p remote:=sbus -p enabled:=true
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py set_remote_velocity_control --ros-args -p remote:=sbus -p enabled:=false
ros2 run latentos_ros_examples_py set_remote_velocity_control --ros-args -p remote:=sbus -p enabled:=true
```

</TabItem>
</Tabs>

## 相关文档

- [Motion API](../api/cpp/motion.md)
- [速度控制权](./control-authority.md)
