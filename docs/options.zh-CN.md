# PF Miner 参数参考

[English](./options.md) | [简体中文](./options.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

以下选项适用于 v2.4.11。运行 `--help` 可查看本机版本的完整列表。`TIME` 可以写成 `30`、`500ms` 或 `5m`，纯数字表示秒。

## 挖矿

| 参数 | 作用 |
| --- | --- |
| `-a`, `--algorithm NAME` | PRL 用 `pearlhash`，QTC 用 `quantus`，TRAI 用 `tenrai`，PROX 用 `proxima` |
| `--proxy POOL` | 矿池地址。备用矿池用逗号隔开，或者多写几个 `--proxy` |
| `--address ADDRESS` | 收款地址或矿池账号 |
| `--worker NAME` | 矿机名，默认用主机名 |
| `--gpu-devices LIST` | 用哪些显卡，默认 `all`；填 `nvidia-smi` 里的编号，例如 `0,2` |
| `--socks5 HOST:PORT` | 走 SOCKS5 代理。带账号：`'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | 打开终端实时面板 |

省略 `-a` 时，QTC 地址自动使用 `quantus`，其他地址默认使用 `pearlhash`。

## 矿池连接

| 写法 | 连接方式 |
| --- | --- |
| `HOST:PORT` | 先试加密连接，连 PF 矿池就这样写 |
| `stratum+ssl://HOST:PORT` | 只用加密连接 |
| `stratum+tcp://HOST:PORT` | 不加密，例如 F2Pool |

`--address` 写成 `地址.矿机名`，可以同时设置矿机名。

### 重连和超时

| 参数 | 作用 |
| --- | --- |
| `--failover-after-secs N` | 矿池断开多少秒后换下一个，默认 60 |
| `--reconnect-delay TIME` | 第一次重连前等多久，最长 30s |
| `--initial-connect-splay-secs N` | 首次连接前随机等几秒，默认 3 |
| `--keepalive-interval TIME` | 多久没数据就发一次心跳，默认 15s |
| `--keepalive-timeout TIME` | 等心跳回复多久，默认 45s |
| `--handshake-timeout TIME` | 等矿池登录多久，默认 30s |
| `--initial-job-timeout TIME` | 等第一个任务多久，默认 30s |
| `--submit-ack-timeout TIME` | 等份额回复多久，默认 120s |

## 显卡

| 参数 | 作用 |
| --- | --- |
| `--gpu-devices pci:… / uuid:…` | 按总线号或 UUID 固定到某张卡，例如 `pci:0000:81:00.0`，不怕编号变动 |
| `--gpu-hang-isolate on\|off` | 默认 `on`：卡死的显卡隔离到矿工重启，其他卡继续挖 |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |
| `--print-gpu-instances` | 列出会用来挖矿的显卡 |

[显卡超频](../README.zh-CN.md#显卡超频) · [PRL 省电模式](./power-save.zh-CN.md)

## 面板和其他

| 参数 | 作用 |
| --- | --- |
| `--tui-interval TIME` | 面板刷新间隔，默认 2s |
| `--tui-log-file PATH` | 开着面板时把日志写到这个文件，要写完整路径 |
| `--tui-charset auto\|unicode\|ascii` | 边框乱码时用 `ascii` |
| `--print-effective-config` | 打印最终生效的设置（密钥会打码） |
| `--no-telemetry` | 关闭使用统计。仍会发送匿名心跳，内容是版本、运行时间和抽水计数 |
| `--version` | 显示版本 |
| `--help` | 显示全部参数 |

## 配置文件

也可以把设置保存为 `config.toml`。以下示例包含超频项，仅适用于 Linux 且需要 root 权限。

```toml
schema_version = 2

[identity]
worker = "rig01"

[mining]
address = "YOUR_PRL_ADDRESS"
proxies = ["global.pearlfortune.org:443", "jp.pearlfortune.org:443"]
gpu_devices = "all"

[overclock]
core_clock_mhz = [2900]
power_limit_w = [250]
```

先检查格式，再加载配置。格式检查无法判断收款地址是否正确，请自行核对。

```sh
"$(./pick-miner.sh)" --config config.toml --check-config
"$(./pick-miner.sh)" --config config.toml
```

使用 `--config` 时，请在文件里设置矿池、地址、矿机名、显卡、面板和超时。不能再同时传入 `--proxy`、`--address`、`--worker`、`--gpu-devices`、`--tui` 或矿池超时参数。在启动命令末尾添加 `--print-effective-config=toml` 可查看各项设置。

## 自动重启

Linux 下先编辑 `start.sh` 顶部的 `WALLET_ADDRESS`，再运行 `./start.sh`。矿工程序退出 5 秒后脚本会重新启动它。Windows 下使用 `start-miner.bat`。
