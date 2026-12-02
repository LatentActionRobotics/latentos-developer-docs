# 运行第一个示例

先完成[安装](./install.md)和[连接配置](./connect.md)。这里使用只读的设备信息查询，不要求机器人运动。

## C++

在示例包根目录编译：

```bash
# 编译示例
cd /path/to/latentos_sdk_example
export CMAKE_PREFIX_PATH="/data/latentos/sdk_cpp:/data/latentos/sdk_runtime:/data/latentos/sdk_runtime/third_party"
cmake -S examples/cpp -B build/examples
cmake --build build/examples -j
# 指定连接配置文件
CLIENT="$PWD/config/echo/mode/client.yaml"
# 查询设备信息
./build/examples/query_device_info --client-config "$CLIENT"
```

## Python

先加载[Python 环境](./install.md#python)，然后运行：

```bash
cd /path/to/latentos_sdk_example
CLIENT="$PWD/config/echo/mode/client.yaml"
python3 examples/python/core/query_device_info.py --client-config "$CLIENT"
```

## ROS 2

先按[ROS 2 接入](../integrate/ros2.md)构建示例并启动驱动。在已加载 SDK 与示例环境的终端运行，两种语言任选一种：

```bash
ros2 run latentos_ros_examples_py query_device_info
# 或
ros2 run latentos_ros_examples_cpp query_device_info
```

ROS 示例通过驱动连接机器人，不接收 `--client-config`。

## 如何确认成功

应输出设备 ID、型号、机器人 ID、平台与软硬件版本等字段。序列号和硬件版本允许为空；软件版本不可用时可能仍返回其他信息，但示例以失败状态退出，应检查错误说明。

连接超时见[故障排查](../faq.md)。跑通后可[接入自己的工程](../integrate/index.md)，或选择[具体功能](../examples/index.md)。
