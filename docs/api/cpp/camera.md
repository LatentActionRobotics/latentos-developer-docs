---
sidebar_label: 相机控制（Camera）
---

# Camera API

## 模块信息

| 项目 | 内容 |
| --- | --- |
| 所属模块 | `camera` |
| 客户端头文件 | `<latentos/sdk/camera/camera_client.h>` |
| 数据与辅助头文件 | `<latentos/sdk/camera/capabilities.h>`<br />`<latentos/sdk/camera/status.h>`<br />`<latentos/sdk/camera/codes.h>` |
| 客户端命名空间 | `latentos::sdk::camera` |
| 类 | `latentos::sdk::camera::CameraClient` |
| 数据类型命名空间 | `latentos::sdk` |
| CMake package | `latentos_sdk_camera` |
| 链接 target | `latentos::sdk_camera` |

## 公开接口

参数默认值直接标在接口声明中；没有默认值的参数需要显式传入。

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `CameraClient(core::Session &session)` | — | 使用共享 Session 构造客户端 |
| `QueryCapabilities(std::string camera_id = "", bool force_refresh = false, int timeout_ms = 1000)` | `CameraCapabilities` | 查询相机能力；camera_id 为空表示全部相机 |
| `SetControl(std::string camera_id, CameraFeature feature, std::int64_t value)` | `std::int64_t` | 异步设置控件，返回用于匹配回执的 seq |
| `SubscribeControlStatus(ControlStatusCallback callback)` | `void` | 订阅控件设置回执；无回调时传 `{}` |
| `UnsubscribeControlStatus()` | `void` | 停止控件回执订阅，保留缓存 |
| `GetLatestControlStatus() const` | `std::optional<CameraControlStatus>` | 读取最近控件设置回执 |
| `SendStreamCommand(std::string camera_id, CameraOperation operation, std::string rtsp_ip = "")` | `std::int64_t` | 异步启动、停止或重启推流，返回 seq |
| `SubscribeStreamStatus(StreamStatusCallback callback)` | `void` | 订阅推流回执；无回调时传 `{}` |
| `UnsubscribeStreamStatus()` | `void` | 停止推流回执订阅，保留缓存 |
| `GetLatestStreamStatus() const` | `std::optional<CameraStreamStatus>` | 读取最近推流回执 |
| `SetStreamParams(std::string camera_id, std::int32_t width, std::int32_t height, std::int32_t fps, std::int32_t bitrate_kbps)` | `std::int64_t` | 异步设置流参数；参数为 0 表示保留当前值，返回 seq |
| `SubscribeStreamParamsStatus(StreamParamsStatusCallback callback)` | `void` | 订阅流参数回执；无回调时传 `{}` |
| `UnsubscribeStreamParamsStatus()` | `void` | 停止流参数回执订阅，保留缓存 |
| `GetLatestStreamParamsStatus() const` | `std::optional<CameraStreamParamsStatus>` | 读取最近流参数回执 |

### 回调类型

| 类型别名 | 定义 |
| --- | --- |
| `ControlStatusCallback` | `std::function<void(const CameraControlStatus &)>` |
| `StreamStatusCallback` | `std::function<void(const CameraStreamStatus &)>` |
| `StreamParamsStatusCallback` | `std::function<void(const CameraStreamParamsStatus &)>` |

### 辅助函数

| 接口与参数 | 返回类型 | 说明 |
| --- | --- | --- |
| `ToString(CameraFeature value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraPixelFormat value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraStreamState value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraOperation value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraCapabilitiesResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraControlResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraStreamResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraStreamParamsResultCode value)` | `const char *` | 将枚举转换为显示字符串 |
| `ToString(CameraControlFlag value)` | `const char *` | 将枚举转换为显示字符串 |
| `CameraHasControlFlag(std::int32_t flags, CameraControlFlag flag)` | `bool` | 检查 flags 位掩码是否包含指定标志 |
| `CameraControlFlagsToString(std::int32_t flags)` | `std::string` | 将控件 flags 位掩码转换为显示字符串 |

## 结构体

### CameraCapabilities

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ok` | `bool` | 能力查询是否成功 |
| `result_code` | `CameraCapabilitiesResultCode` | 对应接口的结构化结果码 |
| `result_message` | `std::string` | 可读结果或错误说明 |
| `seq` | `std::int64_t` | 请求序号，与本次能力查询对应 |
| `cameras` | `std::vector<CameraInfo>` | 查询返回的相机列表 |

### CameraInfo

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | `std::string` | 相机标识，例如 front_0 |
| `frame_id` | `std::string` | 相机坐标系标识 |
| `streaming` | `bool` | 是否正在推流 |
| `current` | `CameraCurrentProfile` | 当前生效的视频流配置 |
| `profiles` | `std::vector<CameraProfile>` | 支持的采集档位 |
| `controls` | `std::vector<CameraControl>` | 支持的可调控件及其范围 |

### CameraProfile

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `format` | `CameraPixelFormat` | 像素格式 |
| `width` | `std::int32_t` | 图像宽度，像素 |
| `height` | `std::int32_t` | 图像高度，像素 |
| `fps` | `std::int32_t` | 帧率，帧/秒 |

### CameraControl

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `feature` | `CameraFeature` | 相机控件类型，见 [CameraFeature](#camerafeature) |
| `min` | `std::int64_t` | 控件允许的最小值 |
| `max` | `std::int64_t` | 控件允许的最大值 |
| `step` | `std::int64_t` | 控件调整步长 |
| `default_value` | `std::int64_t` | 控件默认值 |
| `value` | `std::int64_t` | 控件当前值，无法读取时为 0 |
| `flags` | `std::int32_t` | CameraControlFlag 位掩码 |

### CameraCurrentProfile

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `format` | `CameraPixelFormat` | 像素格式 |
| `width` | `std::int32_t` | 图像宽度，像素 |
| `height` | `std::int32_t` | 图像高度，像素 |
| `fps` | `std::int32_t` | 帧率，帧/秒 |
| `bitrate_kbps` | `std::int64_t` | 视频码率，kbps |

### CameraControlStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `camera_id` | `std::string` | 相机标识 |
| `seq` | `std::int64_t` | 请求序号，用于关联设置请求与状态回执 |
| `ok` | `bool` | 相机设置操作是否成功 |
| `result_code` | `CameraControlResultCode` | 对应接口的结构化结果码 |
| `result_message` | `std::string` | 可读结果或错误说明 |
| `feature` | `CameraFeature` | 相机控件类型，见 [CameraFeature](#camerafeature) |
| `value` | `std::int64_t` | 请求设置的控件值 |
| `effective_value` | `std::int64_t` | 实际生效的控件值 |

### CameraStreamStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `camera_id` | `std::string` | 相机标识 |
| `seq` | `std::int64_t` | 请求序号，用于关联设置请求与状态回执 |
| `ok` | `bool` | 相机设置操作是否成功 |
| `result_code` | `CameraStreamResultCode` | 对应接口的结构化结果码 |
| `result_message` | `std::string` | 可读结果或错误说明 |
| `operation` | `CameraOperation` | 推流操作：Start、Stop 或 Restart |
| `stream_state` | `CameraStreamState` | 视频流运行状态 |
| `enabled` | `bool` | 是否启用推流 |
| `uri` | `std::string` | 视频流地址；成功启动或重启时非空，停止时为空 |

### CameraStreamParamsStatus

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `camera_id` | `std::string` | 相机标识 |
| `seq` | `std::int64_t` | 请求序号，用于关联设置请求与状态回执 |
| `ok` | `bool` | 相机设置操作是否成功 |
| `result_code` | `CameraStreamParamsResultCode` | 对应接口的结构化结果码 |
| `result_message` | `std::string` | 可读结果或错误说明 |
| `width` | `std::int32_t` | 请求宽度，像素；0 表示保留当前值 |
| `height` | `std::int32_t` | 请求高度，像素；0 表示保留当前值 |
| `fps` | `std::int32_t` | 请求帧率，帧/秒；0 表示保留当前值 |
| `bitrate_kbps` | `std::int32_t` | 请求码率，kbps；0 表示保留当前值 |
| `effective_width` | `std::int32_t` | 实际生效宽度，像素 |
| `effective_height` | `std::int32_t` | 实际生效高度，像素 |
| `effective_fps` | `std::int32_t` | 实际生效帧率，帧/秒 |
| `effective_bitrate_kbps` | `std::int64_t` | 实际生效码率，kbps |

## 枚举

### CameraFeature

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Brightness` | `100` | 亮度 |
| `Contrast` | `101` | 对比度 |
| `Saturation` | `102` | 饱和度 |
| `Hue` | `103` | 色相 |
| `Gamma` | `104` | 伽马 |
| `Gain` | `105` | 增益 |
| `Sharpness` | `106` | 锐度 |
| `BacklightCompensation` | `107` | 背光补偿 |
| `PowerLineFrequency` | `108` | 电源频率 / 抗频闪 |
| `WhiteBalanceTemperatureAuto` | `109` | 自动白平衡开关 |
| `WhiteBalanceTemperature` | `110` | 白平衡色温 |
| `ExposureAuto` | `111` | 自动曝光模式 |
| `ExposureAbsolute` | `112` | 曝光值 |
| `FocusAuto` | `113` | 自动对焦开关 |
| `FocusAbsolute` | `114` | 对焦值 |
| `ZoomAbsolute` | `115` | 变焦值 |
| `PanAbsolute` | `116` | 水平转动值 |
| `TiltAbsolute` | `117` | 垂直转动值 |

### CameraPixelFormat

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `None` | `0` | 未推流或无有效格式 |
| `Mjpeg` | `1` | MJPEG 像素格式 |
| `Yuyv` | `2` | YUYV 像素格式 |
| `Nv12` | `3` | NV12 像素格式 |

### CameraStreamState

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Stopped` | `0` | 已停止 |
| `Running` | `1` | 正在运行 |
| `Recovering` | `2` | 正在恢复 |
| `Error` | `3` | 错误 |

### CameraOperation

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Unknown` | `0` | 未知或未设置 |
| `Start` | `1` | 启动推流 |
| `Stop` | `2` | 停止推流 |
| `Restart` | `3` | 重启推流 |

### CameraCapabilitiesResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `DeviceNotReady` | `8` | 相机设备未就绪 |
| `CameraNotFound` | `10` | 未找到相机 |
| `RemoteDisabled` | `11` | 远程相机控制未开启 |
| `InvalidArgument` | `13` | 参数无效 |
| `InternalError` | `14` | 内部错误 |
| `Busy` | `15` | 资源忙或控制权已被占用 |

### CameraControlResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `Unsupported` | `2` | 不支持该控件或操作 |
| `Inactive` | `3` | 控件当前不可用 |
| `ReadOnly` | `4` | 只读 |
| `OutOfRange` | `5` | 请求值超出范围 |
| `Clamped` | `6` | 请求值已限制到有效范围并写入，ok 仍可为 true |
| `IoctlFailed` | `7` | 相机设备控制调用失败 |
| `DeviceNotReady` | `8` | 相机设备未就绪 |
| `NotStreaming` | `9` | 相机未推流 |
| `CameraNotFound` | `10` | 未找到相机 |
| `RemoteDisabled` | `11` | 远程相机控制未开启 |
| `InvalidArgument` | `13` | 参数无效 |
| `InternalError` | `14` | 内部错误 |
| `Busy` | `15` | 资源忙或控制权已被占用 |

### CameraStreamResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `AlreadyInState` | `1` | 已处于请求状态 |
| `CameraNotFound` | `10` | 未找到相机 |
| `RemoteDisabled` | `11` | 远程相机控制未开启 |
| `InvalidArgument` | `13` | 参数无效 |
| `InternalError` | `14` | 内部错误 |
| `Busy` | `15` | 资源忙或控制权已被占用 |
| `StartFailed` | `19` | 启动推流失败 |
| `StopFailed` | `20` | 停止推流失败 |
| `RtspDisabled` | `21` | RTSP 未启用 |
| `InterfaceNotFound` | `22` | 未找到指定网络接口 |

### CameraStreamParamsResultCode

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Ok` | `0` | 成功 |
| `CameraNotFound` | `10` | 未找到相机 |
| `RemoteDisabled` | `11` | 远程相机控制未开启 |
| `RestartFailed` | `12` | 重启视频流失败 |
| `InvalidArgument` | `13` | 参数无效 |
| `InternalError` | `14` | 内部错误 |
| `Busy` | `15` | 资源忙或控制权已被占用 |
| `ProfileUnsupported` | `16` | 不支持的采集档位 |
| `NothingToChange` | `17` | 没有需要修改的参数 |
| `NotStreaming` | `18` | 相机未推流 |

### CameraControlFlag

| 枚举值 | 数值 | 说明 |
| --- | --- | --- |
| `Disabled` | `0x0001` | 控件禁用 |
| `Grabbed` | `0x0002` | 控件被占用 |
| `ReadOnly` | `0x0004` | 只读 |
| `Update` | `0x0008` | 修改后可能影响其他控件 |
| `Inactive` | `0x0010` | 控件当前不可用 |
| `Slider` | `0x0020` | 可作为滑块展示 |
| `WriteOnly` | `0x0040` | 只写 |
| `Volatile` | `0x0080` | 值可能由设备自行变化 |
| `HasPayload` | `0x0100` | 控件携带负载数据 |
| `ExecuteOnWrite` | `0x0200` | 写入时执行动作 |
| `ModifyLayout` | `0x0400` | 修改可能改变数据布局 |
| `DynamicArray` | `0x0800` | 动态数组控件 |

## 使用约定

| 项目 | 约定 |
| --- | --- |
| 能力与取值 | 先查询当前相机能力，控件和采集档位以实际返回值为准 |
| 异步回执 | 设置前订阅对应状态，用相同 camera_id 和 seq 关联回执，检查 ok、result_code 和实际生效值 |
| 流参数 | width、height、fps、bitrate_kbps 传 0 表示保持当前值；应用新参数可能短暂停流后重启 |
| 停止推流 | CameraCurrentProfile.format 为 None 表示未推流；停止后的 uri 为空 |

<a id="能力查询"></a>

## 相关文档

| 文档 | 用途 |
| --- | --- |
| [C++ 工程接入](../../integrate/cpp.md) | 配置和链接 SDK |
| [功能指南](../../examples/camera.md) | 使用流程与示例命令 |
| [C++ 总览](./index.md) | 模块入口与统一 Client 差异 |
