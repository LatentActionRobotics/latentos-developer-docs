# 故障排查

## 连不上 / 命令无响应

目标侧必须已经启动，且 `client.yaml` 里 `connect.endpoints` 的 IP/端口可达。

1. 开发机能否 `ping` 通机器人
2. `client.yaml` 中 IP 是否正确
3. TCP `7447` 是否通：

   ```bash
   nc -vz -w 2 <机器人IP> 7447
   ```

4. 目标机是否在监听 7447：

   ```bash
   sudo ss -lntp '( sport = :7447 )'
   ```

5. SDK 与目标机中间件版本是否配套
6. 防火墙是否允许访问 TCP 7447

客户接入时机器人应处于 `customer` 模式，连接地址是 `tls/<机器人IP>:7448`，并在 `client.yaml` 中配置 CA、客户端证书和私钥。

## `switch_group to 'locomotion' requires policy`

`locomotion` / `motion_tracking` 必须带 policy；其它 group 不要传 policy。

## group 切换被拒

对照目标机允许的切换路径。例如 `standby` 通常不能直接切 `locomotion`，需经 `stand`。见 [Group 与 Policy](./examples/groups-and-policies.md)。

## `current group does not support policy switch`

先 `switch_group` 到 `locomotion` / `motion_tracking`，再用 `switch_policy`。

## 命令收到回复但未执行

不要只检查 `ok`。同时查看：

- `accepted` 是否为 true
- `completed` 是否为 true
- `result_code` 和 `message`
- 机器当前是否正在切换 group
- group 和 policy 名称是否存在

## 电池超时

机上当时没有电池数据。确认 hardware interface 是否正在发布电池数据。`get_battery` 默认最多等约 5 秒。

## `import latentos_sdk` 失败

新 Python 来自统一 SDK，不再使用独立 sdk_python 路径。检查当前 Python 版本和交付 ABI，按[Python 工程接入](./integrate/python.md)设置 PYTHONPATH 和动态库搜索路径。

```bash
python3 --version
python3 -c 'import latentos_sdk; print(latentos_sdk.__file__)'
echo "$PYTHONPATH"
echo "$LD_LIBRARY_PATH"
```

找不到模块时检查是否交付 Python 绑定或所需模块；找不到 `.so` 依赖时检查匹配的 C++ SDK 与 Runtime。wheel 不包含全部运行依赖。清除旧 SDK 路径，避免导入旧包。

## CMake 找不到 SDK

错误类似找不到 `latentos_sdk_core` 或模块包。确保 `CMAKE_PREFIX_PATH` 同时包含：

```text
/data/latentos/sdk_cpp
/data/latentos/sdk_runtime
/data/latentos/sdk_runtime/third_party
```

```bash
echo "$CMAKE_PREFIX_PATH"
find /data/latentos/sdk_cpp \
  -iname '*latentos_sdk*Config*.cmake'
```

## 编译 example 报错

先检查 gcc / g++ 版本，编译示例建议 gcc 13+：

```bash
gcc --version
g++ --version
```

如需安装 gcc 13：

```bash
sudo apt install software-properties-common
sudo add-apt-repository ppa:ubuntu-toolchain-r/test
sudo apt update
sudo apt install gcc-13 g++-13
```

## 安装时显示缺少系统依赖

安装脚本可能检查共享库。若提示 `MISSING libgstrtspserver-1.0.so.0` 一类错误，按提示安装对应包后再装，例如：

```bash
sudo apt-get update
sudo apt-get install libgstrtspserver-1.0-0
```

不要随意加 `--skip-system-check`，除非你明确知道本机已经具备这些库。

## 发速度时报未持有控制权

此条适用于 SDK 1.2.1。SDK 1.2.2 起已取消获取、释放控制权及租约机制；SDK 1.2.3 起也移除了控制权查询。新版无需执行下述申请和释放操作，确认遥控速度输入已关闭、运动模式允许速度控制后直接周期发送。详见[版本差异](./examples/control-authority.md)。


同一客户端先申请控制权，确认成功后持续发速度，结束时释放。其他 SDK 持有租约或 SBUS 有有效速度时申请可能失败。查询失败不能当作无人控制。详见[速度控制权](./examples/control-authority.md)。

## ROS 接口或数据不可用

每个终端加载匹配的 ROS、SDK 和示例环境，确认驱动仍运行、驱动交付包含对应模块；远程节点检查 ROS_DOMAIN_ID 和网络。ROS Python 不需要原生 Python 绑定。详见[ROS 2 接入](./integrate/ros2.md)。

## 策略快照查询失败或列表为空

先检查 ok 和 message，确认 SDK Runtime 和 MC 支持当前策略协议；查询失败不能解释为没有授权策略。候选、资源存在和已加载状态不同，见[策略快照](./examples/policy-snapshot.md)。

## 休眠请求被拒

要求 hardware_interface 已稳定处于 passive，且没有 Group 切换。force 不能绕过模式要求；超时不改变 PMU 延迟。详见[请求休眠](./examples/power-sleep.md)。

## 旧工程迁移

旧名称和独立 Python SDK 的迁移见[版本说明与迁移](./migration.md)。
