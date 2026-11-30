# Group 与 Policy


**Group** 是运动控制的运行态（如站立、行走）；**Policy** 是挂在需要策略推理的 Group 下的运行时策略。切换命令必须使用目标机上真实存在、且当前规则允许切到的名字。

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| 无 Policy 的 Group | `standby`、`passive`、`stand`、`sit_down`、`joint_test`（部分机型另有 `recovery`） | `SwitchGroup` 的 policy 传空字符串 |
| 必须带 Policy 的 Group | `locomotion`、`motion_tracking` | 不带 policy 会在本地直接失败 |

切换时传的是**策略名**（如 `default`、`policy1`），不是 App 展示名。

## P30 策略示例

以下以 **P30 / C0 / HW0D1**（机器人型号标识 `P30_C0_HW0D1`）为例列出策略。不同机型、硬件版本和交付版本的策略可能不同。

**行走策略（locomotion）**

| 策略名 | 展示名 | 配置说明 |
| --- | --- | --- |
| `default` | 综合地形 | 默认行走策略，适合平地和一般起伏地形 |
| `policy1` | 相位模式 | 相位步态行走，节律更明确 |
| `policy2` | 高速 | 高速行走，配置说明中的前向速度上限为 4.0 m/s |
| `policy5` | 高台模式 | 高台翻越；配置说明适用负载 5 kg、前向上下 80 cm 高台，不支持后退 |
| `policy6` | 姿态调整模式 | 用于调整俯仰角和高度 |
| `policy7` | 挡鼠板模式 | 挡鼠板翻越；配置说明适用负载 5 kg、前向上下 50 cm 挡鼠板，不支持后退 |

切换时使用表中的“策略名”，展示名用于界面显示，不作为切换参数。

**动作策略（motion_tracking）**

| 策略名 | 展示名 | 配置说明 |
| --- | --- | --- |
| `backflip` | 后空翻 | 后空翻动作；该配置在动作完成后自动回到 `locomotion` 的 `default` 策略 |

### 如何确认当前机器人可用策略

配置中列出某个策略，不代表当前机器人已经授权、资源齐全或加载成功。调用 `QueryPolicySnapshot()`，先确认查询成功，再从对应 Group 的 `loaded_policies` 中选择 `policy_name`；实际切换还受当前 Group 和切换状态约束。具体字段见[策略快照](./policy-snapshot.md)。

例如，上表中的“高速”在切换时使用 `policy2`，而不是展示名 `高速`。切入时指定 `locomotion` 和 `policy2`；已在 `locomotion` 中则可只切换当前策略。调用方式见[切换运动模式](./switch-group.md)。

**何时切 Group / Policy：**

- 切换运行态（如站立 → 行走、坐下）→ `SwitchGroup`
- 已在 `locomotion` / `motion_tracking` 内只换策略 → `SwitchCurrentPolicy`

常见切换顺序：

```text
standby → passive / stand
stand   → locomotion / passive / sit_down
locomotion → passive / sit_down / motion_tracking
```

上电后走到可发速度：

```text
standby → stand → locomotion default → 申请速度控制权 → 持续发送速度
```

**自 SDK 1.2.2 起** 不再需要上述“申请速度控制权”步骤；关闭遥控速度输入后直接持续发送速度。SDK 1.2.3 起也不再查询控制权，详见[版本差异](./control-authority.md)。

可用 `QueryMotionControlState` 查看 `current_group` / `target_group` / `is_transitioning`。


详见[策略快照](./policy-snapshot.md)、[切换运动模式](./switch-group.md)和[发送速度](./send-velocity.md)。
