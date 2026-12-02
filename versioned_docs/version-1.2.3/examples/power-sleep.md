import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 请求休眠

需要 power 模块和配套机端支持。此操作将改变设备电源状态，执行前确认机器人已安全停止。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## request_power_sleep

请求 PMU 在约 10 秒后休眠。机端要求**已处于稳定的 `passive` 模式**，不能正在切换 group；`force` 不能绕过此限制。示例只发送一次请求，不自动切换模式或重试。

用法：`request_power_sleep [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。超时只控制等待应答的时间，不修改 PMU 的 10 秒休眠延迟。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/request_power_sleep --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/power/request_power_sleep.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp request_power_sleep
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py request_power_sleep
```

</TabItem>
</Tabs>

成功返回 `ok=true`、`accepted=true`、`result_code=accepted`，表示机端已发送休眠指令，不代表已确认进入休眠；休眠操作不追加状态刷新。模式不满足时返回 `rejected_by_mode`。

## 相关文档

- [Power API](../api/cpp/power.md#使用约定)
- [运动状态查询](./query-motion-state.md)

## 在应用中处理请求结果

`power` 为已构造的 PowerClient；运行前确认稳定 passive 模式。不要因请求超时就假定休眠没有发生，也不要自动循环重试。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```cpp
const auto result = power.RequestPowerSleep();
if (!result.ok || !result.accepted) {
  std::cerr << result.result_message << '\n';
} else {
  // 仅确认指令已发送；设备约 10 秒后休眠。
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
result = power.request_power_sleep()
if not (result.ok and result.accepted):
    raise RuntimeError(result.result_message)
# 仅确认指令已发送；设备约 10 秒后休眠。
```

</TabItem>
</Tabs>
