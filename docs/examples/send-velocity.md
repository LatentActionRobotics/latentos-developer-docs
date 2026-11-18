# 发送速度

关闭遥控速度与速度平滑后，申请速度控制权，约 10Hz 发 10 帧 SE2 速度，结束时释放控制权。一般先切到 `locomotion`。参数为 `x` `y` `yaw`。示例自身完成申请和释放。

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs groupId="sdk-lang">
  <TabItem value="cpp" label="C++" default>


```bash
./build/examples/send_velocity 0.1 0 0 --client-config "$CLIENT"
./build/examples/send_velocity 0 0 0.2 --client-config "$CLIENT"
```

```cpp showLineNumbers
latentos::sdk::motion::MotionClient client(session);
client.SetRemoteVelocityControl(false, {});
client.SetVelocitySmoothing(false, {});
auto acquired = client.AcquireControl();
if (acquired) {
  client.SendVelocity(0.1, 0.0, 0.0);
  client.ReleaseControl();
}
```

  </TabItem>

  <TabItem value="python" label="Python">


```bash
python3 examples/python/send_velocity.py 0.1 0 0 --client-config "$CLIENT"
python3 examples/python/send_velocity.py 0 0 0.2 --client-config "$CLIENT"   # 原地左转
```

```python showLineNumbers
from latentos_sdk import Client

client = Client(client_config_path=client_config)
try:
    client.set_remote_velocity_control(False)
    client.set_velocity_smoothing(False)
    acquired = client.acquire_control()
    if acquired:
        client.send_velocity(0.1, 0.0, 0.0)
        client.release_control()
finally:
    client.close()
```

  </TabItem>
</Tabs>

典型上电后再发速度：

```bash
python3 examples/python/switch_group.py passive --client-config "$CLIENT"
python3 examples/python/switch_group.py stand --client-config "$CLIENT"
python3 examples/python/switch_group.py locomotion default --client-config "$CLIENT"
python3 examples/python/send_velocity.py 0.1 0 0 --client-config "$CLIENT"
```
