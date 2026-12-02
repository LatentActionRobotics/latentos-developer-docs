---
sidebar_label: 电源与电池（Power）
---

# Power API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `power` |
| 客户端头文件 | `<latentos/sdk/power/power_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/power/battery.h>`<br />`<latentos/sdk/power/summary.h>`<br />`<latentos/sdk/power/status.h>`<br />`<latentos/sdk/power/event.h>`<br />`<latentos/sdk/power/control.h>`<br />`<latentos/sdk/power/codes.h>` |
| 客户端命名空间 | `latentos::sdk::power` |
| 类 | `latentos::sdk::power::PowerClient` |
| 数据类型命名空间 | `latentos::sdk` |
| CMake package | `latentos_sdk_power` |
| 链接 target | `latentos::sdk_power` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `PowerClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `SubscribeSummary(SummaryCallback callback)` | `void` | 订阅 PMU 摘要；无回调时传 `{}` |
| `UnsubscribeSummary()` | `void` | 停止 PMU 摘要订阅，保留缓存 |
| `GetLatestSummary() const` | `std::optional<PowerSummary>` | 读取最近 PMU 摘要缓存 |
| `SubscribeStatus(StatusCallback callback)` | `void` | 订阅 PMU 详细状态；无回调时传 `{}` |
| `UnsubscribeStatus()` | `void` | 停止 PMU 状态订阅，保留缓存 |
| `GetLatestStatus() const` | `std::optional<PowerStatus>` | 读取最近 PMU 详细状态缓存 |
| `SubscribeBattery(BatteryCallback callback)` | `void` | 订阅电池状态；无回调时传 `{}` |
| `UnsubscribeBattery()` | `void` | 停止电池订阅，保留缓存 |
| `GetLatestBattery() const` | `std::optional<BatteryStatus>` | 读取最近电池缓存 |
| `SubscribeEvent(EventCallback callback)` | `void` | 订阅 PMU 事件；无回调时传 `{}` |
| `UnsubscribeEvent()` | `void` | 停止 PMU 事件订阅，保留缓存 |
| `GetLatestEvent() const` | `std::optional<PowerEvent>` | 读取最近一条 PMU 事件缓存 |
| `SetPowerRail(PowerRail rail, bool on, PowerControlOptions options = {})` | `PowerControlResult` | 开关指定电源轨 |
| `SetPowerLight(PowerLight light, bool on, PowerControlOptions options = {})` | `PowerControlResult` | 开关指定灯光 |
| `SetPowerFanSpeed(PowerFan fan, int percent, PowerControlOptions options = {})` | `PowerControlResult` | 设置风扇速度，percent 范围 0–100 |
| `SwitchBatteryPack(BatteryPack pack, PowerControlOptions options = {})` | `PowerControlResult` | 请求选择电池包，实际状态检查 pack1_mos_on / pack2_mos_on |
| `RequestPowerSleep(PowerControlOptions options = {})` | `PowerControlResult` | 请求约 10 秒后休眠，要求稳定 passive 模式 |
| `ClearPowerFaults(PowerControlOptions options = {})` | `PowerControlResult` | 清除当前电源故障 |
| `QueryPowerVersion(PowerControlOptions options = {})` | `PowerControlResult` | 查询 PMU 固件版本 |

### 回调类型

| 类型别名 | 定义 |
| --- | --- |
| `SummaryCallback` | `std::function<void(const PowerSummary &)>` |
| `StatusCallback` | `std::function<void(const PowerStatus &)>` |
| `BatteryCallback` | `std::function<void(const BatteryStatus &)>` |
| `EventCallback` | `std::function<void(const PowerEvent &)>` |

### 辅助函数

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ToString(BatteryPowerState value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PowerHealthLevel value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PowerEventSeverity value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PowerEventType value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(PowerControlResultCode value)` | `const char *` | 将枚举转换为显示字符串 |

## 结构体

### BatteryStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 电池数据是否有效 |
| `stale` | `bool` | 数据是否过期 |
| `present` | `bool` | 电池包是否接入 |
| `pack_index` | `std::int32_t` | 电池包编号 |
| `soc_percent` | `double` | 电池剩余电量，% |
| `voltage_v` | `double` | 电池电压，V |
| `current_a` | `double` | 电池电流，A |
| `sample_time_ns` | `std::int64_t` | 数据采样时间，ns |
| `sequence` | `std::int64_t` | 消息序号 |
| `message` | `std::string` | 可读状态或错误说明 |
| `remaining_capacity_mah` | `double` | BMS 剩余容量估计，mAh，仅供诊断 |
| `power_state` | `BatteryPowerState` | 归一化整机充放电状态 |

### PowerControlOptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `timeout_ms` | `int` | 等待回复超时，默认 1000 ms |
| `force` | `bool` | 在 PMU 允许时请求绕过软联锁，不能绕过休眠的 passive 模式要求 |
| `reason` | `std::string` | 操作原因，供目标端记录 |
| `requester` | `std::string` | 请求方标识；留空时使用 high_level_sdk |

### PowerControlResult

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 是否成功获得有效回复；具体业务结果还需检查对应字段 |
| `accepted` | `bool` | 目标端是否接受请求 |
| `result_code` | `PowerControlResultCode` | 对应接口的结构化结果码 |
| `result_message` | `std::string` | 可读结果或错误说明 |
| `version` | `std::string` | QueryPowerVersion 成功时返回的固件版本 |
| `status_refreshed` | `bool` | 操作后是否已重新发布电源状态 |
| `handled_at_ns` | `std::int64_t` | 请求处理时间，ns |
| `request_id` | `std::string` | 请求标识 |

### PowerEvent

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `send_time_ns` | `std::int64_t` | 消息发送时间，ns |
| `event_id` | `std::string` | 事件标识 |
| `sequence` | `std::int64_t` | 消息序号 |
| `severity` | `PowerEventSeverity` | 电源事件级别 |
| `event_type` | `PowerEventType` | 电源事件类型 |
| `message` | `std::string` | 可读状态或错误说明 |
| `event_time_ns` | `std::int64_t` | 事件发生时间，ns |
| `pack_index` | `std::int32_t` | 电池包编号 |
| `fault_name` | `std::string` | 故障名称 |
| `fault_description` | `std::string` | 故障描述 |

### PowerStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `send_time_ns` | `std::int64_t` | 消息发送时间，ns |
| `sample_time_ns` | `std::int64_t` | 数据采样时间，ns |
| `sequence` | `std::int64_t` | 消息序号 |
| `stale` | `bool` | 数据是否过期 |
| `firmware_version` | `std::string` | PMU 固件版本 |
| `scram_active` | `bool` | 急停是否激活 |
| `debug_enabled` | `bool` | 是否开启调试 |
| `pack1_connected` | `bool` | 电池包 1 是否接入 |
| `pack2_connected` | `bool` | 电池包 2 是否接入 |
| `connected_pack_count` | `std::int32_t` | 已接入电池包数量 |
| `pack1_mos_on` | `bool` | 电池包 1 MOS 是否导通 |
| `pack2_mos_on` | `bool` | 电池包 2 MOS 是否导通 |
| `motor_soft_on` | `bool` | 电机软启动电源状态 |
| `motor_hv_on` | `bool` | 电机高压电源状态 |
| `external_48v_on` | `bool` | 外部 48 V 电源状态 |
| `light1_on` | `bool` | 灯光 1 状态 |
| `light2_on` | `bool` | 灯光 2 状态 |
| `fault_active` | `bool` | 是否存在活动故障 |
| `fault_name` | `std::string` | 故障名称 |
| `fault_description` | `std::string` | 故障描述 |
| `fault_num` | `std::int32_t` | 故障数量 |
| `fault_detail_name` | `std::vector<std::string>` | 各故障的名称数组 |
| `fault_detail_description` | `std::vector<std::string>` | 各故障的描述数组 |
| `motor_current_a` | `double` | 电机母线电流，A |
| `motor_voltage_v` | `double` | 电机母线电压，V |
| `bat1_5v_v` | `double` | 电池包 1 的 5 V 电压测量值，V |
| `bat1_48v_v` | `double` | 电池包 1 的 48 V 电压测量值，V |
| `bat2_5v_v` | `double` | 电池包 2 的 5 V 电压测量值，V |
| `bat2_48v_v` | `double` | 电池包 2 的 48 V 电压测量值，V |
| `fan_num` | `std::int32_t` | 风扇数量 |
| `fan_rpm` | `std::vector<std::int32_t>` | 各风扇转速，rpm |

### PowerSummary

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `send_time_ns` | `std::int64_t` | 消息发送时间，ns |
| `sample_time_ns` | `std::int64_t` | 数据采样时间，ns |
| `sequence` | `std::int64_t` | 消息序号 |
| `online` | `bool` | PMU 是否在线 |
| `stale` | `bool` | 数据是否过期 |
| `health_level` | `PowerHealthLevel` | 电源综合健康状态 |
| `work_allowed` | `bool` | 是否允许工作 |
| `motion_pause_required` | `bool` | 是否要求暂停运动 |
| `scram_active` | `bool` | 急停是否激活 |
| `fault_active` | `bool` | 是否存在活动故障 |
| `fault_summary` | `std::string` | 电源故障摘要 |
| `pack1_connected` | `bool` | 电池包 1 是否接入 |
| `pack2_connected` | `bool` | 电池包 2 是否接入 |
| `connected_pack_count` | `std::int32_t` | 已接入电池包数量 |
| `min_soc_percent` | `double` | 已接入电池包中的最大有限 SOC 值，%；字段名为历史命名，以 soc_valid 判断有效性 |
| `min_cell_voltage_v` | `double` | 最低单体电压，V；结合 cell_voltage_valid 使用 |
| `max_temperature_c` | `double` | 最高温度，°C；结合 temperature_valid 使用 |
| `soc_valid` | `bool` | SOC 数据是否有效 |
| `cell_voltage_valid` | `bool` | 单体电压数据是否有效 |
| `temperature_valid` | `bool` | 温度数据是否有效 |
| `soc_warn` | `bool` | 是否触发低电量预警 |
| `soc_critical` | `bool` | 是否触发严重低电量条件 |
| `cell_voltage_warn` | `bool` | 是否触发低单体电压预警 |
| `cell_voltage_critical` | `bool` | 是否触发严重低单体电压条件 |
| `temperature_high` | `bool` | 是否触发高温预警 |
| `over_temperature` | `bool` | 是否触发过温条件 |

## 枚举

### BatteryPowerState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Charging` | `1` | 正在充电 |
| `Discharging` | `2` | 正在放电 |
| `NotCharging` | `3` | 当前未充电也未放电 |
| `Full` | `4` | 已充满 |

### PowerHealthLevel

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Ok` | `1` | 成功 |
| `Warn` | `2` | 警告 |
| `Fault` | `3` | 故障 |
| `Stale` | `4` | 状态过期 |

### PowerEventSeverity

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Info` | `1` | 提示 |
| `Warn` | `2` | 警告 |
| `Error` | `3` | 错误 |
| `Fatal` | `4` | 严重错误 |

### PowerEventType

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `ScramPressed` | `1` | 急停按下 |
| `ScramReleased` | `2` | 急停释放 |
| `FaultRaised` | `3` | 故障产生 |
| `FaultCleared` | `4` | 故障清除 |
| `BatteryConnected` | `5` | 电池接入 |
| `BatteryDisconnected` | `6` | 电池断开 |
| `StatusStale` | `7` | 状态过期 |
| `StatusRecovered` | `8` | 状态恢复 |
| `ConditionRaised` | `9` | 条件触发 |
| `ConditionCleared` | `10` | 条件解除 |

### PowerRail

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Legs` | `1` | 腿部电源轨 |
| `External48V1` | `2` | 外部 48 V 电源轨 1 |
| `External48V2` | `3` | 外部 48 V 电源轨 2 |

### BatteryPack

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Pack1` | `31` | 电池包 1 |
| `Pack2` | `32` | 电池包 2 |

### PowerLight

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `White` | `11` | 探照灯 1 |
| `Infrared` | `12` | 探照灯 2 |

### PowerFan

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Fan1` | `21` | 风扇 1 |
| `Fan2` | `22` | 风扇 2 |
| `Fan3` | `23` | 风扇 3 |
| `Fan4` | `24` | 风扇 4 |
| `Fan5` | `25` | 风扇 5 |
| `Fan6` | `26` | 风扇 6 |

### PowerControlResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `Accepted` | `1` | 请求已受理 |
| `RejectedByMode` | `2` | 当前模式不允许 |
| `RejectedBySafety` | `3` | 安全条件不满足 |
| `InvalidArgument` | `4` | 参数无效 |
| `DeviceNotOpen` | `5` | 设备未打开 |
| `DeviceTimeout` | `6` | 设备应答超时 |
| `DeviceError` | `7` | 设备错误 |
| `Busy` | `8` | 资源忙或控制权已被占用 |
| `UnsupportedOperation` | `9` | 不支持的操作 |
| `InternalError` | `10` | 内部错误 |

<a id="requestpowersleep"></a>

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 订阅与读取 | 先 Subscribe，再 GetLatest；电池使用前检查 ok、present 和 stale |
| 控制结果 | 检查 ok、accepted 和 result_code；错误说明在 result_message |
| 电池切换 | 请求被接受不等于 MOS 已切换，需检查 PowerStatus 的 pack1_mos_on / pack2_mos_on |
| 休眠 | 要求 hardware_interface 稳定 passive 且无组切换，force 不绕过该限制；Accepted 仅表示已发送延迟约 10 秒休眠指令，不代表收到 PMU ACK 或已休眠，不追加状态刷新 |
| 超时 | timeout_ms 只影响等待应答时间，不改变休眠延迟 |
| 硬件影响 | 电源轨、电池切换和风扇设置直接影响硬件，按目标机操作条件使用 |

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/battery.md) | 使用流程与示例命令 |
| [请求休眠](../../examples/power-sleep.md) | 休眠条件与结果判断 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
