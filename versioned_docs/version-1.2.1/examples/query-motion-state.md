import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# 查询运动状态

查询当前与目标 Group 及切换状态。查询成功不代表机器人已经到达目标模式。

先完成[示例环境准备](./index.md)。原生示例从 `latentos_sdk_example` 根目录运行，`$CLIENT` 为连接配置绝对路径；ROS 示例需保持驱动运行。

## query_motion_state

查询当前运动控制状态。`current_group` 表示当前 group（如 `stand` / `sit_down` / `passive`）；切换过程中还可看 `target_group` 与 `is_transitioning`。用法：`query_motion_state [--client-config PATH]`

| 参数              | 必选 | 默认        | 作用         |
| ----------------- | ---- | ----------- | ------------ |
| `--client-config` | 否   | 仓库内 yaml | 见上         |
| `--timeout-s`（仅 Python） | 否 | `1.0` | 查询超时秒数；C++ 示例固定为 1000ms |

<Tabs groupId="sdk-example-language">
<TabItem value="cpp" label="C++">

```bash
./build/examples/query_motion_state --client-config "$CLIENT"
```

</TabItem>
<TabItem value="python" label="Python">

```bash
python3 examples/python/motion/query_motion_state.py --client-config "$CLIENT"
```

</TabItem>
<TabItem value="ros-cpp" label="ROS C++">

```bash
ros2 run latentos_ros_examples_cpp query_motion_state
```

</TabItem>
<TabItem value="ros-python" label="ROS Python">

```bash
ros2 run latentos_ros_examples_py query_motion_state
```

</TabItem>
</Tabs>

## 相关文档

- [Motion API](../api/cpp/motion.md)
- [策略快照](./policy-snapshot.md)
