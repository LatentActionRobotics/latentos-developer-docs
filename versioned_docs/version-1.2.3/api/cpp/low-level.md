---
sidebar_label: 关节底层控制（Low Level）
---

# Low Level API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `low_level` |
| 客户端头文件 | `<latentos/sdk/low_level/low_level_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/low_level/joint_state.h>`<br />`<latentos/sdk/low_level/joint_command.h>` |
| 客户端命名空间 | `latentos::sdk::low_level` |
| 类 | `latentos::sdk::low_level::LowLevelClient` |
| 数据类型命名空间 | `latentos::sdk` |
| CMake package | `latentos_sdk_low_level` |
| 链接 target | `latentos::sdk_low_level` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `LowLevelClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `SubscribeJointState(JointStateCallback callback)` | `void` | 订阅关节状态；无回调时传 `{}` |
| `UnsubscribeJointState()` | `void` | 停止关节订阅，保留缓存 |
| `GetLatestJointState() const` | `std::optional<JointState>` | 读取最近关节状态缓存，首帧前为空 |
| `SendJointCommand(const JointCommand &command)` | `void` | 发布一帧直接 MIT 关节命令，不经过运动控制仲裁，无执行回执 |

### 回调类型

| 类型别名 | 定义 |
| --- | --- |
| `JointStateCallback` | `std::function<void(const JointState &)>` |

## 结构体

### JointCommand

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | `std::vector<std::string>` | 关节名称数组 |
| `position` | `std::vector<double>` | 关节位置数组，转动关节为 rad，直线关节为 m |
| `velocity` | `std::vector<double>` | 关节速度数组，转动关节为 rad/s，直线关节为 m/s |
| `effort` | `std::vector<double>` | 关节力矩或作用力数组，N·m 或 N |
| `stiffness` | `std::vector<double>` | 刚度增益数组，对应 MIT 的 Kp |
| `damping` | `std::vector<double>` | 阻尼增益数组，对应 MIT 的 Kd |
| `max_effort` | `std::vector<double>` | 输出力矩或作用力上限数组 |
| `heart` | `std::vector<std::int16_t>` | 关节心跳数组 |

### JointState

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `send_time_ns` | `std::int64_t` | 消息发送时间，ns |
| `joint_num` | `std::int32_t` | 消息中的关节数量；遍历仍以数组长度为准 |
| `name` | `std::vector<std::string>` | 关节名称数组 |
| `position` | `std::vector<double>` | 关节位置数组，转动关节为 rad，直线关节为 m |
| `velocity` | `std::vector<double>` | 关节速度数组，转动关节为 rad/s，直线关节为 m/s |
| `effort` | `std::vector<double>` | 关节力矩或作用力数组，N·m 或 N |
| `motor_temp` | `std::vector<std::int16_t>` | 电机温度数组 |
| `pcb_temp` | `std::vector<std::int16_t>` | 驱动板温度数组 |
| `state_num` | `std::vector<std::int16_t>` | 关节状态码数组 |
| `err_num` | `std::vector<std::int16_t>` | 关节错误码数组 |
| `heart` | `std::vector<std::int16_t>` | 关节心跳数组 |

## 枚举

本模块未定义独立公开枚举。

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 数组对应 | 按 name 对齐数据，所有命令数组长度一致；发送时以 position.size() 为关节数 |
| 直接控制 | 关节命令不经过运动控制仲裁，无执行 ACK；确认直接关节模式并停止其他同话题控制源 |
| 真机条件 | 直接命令先在仿真或吊起状态下小幅验证，并准备急停；完整操作见[关节控制指南](../../examples/low-level.md) |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/low-level.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
