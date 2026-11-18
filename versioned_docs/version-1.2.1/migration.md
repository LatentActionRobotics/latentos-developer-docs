# 版本说明与迁移

本页说明下一版文档对应的接口变化。实际可用功能以交付模块、SDK Runtime 和机端版本组合为准。

## 迁移独立 Python SDK

`latentos_sdk_python` 已弃用。C++、Python 原生绑定和 ROS 2 均在 `latentos_sdk_cpp` 中维护，使用统一 SDK 前缀 `/data/latentos/sdk_cpp`。

- 移除旧 `/data/latentos/sdk_python/...` 和旧 Runtime Python 路径，按[Python 工程接入](./integrate/python.md)加载绑定。
- Python 仍导入 `latentos_sdk`，但现在需要配套 C++ SDK 和 Runtime 动态库，以及匹配的 Python ABI。
- Python 功能按与 C++ 相同的模块交付，不再只覆盖运动和电池。
- ROS Python 通过 rclpy 调用驱动，不依赖原生绑定。

## 新增与调整的功能

- [设备信息](./examples/device-info.md)：core 提供设备身份和版本查询。
- [整机状态](./examples/robot-status.md)：当前使用 `status::StatusClient` 和 `<latentos/sdk/core/status/status_client.h>`。
- [策略快照](./examples/policy-snapshot.md)：公开名称为 `QueryPolicySnapshot()` / `query_policy_snapshot()`，返回 `PolicySnapshot`。
- [速度控制权](./examples/control-authority.md)：发速度前必须申请，结束时释放；旧的直接发送写法应更新。
- [速度输入设置](./examples/send-velocity.md)：查询平滑状态，分别设置 SBUS / F710 速度开关。
- [电源与电池](./examples/battery.md)：电池包切换；[请求休眠](./examples/power-sleep.md)要求稳定 passive 模式。
- [ROS 2](./integrate/ros2.md)：驱动、消息包及两种语言示例入口。

## 1.0.x C++ 名称兼容

自 1.1 起使用 `latentos_sdk*` CMake package、`latentos::sdk*` target、`<latentos/sdk/...>` 头文件和 `latentos::sdk` 命名空间。旧 package、头文件 wrapper、命名空间别名和动态库名称兼容入口用于已有源码重新编译；不保证旧二进制无需重编即可替换为新库。

新项目使用规范名称。升级时重新编译并检查命令、订阅、控制权和异常处理；不要仅替换动态库。
