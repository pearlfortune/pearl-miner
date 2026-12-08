# Pearl Fortune Quantus（QTC）挖矿指南

[English](./QUANTUS.md) | [简体中文](./QUANTUS.zh-CN.md) | [PRL 挖矿指南](./README.zh-CN.md)

本指南说明如何用 Pearl Fortune 官方矿工或第三方挖矿软件，连接 PF Pool 的 Quantus（QTC）矿池。

- [官方网站](https://pearlfortune.org/)
- [Discord](https://discord.gg/s6Hpcer4rK)
- [官方矿工与版本发布](https://github.com/pearlfortune/pearl-miner)

## 快速开始

1. 准备接收收益的 Quantus 钱包地址（以 `qz` 开头）。
2. 确认显卡型号和驱动版本。
3. 按下方示例配置，将 `YOUR_QTC_ADDRESS` 替换为你的 Quantus 钱包地址。
4. 启动后确认矿工持续运行、连接到矿池，并有被接受的份额。

### 矿池连接地址

| 矿工 | 地址 |
| --- | --- |
| 官方 Pearl Fortune 矿工 | `quantus.pearlfortune.org:7000` |
| 第三方挖矿软件 | `quantus.pearlfortune.org:7000`（写法见各矿工示例） |

### 结算方式与矿池费率

| 结算方式 | 矿池费率 |
| --- | --- |
| **PPS**（默认） | **5%** |
| **PPLNS** | **2%** |

默认按 PPS 结算。需要改成 PPLNS，请在 [Discord](https://discord.gg/s6Hpcer4rK) 联系管理员切换。

### 支付

- **PPS 收益解锁**：20 分钟
- **支付周期**：每小时一次
- **最低支付**：0.1 QTC

### 连接注意事项

- **连接方式**：`7000` 端口同时支持加密（TLS）和明文连接。官方矿工直接写 `quantus.pearlfortune.org:7000` 即可。第三方矿工请保持各示例中的协议前缀和参数原样，改动后可能连不上。
- **钱包**：`YOUR_QTC_ADDRESS` 替换为你的 Quantus 钱包地址。HiveOS JSON 中的 `%WAL%` 和 `%WORKER_NAME%` 由 HiveOS 自动填入，请勿改动。
- **与 PRL 的区别**：QTC 和 PRL 是两个矿池，地址、钱包都不通用。PRL 的接入方式见 [PRL 挖矿指南](./README.zh-CN.md)。

## 官方 Pearl Fortune 矿工

需要 **v2.4.5 或更新版本**。挖 QTC 矿工费为 **0%**。

### Linux（NVIDIA）

下载并进入解压目录：

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.5/pearlfortune-v2.4.5.tar.gz \
&& tar vxzf pearlfortune-v2.4.5.tar.gz \
&& cd pearlfortune
```

根据驱动支持的 CUDA 版本，选择对应命令运行：

**CUDA 13**（RTX 30 / 40 / 50 系、A100、B200 等需要驱动 580 或更新）

```sh
./miner-cuda13 \
--algorithm quantus \
--proxy quantus.pearlfortune.org:7000 \
--address YOUR_QTC_ADDRESS \
--worker $(hostname)
```

**CUDA 12**（仅 GTX 10 / 16、RTX 20、CMP 30HX / 40HX / 50HX、V100、H100 / H200，驱动 575 或更新）

```sh
./miner-cuda12 \
--algorithm quantus \
--proxy quantus.pearlfortune.org:7000 \
--address YOUR_QTC_ADDRESS \
--worker $(hostname)
```

### HiveOS（NVIDIA）

飞行表会根据当前驱动自动选择 CUDA 程序。按原样导入即可。

```json
{
    "name": "PF_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "pearlfortune",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "miner": "pearlfortune",
                "template": "%WAL%",
                "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.5/pearlfortune-v2.4.5.tar.gz",
                "user_config": "--algorithm quantus"
            },
            "pool_geo": []
        }
    ]
}
```

- `user_config` 里的 `--algorithm quantus` 指定挖 QTC，请勿删除。
- 矿机名默认用主机名。想用 HiveOS 里的矿机名，把 `template` 改成 `%WAL%.%WORKER_NAME%`。

### Docker（NVIDIA）

[Docker Hub 镜像](https://hub.docker.com/r/pearlfortune/pearl-miner)

```shell
## Start
docker run -d \
    --name pearl-miner-qtc \
    --restart unless-stopped \
    --gpus all \
    pearlfortune/pearl-miner:v2.4.5 \
    --algorithm quantus \
    --proxy quantus.pearlfortune.org:7000 \
    --address YOUR_QTC_ADDRESS \
    --worker "$(hostname)"

## Logs
docker logs -f pearl-miner-qtc
```

### Windows

1. 在[版本发布页](https://github.com/pearlfortune/pearl-miner/releases/latest)下载 `miner-windows` 开头的压缩包并解压。
2. 右键单击 `start-qtc.bat`，选择“编辑”，然后设置：
   - `WALLET`：你的 Quantus 钱包地址
   - `WORKER`：这台矿机的名称，例如 `rig01`
3. 双击 `start-qtc.bat` 启动。

矿工退出后，启动脚本会在 5 秒后自动重启。要停止挖矿，请关闭窗口或按 `Ctrl+C`。

```bat
REM Manual / advanced run
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker workername
```

## 第三方挖矿软件

这些矿工由独立项目开发和维护，支持的显卡、矿工开发费和命令参数以各项目的发布页为准。下方示例已在 PF Pool 实测，更换版本前请查看对应项目的发布页。

在 Windows 上运行示例命令前，请先从该矿工的发布页下载对应的 Windows 安装包。

HiveOS 中 QTC 默认对应另一个币（Qubitcoin，算法 qhash）。导入飞行表后请确认 **Hash algorithm** 是下方示例里的值，不要选 qhash。

### SRBMiner

[SRBMiner 发布页](https://github.com/doktor83/SRBMiner-Multi/releases)

> HiveOS 飞行表里，算法、矿池、钱包和矿机名都要写在 **Extra config arguments** 里，钱包和矿机名直接写真实值。

**Linux**

```sh
wget https://github.com/doktor83/SRBMiner-Multi/releases/download/3.9.3/SRBMiner-Multi-3-9-3-Linux.tar.gz
tar xzf SRBMiner-Multi-3-9-3-Linux.tar.gz && cd SRBMiner-Multi-3-9-3
./SRBMiner-MULTI --disable-cpu --algorithm quantus --pool quantus.pearlfortune.org:7000 --tls true --wallet YOUR_QTC_ADDRESS --worker $(hostname)
```

**Windows**

```sh
SRBMiner-MULTI.exe --disable-cpu --algorithm quantus --pool quantus.pearlfortune.org:7000 --tls true --wallet YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

```json
{
    "name": "SRBMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "srbminer_custom",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "srbminer_custom",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/doktor83/SRBMiner-Multi/releases/download/3.9.3/srbminer_custom-3.9.3.tar.gz",
                "user_config": "--disable-cpu --algorithm quantus --pool quantus.pearlfortune.org:7000 --tls true --wallet YOUR_QTC_ADDRESS --worker rig1"
            },
            "pool_geo": []
        }
    ]
}
```

### PeakMiner

[PeakMiner 发布页](https://github.com/peakminer/peakminer/releases)

**Linux**

```sh
wget https://github.com/peakminer/peakminer/releases/download/v2.22.3/peakminer-2.22.3-linux-x86_64
chmod +x peakminer-2.22.3-linux-x86_64
./peakminer-2.22.3-linux-x86_64 --coin quantus -o quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.$(hostname)
```

**Windows**

```sh
peakminer.exe --coin quantus -o quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.rig01
```

**HiveOS**

```json
{
    "name": "PEAKMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "peakminer",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "peakminer",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/peakminer/peakminer/releases/download/v2.22.3/peakminer-2.22.3.tar.gz",
                "user_config": ""
            },
            "pool_geo": []
        }
    ]
}
```

### OneZeroMiner

[OneZeroMiner 发布页](https://github.com/OneZeroMiner/onezerominer/releases)

> 必须加 `--no-cert-validation`，否则连不上。

**Linux**

```sh
wget https://github.com/OneZeroMiner/onezerominer/releases/download/v1.8.7/onezerominer-linux-1.8.7.tar.gz
tar xzf onezerominer-linux-1.8.7.tar.gz && cd onezerominer-linux
./onezerominer -a quantus -o ssl://quantus.pearlfortune.org:7000 -w YOUR_QTC_ADDRESS --worker $(hostname) --no-cert-validation
```

**Windows**

```sh
onezerominer.exe -a quantus -o ssl://quantus.pearlfortune.org:7000 -w YOUR_QTC_ADDRESS --worker rig01 --no-cert-validation
```

**HiveOS**

```json
{
    "name": "ONEZERO_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "onezerominer",
            "miner_config": {
                "url": "ssl://quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "onezerominer",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/OneZeroMiner/onezerominer/releases/download/v1.8.7/onezerominer-1.8.7.tar.gz",
                "user_config": "--no-cert-validation"
            },
            "pool_geo": []
        }
    ]
}
```

### ForgeMiner

[ForgeMiner 发布页](https://github.com/0xHashRaptor/ForgeMiner/releases)

**Linux**

```sh
wget https://github.com/0xHashRaptor/ForgeMiner/releases/download/v2.1.4/ForgeMiner-2.1.4-linux.tar.gz
tar xzf ForgeMiner-2.1.4-linux.tar.gz
./forge --algorithm quantus --pool quantus.pearlfortune.org:7000 --wallet YOUR_QTC_ADDRESS --worker $(hostname)
```

**Windows**

```sh
forge.exe --algorithm quantus --pool quantus.pearlfortune.org:7000 --wallet YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

```json
{
    "name": "FORGEMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "ForgeMiner",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "ForgeMiner",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/0xHashRaptor/ForgeMiner/releases/download/v2.1.4/ForgeMiner-2.1.4.tar.gz",
                "user_config": ""
            },
            "pool_geo": []
        }
    ]
}
```

### RGMiner

[RGMiner 发布页](https://github.com/Printscan/rgminer/releases)

> 只能用 `stratum+tcp://` 明文（不加密）连接。
> 默认会做 CMP 解锁，并把显存锁到 405 MHz。不需要的话加 `--no-cmp-unlock --mem-control off`。

**Linux**

```sh
wget https://github.com/Printscan/rgminer/releases/download/v1.1.7/rgminer-1.1.7
chmod +x rgminer-1.1.7
./rgminer-1.1.7 --algo quantus --stratum stratum+tcp://quantus.pearlfortune.org:7000 --wallet YOUR_QTC_ADDRESS --worker $(hostname) --no-cmp-unlock --mem-control off
```

**Windows**

```sh
rgminer.exe --algo quantus --stratum stratum+tcp://quantus.pearlfortune.org:7000 --wallet YOUR_QTC_ADDRESS --worker rig01 --no-cmp-unlock --mem-control off
```

**HiveOS**

```json
{
    "name": "RGMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "rgminer-1.1.7",
            "miner_config": {
                "url": "stratum+tcp://quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "rgminer-1.1.7",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/Printscan/rgminer/releases/download/v1.1.7/rgminer-1.1.7-hiveos.tar.gz",
                "user_config": "--no-cmp-unlock --mem-control off"
            },
            "pool_geo": []
        }
    ]
}
```

### KRig

[KRig 发布页](https://github.com/kryptex/krig-miner/releases)

> HiveOS 飞行表的 **Extra config arguments** 必须写 `--coin quantus`。

**Linux**

```sh
wget https://github.com/kryptex/krig-miner/releases/download/v1.8.2/krig-miner-1.8.2-linux-x64.tar.gz
tar xzf krig-miner-1.8.2-linux-x64.tar.gz
./krig-miner --coin quantus --url stratum+ssl://quantus.pearlfortune.org:7000 --user YOUR_QTC_ADDRESS.$(hostname)
```

**Windows**

```sh
krig-miner.exe --coin quantus --url stratum+ssl://quantus.pearlfortune.org:7000 --user YOUR_QTC_ADDRESS.rig01
```

**HiveOS**

```json
{
    "name": "KRIG_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "krig-miner",
            "miner_config": {
                "url": "stratum+ssl://quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "krig-miner",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/kryptex/krig-miner/releases/download/v1.8.2/krig-miner-1.8.2.hiveos.tar.gz",
                "user_config": "--coin quantus"
            },
            "pool_geo": []
        }
    ]
}
```

### BzMiner

[BzMiner 发布页](https://github.com/bzminer/bzminer/releases)

> 默认会同时用 CPU 挖，加 `--cpu 0` 只用显卡。
> 选卡请用 PCI 地址（如 `--devices 81:00`），按序号选会多算一位 CPU。

**Linux**

```sh
wget https://github.com/bzminer/bzminer/releases/download/v100.93/bzminer_v100.93_linux.tar.gz
tar xzf bzminer_v100.93_linux.tar.gz && cd bzminer_v100.93_linux
./bzminer -a quantus -p stratum+ssl://quantus.pearlfortune.org:7000 -w YOUR_QTC_ADDRESS --worker $(hostname) --cpu 0
```

**Windows**

```sh
bzminer.exe -a quantus -p stratum+ssl://quantus.pearlfortune.org:7000 -w YOUR_QTC_ADDRESS --worker rig01 --cpu 0
```

**HiveOS**

```json
{
    "name": "BZMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "bzminer_custom",
            "miner_config": {
                "url": "stratum+ssl://quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "bzminer_custom",
                "template": "%WAL%",
                "pass": "x",
                "install_url": "https://github.com/bzminer/bzminer/releases/download/v100.93/bzminer_custom-v100.93.tar.gz",
                "user_config": "--cpu 0"
            },
            "pool_geo": []
        }
    ]
}
```

### hetzi-miner

[hetzi-miner 发布页](https://github.com/hetzi-miner/hetzi-miner/releases)

> 只能用 `stratum+tcp://` 明文（不加密）连接。

**Linux**

```sh
wget https://github.com/hetzi-miner/hetzi-miner/releases/download/v0.3.0/hetzi-miner-0.3.0-linux.tar.gz
tar xzf hetzi-miner-0.3.0-linux.tar.gz && cd hetzi-miner-0.3.0-linux
./hetzi-miner -a quantus -p stratum+tcp://quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.$(hostname)
```

**Windows**

```sh
hetzi-miner.exe -a quantus -p stratum+tcp://quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.rig01
```

**HiveOS**

```json
{
    "name": "HETZI_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "hetzi-miner",
            "miner_config": {
                "url": "stratum+tcp://quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "hetzi-miner",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/hetzi-miner/hetzi-miner/releases/download/v0.3.0/hetzi-miner-0.3.0.tar.gz",
                "user_config": ""
            },
            "pool_geo": []
        }
    ]
}
```

### kobold-miner

[kobold-miner 发布页](https://github.com/kobold-dev/kobold-miner/releases)

> 命令行算法写 `qpow`，HiveOS 飞行表写 `quantus`。

**Linux**

```sh
wget https://github.com/kobold-dev/kobold-miner/releases/download/v1.1.0/kobold-miner-1.1.0-linux-x64.tar.gz
tar xzf kobold-miner-1.1.0-linux-x64.tar.gz && cd kobold-miner-1.1.0-linux-x64
./km -a qpow -o quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.$(hostname)
```

**Windows**

```sh
km.exe -a qpow -o quantus.pearlfortune.org:7000 -u YOUR_QTC_ADDRESS.rig01
```

**HiveOS**

```json
{
    "name": "KOBOLD_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "kobold-miner",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "kobold-miner",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/kobold-dev/kobold-miner/releases/download/v1.1.0/kobold-miner-1.1.0_hiveos.tar.gz",
                "user_config": ""
            },
            "pool_geo": []
        }
    ]
}
```

### Fl4shMiner

[Fl4shMiner 发布页](https://github.com/Fl4sh9174/Fl4shMiner/releases)

> 只支持 RTX 30 / 40 / 50 系。
> 矿池地址直接写 `quantus.pearlfortune.org:7000`，不要加 `stratum+ssl://`。

**Linux**

```sh
wget https://github.com/Fl4sh9174/Fl4shMiner/releases/download/v1.6.5/fl4shminer-v1.6.5.tar.gz
tar xzf fl4shminer-v1.6.5.tar.gz && cd fl4shminer
./fl4shminer -a quantus -pool quantus.pearlfortune.org:7000 -wallet YOUR_QTC_ADDRESS.$(hostname) -pass x
```

**Windows**

```sh
fl4shminer.exe -a quantus -pool quantus.pearlfortune.org:7000 -wallet YOUR_QTC_ADDRESS.rig01 -pass x
```

**HiveOS**

```json
{
    "name": "FL4SHMINER_QTC_pearlfortune",
    "isFavorite": false,
    "items": [
        {
            "coin": "QTC",
            "pool_ssl": false,
            "dpool_ssl": false,
            "miner": "custom",
            "miner_alt": "fl4shminer",
            "miner_config": {
                "url": "quantus.pearlfortune.org:7000",
                "algo": "quantus",
                "miner": "fl4shminer",
                "template": "%WAL%.%WORKER_NAME%",
                "pass": "x",
                "install_url": "https://github.com/Fl4sh9174/Fl4shMiner/releases/download/v1.6.5/fl4shminer-v1.6.5.tar.gz",
                "user_config": ""
            },
            "pool_geo": []
        }
    ]
}
```
