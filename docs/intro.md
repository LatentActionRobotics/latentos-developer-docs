# LatentOS SDK

LatentOS SDK 用于连接已运行的机器人或本机仿真，读取整机状态，并获取运动、传感器、电源、相机和关节等能力。

SDK 提供 C++、Python 和 ROS 2 三种使用方式。Python 是 C++ 的原生绑定；ROS 2 驱动调用 C++ SDK，并通过 Topic 和 Service 向 ROS 程序提供接口。原独立 `latentos_sdk_python` 已弃用。

|     | 适用场景 | 依赖 |
| --- | --- | --- |
| C++ | 直接开发原生应用 | C++ SDK、Runtime |
| Python | 脚本、调试与原生 Python 应用 | Python 绑定、C++ SDK、Runtime |
| ROS 2 | ROS C++、ROS Python 或 ROS 命令行应用 | 驱动端需要 C++ SDK、Runtime 和 ROS 包；<br />ROS 客户端需要 ROS 环境和消息包 |

## 从哪里开始

- 第一次使用：按[前置条件](./getting-started/prerequisites.md)、[安装 SDK](./getting-started/install.md)、[连接机器人](./getting-started/connect.md)、[运行第一个示例](./getting-started/first-example.md)依次操作。
- 接入自己的工程：阅读[开发指南](./integrate/index.md)，选择 C++、Python 或 ROS 2。
- 实现具体功能：从[功能指南](./examples/index.md)选择任务。
- 查询签名和字段：查看 [C++ API 参考](./api/cpp/index.md)、[Python API 索引](./api/python.md)或 [ROS 2 接口参考](./api/ros2.md)。
- 运行失败：查看[故障排查](./faq.md)。旧项目升级见[版本与迁移](./migration.md)。

## 能力与模块

| 模块 | 能力 |
| --- | --- |
| core | 连接会话、设备信息、整机健康与故障 |
| motion | 运动组 / 策略切换、策略快照、速度发送与遥控速度输入设置 |
| telemetry | IMU / GNSS 数据 |
| power | 电池和 PMU 状态、电源控制、电池切换与休眠 |
| camera | 相机能力查询、控件、推流和流参数 |
| low_level | 关节状态与直接关节命令 |
| nav | 点云流端点广播 |

各入口的可用能力取决于交付模块；实际硬件能力和服务还取决于目标机器。
