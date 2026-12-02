import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 电源与电池

`power` 模块对接 PMU：

- **读**：电源摘要、详细状态、当前活动电池、事件流。
- **写**：开关电源轨/灯光、设置风扇转速、切换电池包、清除故障、查询固件版本。

控制接口会直接影响真实硬件，操作前请确认目标与现场安全条件。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## get_battery / subscribe_battery

输出 SOC、电压、电流及电池包其他信息。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_battery --client-config "$CLIENT"
./build/examples/subscribe_battery --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/power/get_battery.py --client-config "$CLIENT"
python3 examples/python/power/subscribe_battery.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_battery
ros2 run latentos_ros_examples_cpp subscribe_battery
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_battery
ros2 run latentos_ros_examples_py subscribe_battery
```

</TabItem>
</Tabs>

## PMU 只读：get_power_* / subscribe_power_*

同样每类都有 `get_`（一次性）和 `subscribe_`（持续）两个。`summary` 是概览+安全标志；`status` 含电轨/故障明细/风扇；`event` 是状态变化事件（`get_power_event` 只在运行期间有事件发生时才取到，否则超时）。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_power_summary       --client-config "$CLIENT"
./build/examples/subscribe_power_summary --client-config "$CLIENT"
./build/examples/get_power_status        --client-config "$CLIENT"
./build/examples/subscribe_power_status  --client-config "$CLIENT"
./build/examples/get_power_event         --client-config "$CLIENT"
./build/examples/subscribe_power_event   --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/power/get_power_summary.py       --client-config "$CLIENT"
python3 examples/python/power/subscribe_power_summary.py --client-config "$CLIENT"
python3 examples/python/power/get_power_status.py        --client-config "$CLIENT"
python3 examples/python/power/subscribe_power_status.py  --client-config "$CLIENT"
python3 examples/python/power/get_power_event.py         --client-config "$CLIENT"
python3 examples/python/power/subscribe_power_event.py   --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_power_summary
ros2 run latentos_ros_examples_cpp subscribe_power_summary
ros2 run latentos_ros_examples_cpp get_power_status
ros2 run latentos_ros_examples_cpp subscribe_power_status
ros2 run latentos_ros_examples_cpp get_power_event
ros2 run latentos_ros_examples_cpp subscribe_power_event
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_power_summary
ros2 run latentos_ros_examples_py subscribe_power_summary
ros2 run latentos_ros_examples_py get_power_status
ros2 run latentos_ros_examples_py subscribe_power_status
ros2 run latentos_ros_examples_py get_power_event
ros2 run latentos_ros_examples_py subscribe_power_event
```

</TabItem>
</Tabs>

## power_control

PMU 控制服务（阻塞请求/应答）。一个分发器覆盖全部控制操作；打印 `result_code`（可读文本）。**会开关电源/灯/风扇，真机上谨慎使用。**

用法：`power_control <command> [args] [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/power_control set-rail legs on --client-config "$CLIENT"
./build/examples/power_control set-rail ext48v1 off --client-config "$CLIENT"
./build/examples/power_control set-light white on --client-config "$CLIENT"
./build/examples/power_control set-fan 1 80 --client-config "$CLIENT"
./build/examples/power_control switch-battery 1 --client-config "$CLIENT"
./build/examples/power_control clear-faults --client-config "$CLIENT"
./build/examples/power_control version --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/power/power_control.py set-rail legs on --client-config "$CLIENT"
python3 examples/python/power/power_control.py set-rail ext48v1 off --client-config "$CLIENT"
python3 examples/python/power/power_control.py set-light white on --client-config "$CLIENT"
python3 examples/python/power/power_control.py set-fan 1 80 --client-config "$CLIENT"
python3 examples/python/power/power_control.py switch-battery 1 --client-config "$CLIENT"
python3 examples/python/power/power_control.py clear-faults --client-config "$CLIENT"
python3 examples/python/power/power_control.py version --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=set-rail -p target:=legs -p "state:='on'"
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=set-rail -p target:=ext48v1 -p "state:='off'"
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=set-light -p target:=white -p "state:='on'"
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=set-fan -p fan:=1 -p percent:=80
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=switch-battery -p pack:=1
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=clear-faults
ros2 run latentos_ros_examples_cpp power_control --ros-args -p command:=version
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=set-rail -p target:=legs -p "state:='on'"
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=set-rail -p target:=ext48v1 -p "state:='off'"
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=set-light -p target:=white -p "state:='on'"
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=set-fan -p fan:=1 -p percent:=80
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=switch-battery -p pack:=1
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=clear-faults
ros2 run latentos_ros_examples_py power_control --ros-args -p command:=version
```

</TabItem>
</Tabs>

电池切换应答成功只表示机端接受请求。可通过 `get_power_status`／`subscribe_power_status` 输出的 `pack1_mos_on`、`pack2_mos_on` 确认实际 MOS 状态。

## 相关文档

- [Power API](../api/cpp/power.md)
- [请求休眠](./power-sleep.md)
