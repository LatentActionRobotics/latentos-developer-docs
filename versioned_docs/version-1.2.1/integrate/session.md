# 会话与 Client


一个进程通常创建一个 `core::Session`，再把它共享给需要的模块 Client。YAML 路径不能为空，且 Session 的生命周期必须覆盖各模块 Client。

```cpp showLineNumbers
#include <latentos/sdk/core/session.h>
#include <latentos/sdk/motion/motion_client.h>
#include <latentos/sdk/power/power_client.h>

#include <utility>

namespace sdk = latentos::sdk;

sdk::SdkOptions options;
options.client_config_path = "config/echo/mode/client.yaml";

sdk::core::Session session(std::move(options));
sdk::motion::MotionClient motion(session);
sdk::power::PowerClient power(session);
```

创建 Session 时可能因配置文件缺失或内容无效而抛出异常，正式应用应在程序入口捕获 `std::exception` 并记录错误。

完整模块交付还提供统一入口：

```cmake
find_package(latentos_sdk CONFIG REQUIRED)
target_link_libraries(my_app PRIVATE latentos::sdk)
```

```cpp showLineNumbers
#include <latentos/sdk/client.h>

latentos::sdk::Client client(std::move(options));
```

统一 `Client` 使用更简洁；模块 Client 不依赖聚合包是否齐全，也是配套示例采用的方式。


## Python

Python 也支持 Session 和模块 Client，裁剪交付使用模块入口：

```python
from latentos_sdk import Session, SdkOptions
from latentos_sdk.telemetry import TelemetryClient

with Session(SdkOptions(client_config_path="config/client.yaml")) as session:
    telemetry = TelemetryClient(session)
    telemetry.subscribe_imu()
    sample = telemetry.get_latest_imu()  # 首帧到达前为 None
```

完整模块交付还提供统一 `Client`。保持 Session 和模块对象在请求、订阅和回调期间存活。模块选择与 C++ 一致，未编译模块不能导入。

## ROS 2

ROS 应用连接驱动提供的接口。Session 由驱动持有，只有驱动需要 `client.yaml`。一个驱动对应一个 SDK 控制客户端，同一驱动下的 ROS 节点共享速度控制租约；节点退出后驱动仍可能继续续租，任务结束应显式释放。

详见[ROS 2 接入](./ros2.md)和[速度控制权](../examples/control-authority.md)。
