# 连接机器人

SDK 通过 Echo client 配置连上目标机。根据目标机 IP 修改示例仓库 `latentos_sdk_example` 中的 `config/echo/mode/client.yaml`，将 `connect.endpoints` 指向目标机可达的 IP 和 Echo 监听端口。保留文件中的其他配置：

```yaml
mode: client
connect:
  endpoints:
    - tcp/127.0.0.1:7447    # 本机仿真；真机改成 tcp/<机器人IP>:7447
```

通过图传通道连接时，常用地址为 192.168.30.*；通过机器狗热点连接时，常用地址为 10.13.1.1，对应配置为 tcp/10.13.1.1:7447。以实际交付网络为准，7447 是 SDK 控制端口。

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

端口 `7447` 必须可达。连不上时见 [常见问题](../faq.md)。

以上为机器人处于 `internal` 模式时的连接。

## 客户接入（customer 模式）

从 1.2.0 起，机器人新增客户模式接入外部 SDK。客户集成 SDK 控制机器人时，需要将配置中的 `tcp` 修改为 `tls`，并填入交付包里的 CA 证书、客户端证书和私钥：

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

三个路径使用解压后的绝对路径。地址必须是证书批准的机器人 IP 或域名，使用 `tls/<机器人IP>:7448`。然后把示例或应用的 `--client-config` 指到这份文件。证书或网关不正确时，外部 SDK 无法连接；机器人内部业务继续运行。
