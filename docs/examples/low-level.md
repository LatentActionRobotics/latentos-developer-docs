import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 关节状态与直接控制

`low_level` 模块提供关节本体感觉读取，以及 MIT 风格的直接关节命令写入。

- **读**：订阅关节数据，拿到各关节名称、位置（弧度）、速度、力矩等。
- **写**：发布关节控制数据；不经过运动控制仲裁。

只读关节状态时可直接订阅。直接控制命令应在仿真验证并确认现场保护条件，做好吊架与急停准备。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## get_joint_state / subscribe_joint_state

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_joint_state       --client-config "$CLIENT"
./build/examples/subscribe_joint_state --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/low_level/get_joint_state.py       --client-config "$CLIENT"
python3 examples/python/low_level/subscribe_joint_state.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_joint_state
ros2 run latentos_ros_examples_cpp subscribe_joint_state
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_joint_state
ros2 run latentos_ros_examples_py subscribe_joint_state
```

</TabItem>
</Tabs>

## send_joint_command

底层 MIT 关节命令示例，仿真/真机：站立 → 抬起一只脚 → 落下。命令将直接驱动电机，运控模块若运行会抢同一 topic。运行环境：

- 仿真：`core` + `hardware_interface --mode simulation` + `latentos_sim`
- 真机：`core` + `hardware_interface`（真机模式，不启动 latentos_sim）

**⚠️ 危险**：开环、无平衡/安全反馈，可能让机器狗**摔倒** —— 请先在吊架/托举下、低速、小幅度试跑。动作在仿真里调试，真机需重新微调倾斜方向/幅度（示例顶部的 `kPitchSign`/`kRollSign`/`kLiftFold` 等）。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/send_joint_command --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/low_level/send_joint_command.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp send_joint_command
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py send_joint_command
```

</TabItem>
</Tabs>

:::danger
`SendJointCommand()` 直接写电机目标，不经过运动控制仲裁，也没有命令 ACK。

使用前必须：

1. 让机器人进入直接关节模式，例如 `MotionClient::SwitchGroup("joint_test", "", {})`（`joint_test` 不需要 policy，见 [Group 与 Policy](./groups-and-policies.md)）。
2. 停止其他会抢占同一话题的控制源。
3. 准备吊架、急停，并先在仿真或吊起状态下用小幅值验证。

错误目标、错误增益或模式冲突可能导致机器人突然运动或摔倒。
:::

## 相关文档

- [Low Level API](../api/cpp/low-level.md)
