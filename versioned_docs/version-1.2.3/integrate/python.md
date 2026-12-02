# Python 工程接入

Python 复用 C++ SDK 的通信和业务逻辑。原独立 Python SDK 已弃用；新项目统一导入 `latentos_sdk`。

使用安装前缀中的包：

```bash
export PYTHONPATH="/data/latentos/sdk_cpp/python/site-packages${PYTHONPATH:+:$PYTHONPATH}"
export LD_LIBRARY_PATH="/data/latentos/sdk_cpp/lib:/data/latentos/sdk_runtime/lib:/data/latentos/sdk_runtime/third_party/lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
python3 -c 'from latentos_sdk import Session'
```

也可以在所需 Python 环境中安装交付 wheel：

```bash
python3 -m pip install --no-index \
  --find-links=/data/latentos/sdk_cpp/share/latentos_sdk/wheels latentos-sdk
```

pip 会选择兼容 wheel，安装后无需设置 SDK 的 `PYTHONPATH`，但仍需要 C++ SDK、Runtime 动态库及其搜索路径。

注意：只有实际交付的模块才能导入。

## 最小程序

配置 `config/client.yaml`，然后在工程根目录执行 `python3 main.py`：

```python
from latentos_sdk import Session, SdkOptions
from latentos_sdk.telemetry import TelemetryClient
import time

# 此例要求交付包含 telemetry，且机端正在发布 IMU。
with Session(SdkOptions(client_config_path="config/client.yaml")) as session:
    telemetry = TelemetryClient(session)
    telemetry.subscribe_imu()
    deadline = time.monotonic() + 5
    while time.monotonic() < deadline:
        sample = telemetry.get_latest_imu()
        if sample is not None:
            print(sample)
            break
        time.sleep(0.05)
    else:
        raise TimeoutError("5 秒内未收到 IMU 数据")
```

Python 方法使用 snake_case，数据字段及单位与 C++ 对应。具体功能见[功能指南](../examples/index.md)，模块和方法查找见[Python API 索引](../api/python.md)。

## 与 ROS Python 的区别

原生 Python 直接通过绑定连接机器人；ROS Python 使用 `rclpy` 与驱动通信，不需要安装原生 Python 绑定。ROS 使用流程见[ROS 2 接入](./ros2.md)。
