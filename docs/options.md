# PF Miner options

[English](./options.md) | [简体中文](./options.zh-CN.md)　·　[Home](../README.md)

These options apply to v2.4.10. Run `--help` to see the full list for your version. `TIME` can be written as `30`, `500ms` or `5m`; a plain number means seconds.

## Mining

| Option | What it does |
| --- | --- |
| `-a`, `--algorithm NAME` | `pearlhash` for PRL, `quantus` for QTC, `tenrai` for TRAI, `proxima` for PROX |
| `--proxy POOL` | Pool address. Repeat it or separate addresses with commas to add backup pools |
| `--address ADDRESS` | Payout address or pool account |
| `--worker NAME` | Worker name. The default is the host name |
| `--gpu-devices LIST` | GPUs to use. The default is `all`; use `nvidia-smi` numbers such as `0,2` |
| `--socks5 HOST:PORT` | Connect through a SOCKS5 proxy. With a login: `'socks5://USER:PASS@HOST:PORT'` |
| `--tui` | Live dashboard in the terminal |

If you leave out `-a`, a QTC address selects `quantus`; everything else uses `pearlhash`.

## Pool connection

| Format | Connection |
| --- | --- |
| `HOST:PORT` | Tries an encrypted connection first. Use this for PF Pool |
| `stratum+ssl://HOST:PORT` | Encrypted only |
| `stratum+tcp://HOST:PORT` | Not encrypted, for example F2Pool |

`ADDRESS.WORKER` in `--address` also sets the worker name.

### Reconnects and timeouts

| Option | What it does |
| --- | --- |
| `--failover-after-secs N` | How long a pool may be down before the next one is used. Default 60 |
| `--reconnect-delay TIME` | Wait before the first reconnect, at most 30s |
| `--initial-connect-splay-secs N` | Random wait before the first connection. Default 3 |
| `--keepalive-interval TIME` | Send a ping after this much silence. Default 15s |
| `--keepalive-timeout TIME` | How long to wait for the ping reply. Default 45s |
| `--handshake-timeout TIME` | How long to wait for the pool login. Default 30s |
| `--initial-job-timeout TIME` | How long to wait for the first job. Default 30s |
| `--submit-ack-timeout TIME` | How long to wait for the reply to a share. Default 120s |

## GPUs

| Option | What it does |
| --- | --- |
| `--gpu-devices pci:… / uuid:…` | Pin to a card by bus ID or UUID, for example `pci:0000:81:00.0`, so renumbering does not matter |
| `--gpu-hang-isolate on\|off` | `on` (default): a locked-up GPU is set aside until the miner restarts and the others keep mining |
| `--gpu-reset-oc` | Restore the GPU defaults before applying your settings |
| `--gpu-disable-oc` | Ignore all overclocking options |
| `--print-gpu-instances` | List the GPUs selected for mining |

[Overclocking](../README.md#overclocking) · [PRL power saving](./power-save.md)

## Display and other

| Option | What it does |
| --- | --- |
| `--tui-interval TIME` | Dashboard refresh. Default 2s |
| `--tui-log-file PATH` | Write the log to this file while the dashboard is open. Use a full path |
| `--tui-charset auto\|unicode\|ascii` | Use `ascii` if the borders look garbled |
| `--print-effective-config` | Print the effective settings with secrets masked |
| `--no-telemetry` | Turn off the usage report. An anonymous heartbeat with version, uptime and fee counters remains |
| `--version` | Show the version |
| `--help` | Show all options |

## Config file

You can also save your settings in `config.toml`. The example below includes overclocking options, which work only on Linux with root access.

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

Check the format first, then load the file. The check cannot tell whether the payout address is correct, so verify it yourself.

```sh
"$(./pick-miner.sh)" --config config.toml --check-config
"$(./pick-miner.sh)" --config config.toml
```

With `--config`, set the pool, address, worker name, GPUs, dashboard and timeouts in the file. Do not also pass `--proxy`, `--address`, `--worker`, `--gpu-devices`, `--tui` or the pool timeout options. Add `--print-effective-config=toml` to the end of the start command to see every setting.

## Restart automatically

On Linux, set `WALLET_ADDRESS` at the top of `start.sh`, then run `./start.sh`. The script restarts the miner 5 seconds after it exits. On Windows, use `start-miner.bat`.
