import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 查询策略快照

通过 motion 模块读取运控内存中实际采用的授权与策略状态。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## query_policy_snapshot

查询当前内存中的策略快照：授权版本、当前／目标组、当前策略，以及各组候选、加载状态和已加载策略。查询失败时输出错误并以非零状态退出。切换使用 `loaded_policies` 中的 `policy_name`。

用法：`query_policy_snapshot [--client-config PATH]`。Python 可用 `--timeout-s` 调整查询时限，ROS 使用 `--ros-args -p timeout_ms:=1000 -p wait_seconds:=5.0`。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/query_policy_snapshot --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/query_policy_snapshot.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp query_policy_snapshot
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py query_policy_snapshot
```

</TabItem>
</Tabs>

## 相关文档

- [PolicySnapshot 字段](../api/cpp/motion.md#policysnapshot)
- [Group 与 Policy](./groups-and-policies.md)

## 如何解释快照

- 先检查 `ok`，`ok=true` 则为成功。
- `candidate_policies` 是运行时的策略授权候选。`resources_present` 表示启动时所需文件齐全。
- `loaded_policies` 是运行时已加载的公开策略。切换使用其 `policy_name`（如 `policy1`）。
- `load_state` 为 `NOT_REPORTED` / `LOADING` / `LOADED` / `FAILED`。
- `selected_policy` 可能保留上次选择；整机当前策略看 `current_policy`，切换中、非策略组或未激活时可能为空。
- `entitlement_version` / `entitlement_id` 为本次启动采用的定制授权。导入新授权后需安全重启后才会变化。

## 在应用中选择策略

以下 `motion` 为已构造的 MotionClient；输出已加载策略，实际切换前还要确认 Group 和切换状态。

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```cpp
const auto snapshot = motion.QueryPolicySnapshot();
if (!snapshot.ok) {
  // 记录 snapshot.message 与 snapshot.result_code
} else {
  for (const auto& group : snapshot.groups) {
    for (const auto& policy : group.loaded_policies) {
      std::cout << group.group_name << ": " << policy.policy_name << '\n';
    }
  }
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
snapshot = motion.query_policy_snapshot()
if not snapshot.ok:
    raise RuntimeError(snapshot.message)
for group in snapshot.groups:
    for policy in group.loaded_policies:
        print(group.group_name, policy.policy_name)
```

</TabItem>
</Tabs>
