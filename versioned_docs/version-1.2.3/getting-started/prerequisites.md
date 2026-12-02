# 前置条件

在使用 SDK 前请确认开发机和目标机已经具备以下条件。

## 机器人与网络

- 已知机器人的 IP 地址（本机仿真可用 `127.0.0.1`）
- 开发机与机器人网络互通，开发机可以 `ping` 到目标机
- 目标机已安装配套版本的 LatentOS 中间件，并且已经正常启动
- SDK、Runtime 与目标机中间件采用交付说明中验证过的版本组合

## 开发环境

| 方式 | 要求 |
| --- | --- |
| C++ | CMake 3.20+、C++20 编译器；编译示例建议 GCC / G++ 13+ |
| Python | Python 3.8 或更高的 3.x 版本；同时安装配套的 C++ SDK 和 Runtime |
| ROS 2 | 与交付包匹配的 ROS 2 版本；同时安装配套的 C++ SDK 和 Runtime |

### ROS 2 环境如何选择

使用与你的机器和 ROS 环境对应的交付包。常见配套组合如下，实际支持范围以交付说明为准：

| 运行机器 | 操作系统 | ROS 2 版本 |
| --- | --- | --- |
| x86 机器 | Ubuntu 22.04 | Humble |
| x86 机器 | Ubuntu 24.04 | Jazzy |
| ARM64 机器 | Ubuntu 22.04 | Humble |
| ARM64 机器 | Ubuntu 24.04 | Jazzy |

后续命令以 Jazzy 为例；使用 Humble 时，应加载对应的 Humble 环境。

## 需要的交付物

- SDK Runtime。
- 统一 LatentOS SDK 包：基础为 C++，Python 绑定与 ROS 包按交付选项包含。
- `latentos_sdk_example` 示例包。

继续[安装 SDK](./install.md)。
