import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 点云流端点广播

需要 nav 模块。此功能广播流地址和启用状态，供接收端发现；不承担导航、路径规划或点云内容传输。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## advertise_pointcloud

上报点云流地址（板载 IP + 端口），以 ~1Hz 持续发布，Ctrl-C 停止。

用法：`advertise_pointcloud <ip> <port> [--client-config PATH]`

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/advertise_pointcloud 192.168.1.100 8554 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/nav/advertise_pointcloud.py 192.168.1.100 8554 --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp advertise_pointcloud --ros-args -p ip:=192.168.1.100 -p port:=8554
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py advertise_pointcloud --ros-args -p ip:=192.168.1.100 -p port:=8554
```

</TabItem>
</Tabs>

## 相关文档

- [Nav API](../api/cpp/nav.md)
