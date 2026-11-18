import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 相机控制

`camera` 模块提供相机能力查询，以及异步控件/推流/流参数设置：

- **同步查询**：`QueryCapabilities()` 返回相机列表、当前配置、可用 profile 与控件范围。
- **异步设置**：`SetControl` / `SendStreamCommand` / `SetStreamParams` 返回 `seq`；最终结果经对应 `Subscribe*Status` 到达。

调用设置接口前应先查询能力，并遵守返回的取值范围与 flags。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## camera_capabilities

查询相机能力（清单 / 支持档位 / 可调控件）。机器上往往有多个相机，用「方向 + index」区分，例如前后各一个时为 front_0、back_0，用 `camera_id` 表示。`camera_id` 留空=全部相机。

用法：`camera_capabilities [camera_id] [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/camera_capabilities --client-config "$CLIENT"
./build/examples/camera_capabilities front_0 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/camera/camera_capabilities.py --client-config "$CLIENT"
python3 examples/python/camera/camera_capabilities.py front_0 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp camera_capabilities
ros2 run latentos_ros_examples_cpp camera_capabilities --ros-args -p camera_id:=front_0
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py camera_capabilities
ros2 run latentos_ros_examples_py camera_capabilities --ros-args -p camera_id:=front_0
```

</TabItem>
</Tabs>

## camera_set_control

设置一个热控件（立即生效，不断流）。命令异步下发，示例按 `seq` 等待回执（约 3s）。`feature` 取能力表里的 `FEATURE_*` 整数（如 100=亮度、108=抗频闪），对应功能见 [CameraFeature API](../api/cpp/camera.md#camerafeature)。

用法：`camera_set_control <camera_id> <feature> <value> [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/camera_set_control front_0 100 128 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/camera/camera_set_control.py front_0 100 128 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp camera_set_control --ros-args -p camera_id:=front_0 -p feature:=100 -p value:=128
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py camera_set_control --ros-args -p camera_id:=front_0 -p feature:=100 -p value:=128
```

</TabItem>
</Tabs>

## camera_set_stream

开 / 停 / 重启推流。示例按 `seq` 等待回执（约 5s），成功时打印 `uri`。开启推流时需传入 `rtsp_ip`，图数传连接时为 `192.168.144.*`，热点连接时为 `10.13.1.1`。

用法：`camera_set_stream <camera_id> <start|stop|restart> [rtsp_ip] [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/camera_set_stream front_0 start 192.168.144.99 --client-config "$CLIENT"
./build/examples/camera_set_stream front_0 stop --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/camera/camera_set_stream.py front_0 start 192.168.144.1 --client-config "$CLIENT"
python3 examples/python/camera/camera_set_stream.py front_0 stop --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp camera_set_stream --ros-args -p camera_id:=front_0 -p operation:=start -p rtsp_ip:=192.168.144.1
ros2 run latentos_ros_examples_cpp camera_set_stream --ros-args -p camera_id:=front_0 -p operation:=stop
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py camera_set_stream --ros-args -p camera_id:=front_0 -p operation:=start -p rtsp_ip:=192.168.144.1
ros2 run latentos_ros_examples_py camera_set_stream --ros-args -p camera_id:=front_0 -p operation:=stop
```

</TabItem>
</Tabs>

## camera_set_stream_params

设置视频流的分辨率、帧率和码率。机端先检查请求参数是否有效，通过后会短暂停止视频流，再按新参数重新启动，因此观看端可能出现短暂画面中断。这里的停止和重启由机端自动完成，无需额外发送停流、开流命令。

`width`、`height`、`fps`、`bitrate_kbps` 中，某个参数传 `0` 表示保留该参数的当前值，不是将其设置为零。例如：

| 参数值（width height fps bitrate_kbps） | 含义 |
| --- | --- |
| `1280 720 30 4000` | 请求设置为 1280×720、30 帧/秒、4000 kbps |
| `0 0 0 4000` | 只修改码率为 4000 kbps，保留当前分辨率和帧率 |
| `1280 720 0 0` | 只修改分辨率为 1280×720，保留当前帧率和码率 |

设置值应符合相机能力表支持的范围。示例按 `seq` 等待回执，检查执行结果并打印实际生效的分辨率、帧率和码率。

用法：`camera_set_stream_params <camera_id> <width> <height> <fps> <bitrate_kbps> [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/camera_set_stream_params front_0 1280 720 30 4000 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/camera/camera_set_stream_params.py front_0 1280 720 30 4000 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp camera_set_stream_params --ros-args -p camera_id:=front_0 -p width:=1280 -p height:=720 -p fps:=30 -p bitrate_kbps:=4000
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py camera_set_stream_params --ros-args -p camera_id:=front_0 -p width:=1280 -p height:=720 -p fps:=30 -p bitrate_kbps:=4000
```

</TabItem>
</Tabs>

完整类型与结果码见[Camera API](../api/cpp/camera.md)。
