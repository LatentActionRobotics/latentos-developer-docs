# ROS 2 接入

ROS 2 驱动调用 C++ SDK。ROS C++ 和 ROS Python 应用通过 Topic / Service 使用驱动；ROS Python 不依赖原生 Python。

ROS 示例通过已运行的驱动访问机器人，只有驱动需要连接配置 `client.yaml`。ROS Python 示例使用 `rclpy` 和消息包，不需要原生 Python SDK。以下命令适用于已安装到 `/data/latentos/sdk_cpp` 的 ROS SDK；`setup-ros.bash` 会加载匹配的 ROS 环境、C++ SDK、SDK Runtime 和 ROS 消息包。

**构建示例**：在与交付包相同架构、ROS 发行版环境中执行：

```bash
source /opt/ros/jazzy/setup.bash  # 或激活 conda ros 环境
source /data/latentos/sdk_cpp/setup-ros.bash
cd /path/to/latentos_sdk_example

# 与交付模块一致；空字符串代表全部
MODULES=core,motion,telemetry,power,camera,low_level,nav
colcon --log-base build-ros2/log build \
  --base-paths examples/ros2/src \
  --build-base build-ros2/build \
  --install-base build-ros2/install \
  --cmake-args "-DLATENTOS_SDK_MODULES=$MODULES" -DCMAKE_BUILD_TYPE=Release
source build-ros2/install/setup.bash
```

该命令同时构建两种语言的示例，只安装所选模块。更换模块组合时使用新的 build-ros2/install 目录，避免混入之前的可执行文件。示例也可以在另一台装有相同 ROS 版本和消息包的电脑上运行，不需要链接原生 C++ SDK；两台机器的 ROS_DOMAIN_ID 应相同，网络应允许 ROS 通信。

**启动驱动**：在驱动所在机器的新终端执行，先将 [连接配置](../getting-started/connect.md) 中的 `connect.endpoints` 改为目标机器人地址：

```bash
cd /path/to/latentos_sdk_example
source /data/latentos/sdk_cpp/setup-ros.bash
ros2 launch latentos_bringup driver.launch.py \
  client_config_path:="$PWD/config/echo/mode/client.yaml"
```

保持驱动运行，在另一个终端加载 ROS SDK 和示例环境后运行所需示例：

```bash
source /opt/ros/jazzy/setup.bash  # 或激活 conda ros 环境
source /data/latentos/sdk_cpp/setup-ros.bash
source /path/to/latentos_sdk_example/build-ros2/install/setup.bash

# ROS Python
ros2 run latentos_ros_examples_py query_motion_state

# ROS C++
ros2 run latentos_ros_examples_cpp query_motion_state
```

`ros2 run <包名> <示例名>` 启动示例，两种语言任选其一；需要参数时在命令后加 `--ros-args -p 名称:=值`。

## 开发自己的 ROS 节点

驱动默认节点为 `/latentos/latentos_driver`，接口默认前缀为 `/latentos`。使用 `ros2 node list`、`ros2 topic list` 和 `ros2 service list` 检查驱动。

消息为 `latentos_msgs` 自定义类型，依赖包为 `latentos_msgs` 和所用语言的 `rclcpp` / `rclpy`。例如 `ros2 interface show latentos_msgs/msg/Imu` 可查看字段。IMU、GNSS、电池、关节 Topic 使用 best effort；其他电源数据和相机回执使用 reliable。

数据 Topic 的 `header.stamp` 通常是驱动本机接收时间，原始时间字段另行保留，`frame_id` 为空；整机 `status/global` 的 header 是 ROS 发布时间。坐标系按实际安装解释。

同一驱动下的节点共享 SDK 会话与速度控制权。结束速度控制需显式释放，详见[速度控制权](../examples/control-authority.md)。接口名称、服务类型和返回判断见[ROS 2 接口参考](../api/ros2.md)。
