import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 切换运动模式

使用 motion 模块切换 Group。名称和切换路径由目标机决定；先阅读[Group 与 Policy](./groups-and-policies.md)。切换被受理后应确认完成，避免连续提交互相依赖的切换命令。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## switch_group

切换 group / 模式。用法：`switch_group <group> [policy] [--client-config PATH]`

| 参数              | 必选 | 默认        | 作用                                  |
| ----------------- | ---- | ----------- | ------------------------------------- |
| `<group>`         | 是   |             | 目标 group / 模式                     |
| `[policy]`        | 条件 | 空          | `locomotion` / `motion_tracking` 必填 |
| `--client-config` | 否   | 仓库内 yaml | Echo client 配置                      |

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/switch_group standby --client-config "$CLIENT"
./build/examples/switch_group passive --client-config "$CLIENT"
./build/examples/switch_group stand --client-config "$CLIENT"
./build/examples/switch_group sit_down --client-config "$CLIENT"

./build/examples/switch_group locomotion default --client-config "$CLIENT"
./build/examples/switch_group locomotion policy1 --client-config "$CLIENT"
./build/examples/switch_group motion_tracking backflip --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/switch_group.py standby --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py passive --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py stand --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py sit_down --client-config "$CLIENT"

python3 examples/python/motion/switch_group.py locomotion default --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py locomotion policy1 --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py motion_tracking backflip --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=standby
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=passive
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=stand
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=sit_down
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=locomotion -p policy:=default
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=locomotion -p policy:=policy1
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=motion_tracking -p policy:=backflip
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=standby
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=passive
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=stand
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=sit_down
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=locomotion -p policy:=default
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=locomotion -p policy:=policy1
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=motion_tracking -p policy:=backflip
```

</TabItem>
</Tabs>

典型上电：

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/switch_group stand --client-config "$CLIENT"
./build/examples/switch_group locomotion default --client-config "$CLIENT"
./build/examples/send_velocity 0.2 0 0 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/switch_group.py stand --client-config "$CLIENT"
python3 examples/python/motion/switch_group.py locomotion default --client-config "$CLIENT"
python3 examples/python/motion/send_velocity.py 0.2 0 0 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=stand
ros2 run latentos_ros_examples_cpp switch_group --ros-args -p target_group:=locomotion -p policy:=default
ros2 run latentos_ros_examples_cpp send_velocity --ros-args -p x:=0.2 -p y:=0.0 -p yaw:=0.0
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=stand
ros2 run latentos_ros_examples_py switch_group --ros-args -p target_group:=locomotion -p policy:=default
ros2 run latentos_ros_examples_py send_velocity --ros-args -p x:=0.2 -p y:=0.0 -p yaw:=0.0
```

</TabItem>
</Tabs>

## switch_policy

切换策略。只在当前 group 为 `locomotion` 或 `motion_tracking` 时有效。

| 参数              | 必选 | 默认        | 作用        |
| ----------------- | ---- | ----------- | ----------- |
| `<policy>`        | 是   |             | 目标 policy |
| `--client-config` | 否   | 仓库内 yaml | 见上        |

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/switch_policy default --client-config "$CLIENT"
./build/examples/switch_policy policy2 --client-config "$CLIENT"
./build/examples/switch_policy backflip --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/switch_policy.py default --client-config "$CLIENT"
python3 examples/python/motion/switch_policy.py policy2 --client-config "$CLIENT"
python3 examples/python/motion/switch_policy.py backflip --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp switch_policy --ros-args -p policy:=default
ros2 run latentos_ros_examples_cpp switch_policy --ros-args -p policy:=policy2
ros2 run latentos_ros_examples_cpp switch_policy --ros-args -p policy:=backflip
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py switch_policy --ros-args -p policy:=default
ros2 run latentos_ros_examples_py switch_policy --ros-args -p policy:=policy2
ros2 run latentos_ros_examples_py switch_policy --ros-args -p policy:=backflip
```

</TabItem>
</Tabs>

## 相关文档

- [Motion API](../api/cpp/motion.md)
- [查询运动状态](./query-motion-state.md)
