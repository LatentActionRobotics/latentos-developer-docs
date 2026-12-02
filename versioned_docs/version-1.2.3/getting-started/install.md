# 安装 SDK

先安装 **SDK Runtime**，再安装 **C++ SDK**。C++ 库、Python 和 ROS 包统一安装到 C++ SDK 前缀；是否包含 Python 及 ROS 由交付选项决定。

交付物通常是两个目录，每个目录中包含 `latentos-<组件>-<ver>-<arch>.tar.gz` 和 `activate.sh`。`--prefix` 安装前缀可选，脚本已默认前缀 `/data/latentos`。需要写入 `/data` 时使用 `sudo`。

| 组件 | 默认安装前缀 |
| --- | --- |
| SDK Runtime | `/data/latentos/sdk_runtime` |
| C++ SDK | `/data/latentos/sdk_cpp` |

以下 `<ver>`、`<arch>` 替换为交付文件名；SDK 和 Runtime 使用同一次交付验证的组合。

```bash
cd sdk_runtime
sudo ./activate.sh latentos-sdk_runtime-<ver>-<arch>.tar.gz
cd ../latentos_sdk_cpp
sudo ./activate.sh latentos-sdk_cpp-<ver>-<arch>.tar.gz
```

`activate.sh` 常用参数：

| activate.sh 参数 | 必选 | 作用 |
| --- | --- | --- |
| `<archive>` | 是 | 要安装的压缩包 |
| `--prefix` | 否 | 安装到哪个目录 |
| `--force` | 否 | 重新安装/覆盖已存在的版本 |
| `--skip-system-check` | 否 | 跳过系统依赖检查；通常应先解决缺失依赖 |

安装后的布局：

| 内容 | 默认位置 |
| --- | --- |
| C++ 头文件 | `/data/latentos/sdk_cpp/include/latentos/sdk` |
| C++ 动态库 | `/data/latentos/sdk_cpp/lib` 或 `lib64` |
| CMake package | `/data/latentos/sdk_cpp/lib/cmake`（以交付布局为准） |
| Python 包 | `/data/latentos/sdk_cpp/python/site-packages` |
| Python wheels | `/data/latentos/sdk_cpp/share/latentos_sdk/wheels` |
| ROS 环境入口 | `/data/latentos/sdk_cpp/setup-ros.bash` |

前缀通常指向已启用版本，可用 `readlink -f /data/latentos/sdk_cpp` 和 `readlink -f /data/latentos/sdk_runtime` 查看实际目录。

## 环境变量

路径若使用默认前缀，按语言设置：

### C++

```bash
export CMAKE_PREFIX_PATH="/data/latentos/sdk_cpp:/data/latentos/sdk_runtime:/data/latentos/sdk_runtime/third_party${CMAKE_PREFIX_PATH:+:$CMAKE_PREFIX_PATH}"
```

### Python

```bash
export PYTHONPATH="/data/latentos/sdk_cpp/python/site-packages${PYTHONPATH:+:$PYTHONPATH}"
python3 -c 'from latentos_sdk import Session'
```

也可以从交付的 wheel 目录安装到当前 Python 环境，详见 [Python 工程接入](../integrate/python.md)。wheel 仍依赖配套的 C++ SDK 与 Runtime 动态库。

### ROS 2

在已准备好的匹配 ROS 环境中加载统一入口：

```bash
source /data/latentos/sdk_cpp/setup-ros.bash
ros2 pkg prefix latentos_ros_driver
```

入口负责加载匹配 ROS 环境、C++ SDK、Runtime 和 ROS 消息包。找不到入口时，先确认交付是否启用了 ROS。完整流程见 [ROS 2 接入](../integrate/ros2.md)。

继续[连接机器人](./connect.md)。
