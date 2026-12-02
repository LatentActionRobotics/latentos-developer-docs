import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 整机健康与故障

整机状态属于 core，使用 `status::StatusClient` / Python `latentos_sdk.status.StatusClient`。完整交付的统一 Client 也提供入口。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## query_status

主动查询整机健康状态与完整故障列表。

用法：`query_status [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/query_status --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/query_status.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp query_status
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py query_status
```

</TabItem>
</Tabs>

## get_status

读取一份最新的整机状态后退出，默认等待最多 5 秒。原生示例使用 StatusClient 的轮询缓存，ROS 示例订阅 `status/global`，驱动自动启停机端接收。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_status --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/get_status.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_status
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_status
```

</TabItem>
</Tabs>

## subscribe_status

持续输出整机状态，直到 Ctrl-C；fresh=false 时只能作为历史参考。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/subscribe_status --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/subscribe_status.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp subscribe_status
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py subscribe_status
```

</TabItem>
</Tabs>

## get_status_event

等待第一批故障提示事件并退出，默认最多 5 秒，无事件时超时退出。示例都先订阅事件，再反复取出队列中的事件。

区别在于订阅和队列由谁管理：

- 原生 C++ / Python 示例直接调用 SDK，事件队列属于该示例创建的客户端，退出时随客户端关闭而清理。
- ROS 示例通过服务访问驱动中的事件队列。示例退出后驱动仍在运行，因此会在正常退出、且 ROS 通信仍可用时显式调用 `unsubscribe_events` 停止订阅。同一驱动下多个 ROS 程序共用该队列，取出的事件不会再留给另一个程序，退订也会影响其他使用者。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/get_status_event --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/get_status_event.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp get_status_event
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py get_status_event
```

</TabItem>
</Tabs>

## subscribe_status_event

持续读取提示事件，直到 Ctrl-C。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/subscribe_status_event --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/core/subscribe_status_event.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp subscribe_status_event
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py subscribe_status_event
```

</TabItem>
</Tabs>

事件不回放已有活动故障，需要当前完整状态时使用 query_status 或状态订阅。

## 相关文档

- [整机状态 API](../api/cpp/robot-status.md)
