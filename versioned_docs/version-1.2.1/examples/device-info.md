import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 查询设备信息

设备信息属于 core 模块。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## query_device_info

查询设备 ID、序列号、型号、机器人 ID、平台和软硬件版本。序列号、硬件版本允许为空；软件版本不可用时仍打印已返回的设备信息，并以失败状态退出。

用法：`query_device_info [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/query_device_info --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/query_device_info.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp query_device_info
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py query_device_info
```

</TabItem>
</Tabs>

## 相关文档

- [设备信息 API](../api/cpp/device-info.md)
