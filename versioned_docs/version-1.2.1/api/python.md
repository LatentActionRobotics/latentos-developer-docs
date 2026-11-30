# Python API 索引

:::info[SDK 版本适用说明]

本页按 SDK 1.2.1 列出接口。SDK 1.2.2 起移除 `acquire_control` / `release_control` 和租约机制；SDK 1.2.3 起再移除 `query_control_authority` 及相关控制权类型。模块 Client 与统一 Client 均适用。`send_velocity` 保留，新版关闭遥控速度输入后直接周期发送，无需获取或释放控制权。详见[版本差异](../examples/control-authority.md)。

:::

Python 模块、字段与单位复用 C++；以下按类列出接口、参数、返回类型和用途。环境和生命周期见[Python 工程接入](../integrate/python.md)。未交付模块不可导入。

`latentos_sdk` 导出 Session、SdkOptions；模块 Client 通过相应子模块导入。完整模块交付还提供统一 Client。以下索引之外的结果类型和枚举可查安装包内 `.pyi`，功能示例见[功能指南](../examples/index.md)。

接口参数保留类型和默认值，省略方法调用时无需填写的 `self`。`Optional[T]` 或 `T | None` 表示可以是 T 类型的值，也可以是 None。

## latentos_sdk.core

### Session

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `Session(options: SdkOptions \| None = None, *, client_config_path: str = "")` | — | 创建连接会话；可通过 options 或 client_config_path 指定配置 |

### DeviceClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `DeviceClient(session: Session, options: DeviceOptions \| None = None)` | — | 使用共享 Session 创建客户端 |
| `query_device_info(timeout_ms: int = 1000)` | `DeviceQueryResult` | 查询设备身份、型号和软硬件版本 |


## latentos_sdk.status

### StatusClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `StatusClient(session: Session, options: Optional[StatusOptions] = None)` | — | 使用共享 Session 创建客户端 |
| `query_status(timeout_ms: int = 1000)` | `QueryResult` | 主动查询完整健康状态与故障列表，不更新订阅缓存 |
| `subscribe_status()` | `None` | 开始状态订阅 |
| `unsubscribe_status()` | `None` | 停止状态订阅，保留最后缓存 |
| `get_latest_status()` | `Optional[CachedStatus]` | 读取本地状态缓存，不发网络请求 |
| `subscribe_events()` | `None` | 开始故障提示事件订阅，不回放已有活动故障 |
| `unsubscribe_events()` | `None` | 停止事件订阅，保留未读取队列 |
| `drain_events()` | `EventBatch` | 取走当前提示事件队列 |


## latentos_sdk.motion

### MotionClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `MotionClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `switch_group(target_group: str, policy: str = "", options: Optional[CommandOptions] = None)` | `CommandResult` | 切换运动组；无策略的组传空 policy，需要策略的组必须传策略名 |
| `switch_current_policy(policy: str, options: Optional[CommandOptions] = None)` | `CommandResult` | 在当前支持策略的运动组内切换策略 |
| `query_motion_control_state(options: Optional[QueryOptions] = None)` | `MotionControlState` | 查询当前组、目标组与切换状态 |
| `query_policy_snapshot(options: Optional[QueryOptions] = None)` | `PolicySnapshot` | 查询 MC 内存中的策略快照 |
| `query_policy_operation(operation_id: str, options: Optional[CommandOptions] = None)` | `CommandResult` | 按 operation_id 查询异步策略操作 |
| `is_velocity_smoothing(timeout_ms: int = 1000)` | `bool` | 查询速度平滑开关；false 为关闭，查询失败抛出异常 |
| `set_velocity_smoothing(enabled: bool, options: Optional[CommandOptions] = None)` | `CommandResult` | 设置速度平滑开关 |
| `set_remote_velocity_control(enabled: bool, options: Optional[CommandOptions] = None, remote: int = 2)` | `CommandResult` | 设置遥控速度输入；remote 为 1=SBUS、2=F710、3=两者 |
| `query_control_authority(timeout_ms: int = 1000)` | `ControlAuthorityResult` | 查询速度控制来源与租约 |
| `acquire_control(options: Optional[ControlAuthorityOptions] = None)` | `ControlAuthorityResult` | 申请速度控制权，SDK 自动续租 |
| `release_control(options: Optional[ControlAuthorityOptions] = None)` | `ControlAuthorityResult` | 释放当前客户端持有的速度控制权 |
| `send_velocity(x: float, y: float, yaw: float)` | `None` | 发送一帧速度；x/y 为 m/s，yaw 为 rad/s，须先取得控制权并持续发送 |
| `velocity_candidate_topic()` | `str` | 读取 SDK 速度发布 Topic 元数据，不能修改发送目标 |

### ControlAuthorityClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ControlAuthorityClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `query_control_authority(timeout_ms: int = 1000)` | `ControlAuthorityResult` | 查询速度控制来源与租约 |
| `acquire_control(options: Optional[ControlAuthorityOptions] = None)` | `ControlAuthorityResult` | 申请速度控制权，SDK 自动续租 |
| `release_control(options: Optional[ControlAuthorityOptions] = None)` | `ControlAuthorityResult` | 释放当前客户端持有的速度控制权 |
| `send_velocity(x: float, y: float, yaw: float)` | `None` | 发送一帧速度；x/y 为 m/s，yaw 为 rad/s，须先取得控制权并持续发送 |


## latentos_sdk.telemetry

### TelemetryClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `TelemetryClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `subscribe_imu(callback: Optional[Callable[[ImuState], None]] = None)` | `None` | 订阅 IMU；callback=None 时仅更新缓存 |
| `get_latest_imu()` | `ImuState \| None` | 读取最近 IMU 缓存，首帧前为空 |
| `subscribe_gnss(callback: Optional[Callable[[GnssState], None]] = None)` | `None` | 订阅 GNSS；callback=None 时仅更新缓存 |
| `get_latest_gnss()` | `GnssState \| None` | 读取最近 GNSS 缓存，首帧前为空 |


## latentos_sdk.power

### PowerClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `PowerClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `subscribe_summary(callback: Optional[Callable[[PowerSummary], None]] = None)` | `None` | 订阅 PMU 摘要；callback=None 时仅更新缓存 |
| `get_latest_summary()` | `PowerSummary \| None` | 读取最近 PMU 摘要缓存 |
| `subscribe_status(callback: Optional[Callable[[PowerStatus], None]] = None)` | `None` | 订阅 PMU 详细状态；callback=None 时仅更新缓存 |
| `get_latest_status()` | `PowerStatus \| None` | 读取最近 PMU 详细状态缓存 |
| `subscribe_battery(callback: Optional[Callable[[BatteryStatus], None]] = None)` | `None` | 订阅电池状态；callback=None 时仅更新缓存 |
| `get_latest_battery()` | `BatteryStatus \| None` | 读取最近电池缓存 |
| `subscribe_event(callback: Optional[Callable[[PowerEvent], None]] = None)` | `None` | 订阅 PMU 事件；callback=None 时仅更新缓存 |
| `get_latest_event()` | `PowerEvent \| None` | 读取最近一条 PMU 事件缓存 |
| `set_power_rail(rail: PowerRail, on: bool, options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 开关指定电源轨 |
| `set_power_light(light: PowerLight, on: bool, options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 开关指定灯光 |
| `set_power_fan_speed(fan: PowerFan, percent: int, options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 设置风扇速度，percent 范围 0–100 |
| `switch_battery_pack(pack: BatteryPack, options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 请求选择电池包，实际状态检查 pack1_mos_on / pack2_mos_on |
| `request_power_sleep(options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 请求约 10 秒后休眠，要求稳定 passive 模式 |
| `clear_power_faults(options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 清除当前电源故障 |
| `query_power_version(options: Optional[PowerControlOptions] = None)` | `PowerControlResult` | 查询 PMU 固件版本 |


## latentos_sdk.camera

### CameraClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `CameraClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `query_capabilities(camera_id: str = '', force_refresh: bool = False, timeout_ms: int = 1000)` | `CameraCapabilities` | 查询相机能力；camera_id 为空表示全部相机 |
| `set_control(camera_id: str, feature: CameraFeature, value: int)` | `int` | 异步设置控件，返回用于匹配回执的 seq |
| `subscribe_control_status(callback: Optional[Callable[[CameraControlStatus], None]] = None)` | `None` | 订阅控件设置回执；callback=None 时仅更新缓存 |
| `get_latest_control_status()` | `CameraControlStatus \| None` | 读取最近控件设置回执 |
| `send_stream_command(camera_id: str, operation: CameraOperation, rtsp_ip: str = '')` | `int` | 异步启动、停止或重启推流，返回 seq |
| `subscribe_stream_status(callback: Optional[Callable[[CameraStreamStatus], None]] = None)` | `None` | 订阅推流回执；callback=None 时仅更新缓存 |
| `get_latest_stream_status()` | `CameraStreamStatus \| None` | 读取最近推流回执 |
| `set_stream_params(camera_id: str, width: int, height: int, fps: int, bitrate_kbps: int)` | `int` | 异步设置流参数；参数为 0 表示保留当前值，返回 seq |
| `subscribe_stream_params_status(callback: Optional[Callable[[CameraStreamParamsStatus], None]] = None)` | `None` | 订阅流参数回执；callback=None 时仅更新缓存 |
| `get_latest_stream_params_status()` | `CameraStreamParamsStatus \| None` | 读取最近流参数回执 |


## latentos_sdk.low_level

### LowLevelClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `LowLevelClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `subscribe_joint_state(callback: Optional[Callable[[JointState], None]] = None)` | `None` | 订阅关节状态；callback=None 时仅更新缓存 |
| `get_latest_joint_state()` | `JointState \| None` | 读取最近关节状态缓存，首帧前为空 |
| `send_joint_command(command: JointCommand)` | `None` | 发布一帧直接 MIT 关节命令，不经过运动控制仲裁，无执行回执 |


## latentos_sdk.nav

### NavClient

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `NavClient(session: Session)` | — | 使用共享 Session 创建客户端 |
| `advertise_point_cloud_stream(ip: str, port: int, enabled: bool = True)` | `None` | 广播点云流地址及启用状态，建议约 1 Hz 周期调用 |


## 数据字段参考

Python 返回对象的字段名称和含义与对应 C++ 类型一致。各类型已在以下页面按字段逐项列出：

| 模块 | 字段表 |
| --- | --- |
| core | [连接配置](./cpp/core.md#sdkoptions)、[设备信息](./cpp/device-info.md)、[整机状态](./cpp/robot-status.md) |
| motion | [命令、状态及策略快照](./cpp/motion.md#commandoptions)、[速度控制权](./cpp/control-authority.md) |
| telemetry | [IMU 与 GNSS](./cpp/telemetry.md#imustate) |
| power | [电池、电源状态及控制结果](./cpp/power.md#batterystatus) |
| camera | [相机能力与异步状态](./cpp/camera.md#cameracapabilities) |
| low_level | [关节状态与命令](./cpp/low-level.md#jointstate) |

Python 中可选字段使用 None 表示无值；枚举值从对应 Python 模块导入。
