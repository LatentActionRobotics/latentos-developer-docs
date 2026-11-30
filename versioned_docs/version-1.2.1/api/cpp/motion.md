---
sidebar_label: 运动控制（Motion）
---

# Motion API

:::info[SDK 版本适用说明]

下表保留 SDK 1.2.1 接口。SDK 1.2.2 起移除 `AcquireControl` / `ReleaseControl`，`SendVelocity` 无需先获取控制权；SDK 1.2.3 起再移除 `QueryControlAuthority`、控制权相关类型和 `control_authority.h`。`SendVelocity`、遥控速度开关和速度平滑接口保留。详见[版本差异与使用流程](../../examples/control-authority.md)。

:::

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `motion` |
| 客户端头文件 | `<latentos/sdk/motion/motion_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/motion/types.h>`<br />`<latentos/sdk/motion/codes.h>`<br />`<latentos/sdk/motion/control_authority.h>` |
| 客户端命名空间 | `latentos::sdk::motion` |
| 类 | `latentos::sdk::motion::MotionClient` |
| 数据类型命名空间 | `latentos::sdk`；控制权类型位于 `latentos::sdk::motion`，见[控制权 API](./control-authority.md) |
| CMake package | `latentos_sdk_motion` |
| 链接 target | `latentos::sdk_motion` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `MotionClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `SwitchGroup(std::string target_group, std::string policy, CommandOptions options)` | `CommandResult` | 切换运动组；无策略的组传空 policy，需要策略的组必须传策略名 |
| `SwitchCurrentPolicy(std::string policy, CommandOptions options)` | `CommandResult` | 在当前支持策略的运动组内切换策略 |
| `QueryMotionControlState(QueryOptions options)` | `MotionControlState` | 查询当前组、目标组与切换状态 |
| `QueryPolicySnapshot(QueryOptions options = {})` | `PolicySnapshot` | 查询 MC 内存中的策略快照 |
| `QueryPolicyOperation(std::string operation_id, CommandOptions options)` | `CommandResult` | 按 operation_id 查询异步策略操作 |
| `IsVelocitySmoothing(int timeout_ms = 1000)` | `bool` | 查询速度平滑开关；false 为关闭，查询失败抛异常 |
| `SetVelocitySmoothing(bool enabled, CommandOptions options)` | `CommandResult` | 设置速度平滑开关 |
| `SetRemoteVelocityControl(bool enabled, CommandOptions options = {}, int remote = 2)` | `CommandResult` | 设置遥控速度输入；remote 为 1=SBUS、2=F710、3=两者 |
| `QueryControlAuthority(int timeout_ms = 1000)` | `ControlAuthorityResult` | 查询速度控制来源与租约 |
| `AcquireControl(ControlAuthorityOptions options = {})` | `ControlAuthorityResult` | 申请速度控制权，SDK 自动续租 |
| `ReleaseControl(ControlAuthorityOptions options = {})` | `ControlAuthorityResult` | 释放当前客户端持有的速度控制权 |
| `SendVelocity(double x, double y, double yaw)` | `void` | 发送一帧速度；x/y 为 m/s，yaw 为 rad/s，须先取得控制权并持续发送 |
| `VelocityCandidateTopic() const` | `std::string` | 读取 SDK 速度发布 Topic 元数据，不能修改发送目标 |

### 辅助函数

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ToString(MotionResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(MotionOperationState value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(MotionQueryResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PolicyQueryResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PolicyLoadState value)` | `const char *` | 将枚举转换为显示字符串 |

## 结构体

### CommandOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `timeout_ms` | `int` | 等待回复超时，默认 1000 ms |
| `force` | `bool` | 请求强制执行，目标端仍可拒绝 |
| `expected_group` | `std::string` | 可选的当前运动组前置条件 |
| `command_id` | `std::string` | 命令标识；Options 中留空时由 SDK 生成 |

### CommandResult

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 是否成功获得有效回复；具体业务结果还需检查对应字段 |
| `accepted` | `bool` | 目标端是否接受请求 |
| `result_code` | `MotionResultCode` | 对应接口的结构化结果码 |
| `operation_state` | `MotionOperationState` | 异步操作状态 |
| `completed` | `bool` | 操作是否已执行完成 |
| `message` | `std::string` | 可读状态或错误说明 |
| `command_id` | `std::string` | 命令标识；Options 中留空时由 SDK 生成 |
| `operation_id` | `std::string` | 异步操作标识，用于查询操作进度 |
| `current_group` | `std::string` | 当前运动组 |
| `effective_target_group` | `std::string` | 实际目标运动组 |
| `current_policy` | `std::string` | 整机当前策略名；非策略组、切换中或未激活时可能为空 |
| `effective_target_policy` | `std::string` | 实际目标策略名 |

### QueryOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `timeout_ms` | `int` | 等待回复超时，默认 1000 ms |
| `request_id` | `std::string` | 请求标识 |

### MotionControlState

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 是否成功获得有效回复；具体业务结果还需检查对应字段 |
| `result_code` | `MotionQueryResultCode` | 对应接口的结构化结果码 |
| `message` | `std::string` | 可读状态或错误说明 |
| `request_id` | `std::string` | 请求标识 |
| `current_group` | `std::string` | 当前运动组 |
| `target_group` | `std::string` | 目标运动组 |
| `is_transitioning` | `bool` | 是否正在切换运动组 |

### PolicySnapshot

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 是否成功获得有效回复；具体业务结果还需检查对应字段 |
| `result_code` | `PolicyQueryResultCode` | 对应接口的结构化结果码 |
| `message` | `std::string` | 可读状态或错误说明 |
| `request_id` | `std::string` | 请求标识 |
| `robot_id` | `std::string` | 机器人型号标识 |
| `entitlement_version` | `std::string` | 本次 MC 启动采用的定制授权版本 |
| `entitlement_id` | `std::string` | 本次 MC 启动采用的定制授权标识 |
| `authorization_warning` | `std::string` | 授权校验提示 |
| `entitlement_status` | `std::string` | 启动时定制授权校验状态：no_custom、valid_custom 或 invalid_custom |
| `authorization_fingerprint` | `std::string` | 授权输入快照指纹 |
| `current_group` | `std::string` | 当前运动组 |
| `target_group` | `std::string` | 目标运动组 |
| `is_transitioning` | `bool` | 是否正在切换运动组 |
| `current_policy` | `std::string` | 整机当前策略名；非策略组、切换中或未激活时可能为空 |
| `groups` | `std::vector<PolicyGroupStatus>` | 各运动组的策略快照 |

### PolicyGroupStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `group_name` | `std::string` | 运动组名称 |
| `configured` | `bool` | 该运动组是否已配置 |
| `candidate_policies` | `std::vector<PolicyCandidate>` | MC 启动时的授权候选策略 |
| `load_state` | `PolicyLoadState` | 策略加载状态 |
| `load_error` | `std::string` | 策略加载错误说明 |
| `load_warning` | `std::string` | 策略加载提示 |
| `selected_policy` | `std::string` | 该组上次成功选择的策略名，待机时可能保留 |
| `loaded_policies` | `std::vector<LoadedPolicy>` | 运行时实际已加载的公开策略 |

### PolicyCandidate

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `policy_id` | `std::string` | 稳定策略标识；切换命令使用 policy_name |
| `policy_name` | `std::string` | 切换命令使用的运行时策略名，例如 policy1 |
| `display_name` | `std::string` | 界面展示名称 |
| `resources_present` | `bool` | 启动时必需资源是否齐全，不代表已加载成功 |

### LoadedPolicy

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `policy_id` | `std::string` | 稳定策略标识；切换命令使用 policy_name |
| `policy_name` | `std::string` | 切换命令使用的运行时策略名，例如 policy1 |
| `display_name` | `std::string` | 界面展示名称 |

## 枚举

### MotionResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `-1` | 未知或未设置 |
| `Ok` | `0` | 成功 |
| `Accepted` | `1` | 请求已受理 |
| `Rejected` | `2` | 请求被拒绝 |
| `InvalidArgument` | `3` | 参数无效 |
| `BusyTransition` | `4` | 正在切换运动组 |
| `Conflict` | `5` | 请求冲突 |
| `UnsupportedCommand` | `6` | 不支持的命令 |
| `InternalError` | `7` | 内部错误 |
| `DuplicatedCommand` | `8` | 重复命令 |

### MotionOperationState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `-1` | 未知或未设置 |
| `Accepted` | `0` | 请求已受理 |
| `InProgress` | `1` | 正在执行 |
| `Succeeded` | `2` | 执行成功 |
| `Failed` | `3` | 执行失败 |

### MotionQueryResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `-1` | 未知或未设置 |
| `Ok` | `0` | 成功 |
| `InvalidArgument` | `1` | 参数无效 |
| `DecodeFailed` | `2` | 回复解析失败 |
| `SchemaVersionUnsupported` | `3` | 不支持的协议版本 |
| `InternalError` | `4` | 内部错误 |

### PolicyQueryResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `-1` | 未知或未设置 |
| `Ok` | `0` | 成功 |
| `InvalidArgument` | `1` | 参数无效 |
| `SchemaVersionUnsupported` | `2` | 不支持的协议版本 |
| `StateUnavailable` | `3` | 状态不可用 |

### PolicyLoadState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `-1` | 未知或未设置 |
| `NotReported` | `0` | 尚未上报加载状态 |
| `Loading` | `1` | 正在加载 |
| `Loaded` | `2` | 已完成加载，仍需检查实际策略列表 |
| `Failed` | `3` | 执行失败 |

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 策略名称 | 切换使用 policy_name；规则见[Group 与 Policy](../../examples/groups-and-policies.md) |
| 命令结果 | 分别检查 ok、accepted、completed 和结果码；仅收到回复不代表动作完成 |
| 速度输入 | 先关闭 SBUS / F710，再申请控制权，按周期发送速度，任务结束释放；详见[速度控制权](../../examples/control-authority.md) |
| 遥控启停 | remote 默认 2，仅设置 F710；3 分别设置两路，只有两者均应答成功才整体成功 |
| 策略快照 | 查询失败时空列表不代表无策略；从 loaded_policies 选择策略，仍需满足切换条件 |

<a id="groups-and-policies"></a>

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/switch-group.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
