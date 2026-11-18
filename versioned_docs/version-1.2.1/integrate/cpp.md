# C++ 工程接入

C++ SDK 按模块提供 CMake package。下面创建一个只查询设备信息的最小工程；功能代码见[功能指南](../examples/index.md)。

## 工程结构

```text
my_app/
├── CMakeLists.txt
├── config/client.yaml
└── src/main.cc
```

`client.yaml` 采用[连接机器人](../getting-started/connect.md)中的配置。

### CMakeLists.txt

```cmake
cmake_minimum_required(VERSION 3.20)
project(my_app LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
find_package(latentos_sdk_core CONFIG REQUIRED)
add_executable(my_app src/main.cc)
target_link_libraries(my_app PRIVATE latentos::sdk_core)
```

### src/main.cc

```cpp
#include <latentos/sdk/core/session.h>
#include <latentos/sdk/core/device/device_client.h>
#include <exception>
#include <iostream>

int main() {
  try {
    latentos::sdk::SdkOptions options;
    options.client_config_path = "config/client.yaml";
    latentos::sdk::core::Session session(options);
    latentos::sdk::device::DeviceClient device(session);
    const auto result = device.QueryDeviceInfo();
    if (!result) {
      std::cerr << result.message << '\n';
      return 1;
    }
    std::cout << result.info->device_id << '\n';
  } catch (const std::exception& e) {
    std::cerr << e.what() << '\n';
    return 1;
  }
}
```

## 编译与运行

在工程根目录执行：

```bash
cmake -S . -B build \
  -DCMAKE_PREFIX_PATH="/data/latentos/sdk_cpp;/data/latentos/sdk_runtime;/data/latentos/sdk_runtime/third_party"
cmake --build build -j
export LD_LIBRARY_PATH="/data/latentos/sdk_cpp/lib:/data/latentos/sdk_runtime/lib:/data/latentos/sdk_runtime/third_party/lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
./build/my_app
```

若交付使用 `lib64`，将搜索路径改为实际目录。部署应用时也可按项目安装布局配置 RPATH。

## 按需链接模块

例如运动模块使用 `find_package(latentos_sdk_motion CONFIG REQUIRED)`，链接 `latentos::sdk_motion`；模块 target 自动引入 core。项目实际依赖的模块使用 `REQUIRED`；示例包为了支持裁剪交付，对可选模块使用 `QUIET` 并跳过未安装模块。

只有完整模块交付才提供聚合 `latentos_sdk` / `latentos::sdk` 和统一 `Client`。入口和生命周期见[会话与 Client](./session.md)，接口清单见[C++ API 参考](../api/cpp/index.md)。
