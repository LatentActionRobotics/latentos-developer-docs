import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 遥测数据

`telemetry` 模块提供只读传感器流：

- **IMU**：加速度、角速度、姿态四元数，以及设备欧拉角（帧内有对应字段时）。
- **GNSS**：定位、速度、精度与卫星状态。

本模块只有订阅与缓存读取，没有控制命令。需要 telemetry 模块和机端对应数据源。原生 get 示例通过订阅等待一帧，不是主动请求传感器采样。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## 遥测数据：get_* 与 subscribe_*

四种使用方式均提供两个示例：`get_*` 一次性取最近一帧（最多等约 5s，取到即打印退出）；`subscribe_*` 持续打印直到 Ctrl-C。机上有对应数据时才有输出。

Telemetry（IMU / GNSS）：

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_imu          --client-config "$CLIENT"
./build/examples/subscribe_imu    --client-config "$CLIENT"
./build/examples/get_gnss         --client-config "$CLIENT"
./build/examples/subscribe_gnss   --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/telemetry/get_imu.py          --client-config "$CLIENT"
python3 examples/python/telemetry/subscribe_imu.py    --client-config "$CLIENT"
python3 examples/python/telemetry/get_gnss.py         --client-config "$CLIENT"
python3 examples/python/telemetry/subscribe_gnss.py   --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_imu
ros2 run latentos_ros_examples_cpp subscribe_imu
ros2 run latentos_ros_examples_cpp get_gnss
ros2 run latentos_ros_examples_cpp subscribe_gnss
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_imu
ros2 run latentos_ros_examples_py subscribe_imu
ros2 run latentos_ros_examples_py get_gnss
ros2 run latentos_ros_examples_py subscribe_gnss
```

</TabItem>
</Tabs>

## 相关文档

- [Telemetry API](../api/cpp/telemetry.md)
