---
sidebar_label: 手柄
---

# 手柄操作指南

以下介绍 Logitech F710 手柄的组合键操作。组合键需要同时按住；Logitech 指手柄中间带 Logitech 标志的按键，HUP / HDOWN 分别表示十字键（帽键）的上 / 下方向。

## 运动模式切换

| 操作（同时按住） | 切换到的模式 | 说明 |
| --- | --- | --- |
| BACK + START | `passive` | 阻尼模式 |
| LB + A | `stand` | 站立 |
| LB + Y | `sit_down` | 坐下 / 蹲下 |
| LB + B | `locomotion` | 行走，使用 default 策略 |

## 工作状态切换

| 操作（同时按住） | 作用 | 说明 |
| --- | --- | --- |
| Logitech + START | 开启手柄速度控制 | 手柄参与速度控制，默认开启 |
| Logitech + BACK | 关闭手柄速度控制 | 手柄放弃速度输入，供 SDK 接管 |
| Logitech + HUP | 开启速度平滑 | 默认开启 |
| Logitech + HDOWN | 关闭速度平滑 | 导航规划速度时可使用 |

使用 SDK 发送速度前，如另外开启带屏遥控器，也需要关闭遥控器的速度输入，再由 SDK 申请控制权，具体步骤见[速度控制权](../examples/control-authority.md)。

**上述申请控制权步骤适用于 SDK 1.2.1。SDK 1.2.2 起无需申请或释放，SDK 1.2.3 起也不再提供控制权查询；关闭遥控速度输入后直接周期发送 SDK 速度即可。**


## 策略切换

在行走模式下，按住 LB 或 RB，再按十字键方向选择对应策略。建议优先使用效果最佳的 default 策略：

| 组合 | 策略名 | 说明 |
| --- | --- | --- |
| LB + 十字键上（HUP） | `default` | 综合地形，推荐使用 |

其他策略是否可用取决于机型、交付配置和运行状态。策略介绍见[Group 与 Policy](../examples/groups-and-policies.md)。
