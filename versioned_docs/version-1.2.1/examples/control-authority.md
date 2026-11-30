import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 速度控制权

:::info[SDK 1.2.2 / 1.2.3 版本差异]

本页下方的租约流程、接口、类型和示例适用于 **SDK 1.2.1**。使用新版 SDK 时，请按下表调整；C++、Python 和 ROS 2 同步变更。

| SDK 版本 | 获取与释放控制权 | 查询控制权信息 | 发送速度的方式 |
| --- | --- | --- | --- |
| 1.2.1 | 提供 `AcquireControl` / `ReleaseControl` | 提供 `QueryControlAuthority` | 先获取控制权，SDK 自动续租，结束时释放 |
| 1.2.2 | 已移除，不再使用租约机制 | 仍提供 `QueryControlAuthority`，但不再有租约剩余时间 `lease_remaining_ms` | 直接周期调用 `SendVelocity`，无需获取、续租或释放 |
| 1.2.3 及以后 | 已移除 | 已移除 `QueryControlAuthority` 及相关控制权类型和 `ControlAuthorityClient` | 直接周期调用 `SendVelocity`，无需查询控制权 |

Python 对应接口为 `acquire_control`、`release_control` 和 `query_control_authority`。ROS 2 对应服务为 `motion/acquire_control`、`motion/release_control`、`motion/query_control_authority`；前两个从 1.2.2 起移除，查询服务从 1.2.3 起移除，相关消息和服务类型也随之移除。

**SDK 1.2.2 / 1.2.3 的使用顺序：关闭 SBUS / F710 遥控速度输入 → 确认关闭成功 → 按控制周期持续发送速度。** `SetRemoteVelocityControl`、速度平滑和运动模式等接口的用法不受此次调整影响。

升级时请使用与机器人端配套的 SDK、ROS 驱动、消息包和示例包。下面的 1.2.1 示例保留用于旧版交付物查阅。

:::

为了避免多个 SDK 客户端抢占，发送速度前必须先申请租约。控制权仅约束速度输入，暂不控制其他，例如运动模式切换。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。


**使用 SDK 发送速度前，需要先调用远程速度控制设置接口，关闭遥控器（SBUS/F710）的速度输入，再申请速度控制权。** 未关闭遥控输入时，SDK 可能无法获得或保持控制权，正常使用速度控制。

操作顺序为：关闭遥控速度输入 → 确认关闭成功 → 申请控制权 → 按周期发送速度 → 结束时释放控制权。机器人还需处于允许速度控制的模式。

使用 `both` 可以一次请求关闭两路输入：

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/set_remote_velocity_control both disable --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/set_remote_velocity_control.py both disable --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp set_remote_velocity_control --ros-args -p remote:=both -p enabled:=false
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py set_remote_velocity_control --ros-args -p remote:=both -p enabled:=false
```

</TabItem>
</Tabs>

原生接口中 `remote=1` 表示 SBUS（带屏遥控器），`2` 表示 F710（手柄），`3` 表示两者。默认值为 `2`，因此仅调用 `SetRemoteVelocityControl(false)` 或 `set_remote_velocity_control(False)` 只会关闭 F710，不能代替同时关闭两路输入。

`both` 会分别设置两路输入，应检查返回的 `ok` 和 `accepted`；失败时查看 `message` 中各路结果，处理后再申请控制权。详细参数见[远程速度输入设置](./send-velocity.md#set_remote_velocity_control)。

## query_control_authority

查询当前速度控制来源（none、sbus、f710、mavlink、sdk），并打印 SDK 控制者的 `session_id`、显示名称、`is_self` 和租约剩余时间。查询失败时不将状态当作无人控制。

用法：`query_control_authority [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。

原生查询示例每次运行都会创建新客户端，因此查询到另一个示例持有控制权时，`is_self=false`；两者通过相同的控制者 `session_id` 确认状态。ROS 的 `is_self` 表示控制权是否属于当前驱动，同一驱动下的 ROS 节点共用控制权。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/query_control_authority --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/query_control_authority.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp query_control_authority
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py query_control_authority
```

</TabItem>
</Tabs>

## acquire_control

申请速度控制权，成功后 SDK 自动续租，不发送速度。其他 SDK 持有控制权或遥控器正在控制时，申请可能被拒绝。

用法：`acquire_control [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。

原生 C++/Python 示例保持运行，按 Ctrl-C 后在同一客户端中释放控制权。可在另一终端运行 `query_control_authority` 查看控制者。ROS 示例申请成功后即退出，驱动继续持有控制权，需再运行 `release_control` 释放。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/acquire_control --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/acquire_control.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp acquire_control
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py acquire_control
```

</TabItem>
</Tabs>

## release_control

释放当前客户端持有的速度控制权，不能释放其他 SDK 客户端的控制权。

用法：`release_control [--client-config PATH]`。Python 可用 `--timeout-s` 设置请求超时，ROS 可用 `--ros-args -p timeout_ms:=1000`。

原生 C++/Python 示例在同一客户端中先申请、再释放，演示完整流程；它不能释放另一个 `acquire_control` 进程的控制权，后者应按 Ctrl-C 退出。ROS 示例直接释放当前驱动的控制权，可与前面的申请示例配合使用。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/release_control --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/release_control.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp release_control
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py release_control
```

</TabItem>
</Tabs>

## 相关文档

- [控制权 API](../api/cpp/control-authority.md)
- [发送速度](./send-velocity.md)

## 租约与应用生命周期

默认租期 1800 ms，可设 600–10000 ms；SDK 自动续租。停止发速度后，机端按速度超时输出零速度，但租约可能仍然持有。需要交接时显式释放，再由另一客户端申请。

遥控器正在发送有效速度时，SDK 申请可能返回 Busy；遥控器恢复速度输入也会撤销已有 SDK 控制权。

C++ 未持有有效本地租约调用 `SendVelocity()` 会抛出 `std::logic_error`，Python 对应 `RuntimeError`。原生客户端析构停止续租，机端待租约到期后释放；需要立即交接时不要仅依赖析构。

一个 ROS 驱动就是一个 SDK 控制客户端，节点共用控制权。ROS 调用节点退出不会停止驱动续租；任务结束应调用释放服务。原生独立示例各自创建客户端，不能让另一个客户端释放它的租约。

## 在应用中申请与释放

下面片段中的 `motion` 为已构造的 MotionClient。机器人模式和健康条件需事先确认；异常退出也应释放。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```cpp
// 需要 <chrono>、<thread>、<stdexcept>。
// remote=3：同时关闭 SBUS 和 F710。
const auto remote = motion.SetRemoteVelocityControl(false, {}, 3);
if (!remote.ok || !remote.accepted) {
  throw std::runtime_error(remote.message);
}
const auto acquired = motion.AcquireControl();
if (!acquired) {
  throw std::runtime_error(acquired.message);
}
try {
  for (int i = 0; i < 10; ++i) {
    motion.SendVelocity(0.2, 0.0, 0.0);
    std::this_thread::sleep_for(std::chrono::milliseconds(100));
  }
} catch (...) {
  motion.ReleaseControl();
  throw;
}
const auto released = motion.ReleaseControl();
if (!released) {
  // 记录 released.message，确认交接状态。
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
import time

# remote=3：同时关闭 SBUS 和 F710。
remote = motion.set_remote_velocity_control(False, remote=3)
if not (remote.ok and remote.accepted):
    raise RuntimeError(remote.message)
acquired = motion.acquire_control()
if not acquired:
    raise RuntimeError(acquired.message)
try:
    for _ in range(10):
        motion.send_velocity(0.1, 0.0, 0.0)
        time.sleep(0.1)
finally:
    released = motion.release_control()
    if not released:
        print("释放失败:", released.message)
```

</TabItem>
</Tabs>
