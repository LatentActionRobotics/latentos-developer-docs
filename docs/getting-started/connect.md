# 连接机器人

LatentOS SDK 通过 Echo client 配置连上目标机。改示例仓库里的 `config/echo/mode/client.yaml` 的 `connect.endpoints`：

```yaml
mode: client
connect:
  endpoints:
    - tcp/127.0.0.1:7447    # 本机仿真；真机改成 tcp/<机器人IP>:7447
```

后文用 `$CLIENT` 表示这份配置：

```bash
cd /path/to/latentos_sdk_example
CLIENT="$PWD/config/echo/mode/client.yaml"
```

不传 `--client-config` 时，示例默认使用仓库内这份 yaml。

## 连通性检查

```bash
ping -c 3 <机器人IP>
nc -vz -w 2 <机器人IP> 7447
```

端口 `7447` 必须可达。连不上时见 [常见问题](../faq.md)。上面的 `tcp/7447` 用于本机仿真，以及机器人处于 `internal` 模式时的连接。

## 客户接入（customer 模式）

从 1.2.0 起，机器人用 `/data/.latentos/auth/sdk-access.yaml` 选择外部 SDK 的接入方式。没有该文件时默认为 `internal`。切换模式后需要重启 Core。

| 模式 | 用途 | 客户端怎么连 |
| --- | --- | --- |
| `internal` | 内部测试，或提前装好证书但尚未对外开放 | 不检查证书，沿用 `tcp/<机器人IP>:7447` |
| `customer` | 客户用 SDK 从外部连接并控制机器人 | 只走 TLS `7448`，并核对客户端证书 |

客户集成 SDK 控制机器人时，机器人应处于 `customer` 模式。SDK 没有单独的加载 CA 接口，仍然只读取 `client_config_path` 指向的 Echo `client.yaml`。这份配置要写成 TLS，并填入交付包里的 CA 证书、客户端证书和私钥：

```yaml
mode: client
connect:
  endpoints:
    - tls/192.168.30.245:7448
scouting:
  multicast:
    enabled: false
transport:
  link:
    tls:
      root_ca_certificate: /absolute/path/to/ca.pem
      connect_certificate: /absolute/path/to/certificate.pem
      connect_private_key: /absolute/path/to/identity.key
      enable_mtls: true
      verify_name_on_connect: true
      close_link_on_expiration: true
  shared_memory:
    enabled: false
```

三个路径使用解压后的绝对路径。地址必须是证书批准的机器人 IP 或域名，端点写 `tls/`。然后把示例或应用的 `--client-config` 指到这份文件。证书或网关不正确时，外部 SDK 无法连接；机器人内部业务继续运行。
