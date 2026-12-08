# Pearl Fortune Quantus (QTC) Mining Guide

[English](./QUANTUS.md) | [简体中文](./QUANTUS.zh-CN.md) | [PRL Mining Guide](./README.md)

This guide shows how to connect to the Quantus (QTC) pool on PF Pool with the official Pearl Fortune miner or with third-party mining software.

- [Website](https://pearlfortune.org/)
- [Discord](https://discord.gg/s6Hpcer4rK)
- [Official miner and releases](https://github.com/pearlfortune/pearl-miner)

## Quick Start

1. Get a Quantus wallet address to receive payouts (it starts with `qz`).
2. Check your GPU model and driver version.
3. Set up your miner from the examples below. Replace `YOUR_QTC_ADDRESS` with your Quantus wallet address.
4. After starting, check that the miner keeps running, is connected to the pool, and has accepted shares.

### Pool Address

| Miner | Address |
| --- | --- |
| Official Pearl Fortune miner | `quantus.pearlfortune.org:7000` |
| Third-party mining software | `quantus.pearlfortune.org:7000` (see each miner's example for the exact format) |

### Payout Mode and Pool Fee

| Payout mode | Pool fee |
| --- | --- |
| **PPS** (default) | **5%** |
| **PPLNS** | **2%** |

Payouts use PPS by default. To switch to PPLNS, contact an admin on [Discord](https://discord.gg/s6Hpcer4rK).

### Payouts

- **PPS earnings unlock**: after 20 minutes
- **Payout schedule**: every hour
- **Minimum payout**: 0.1 QTC

### Connection Notes

- **Connection type**: Port `7000` accepts both encrypted (TLS) and plain connections. For the official miner, just use `quantus.pearlfortune.org:7000`. For third-party miners, keep the protocol prefix and options exactly as shown in each example. If you change them, the miner may fail to connect.
- **Wallet**: Replace `YOUR_QTC_ADDRESS` with your Quantus wallet address. In the HiveOS JSON, `%WAL%` and `%WORKER_NAME%` are filled in by HiveOS. Do not change them.
- **Not the same as PRL**: QTC and PRL are two separate pools. Addresses and wallets are not interchangeable. For PRL setup, see the [PRL Mining Guide](./README.md).

## Official Pearl Fortune Miner

Requires **v2.4.5 or later**. **0% miner fee** for QTC.

### Linux (NVIDIA)

Download, extract, and enter the folder:

```sh
wget -c https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.5/pearlfortune-v2.4.5.tar.gz \
&& tar vxzf pearlfortune-v2.4.5.tar.gz \
&& cd pearlfortune
```

Run the command that matches the CUDA version your driver supports:

**CUDA 13** (RTX 30 / 40 / 50 series, A100, B200 and others; driver 580 or later)

```sh
./miner-cuda13 \
--algorithm quantus \
--proxy quantus.pearlfortune.org:7000 \
--address YOUR_QTC_ADDRESS \
--worker $(hostname)
```

**CUDA 12** (only GTX 10 / 16, RTX 20, CMP 30HX / 40HX / 50HX, V100, H100 / H200; driver 575 or later)

```sh
./miner-cuda12 \
--algorithm quantus \
--proxy quantus.pearlfortune.org:7000 \
--address YOUR_QTC_ADDRESS \
--worker $(hostname)
```

### HiveOS (NVIDIA)

The flight sheet picks the right CUDA build for your driver automatically. Import it as is.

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

- `--algorithm quantus` in `user_config` sets the coin to QTC. Do not remove it.
- The worker name defaults to the hostname. To use the worker name from HiveOS, change `template` to `%WAL%.%WORKER_NAME%`.

### Docker (NVIDIA)

[Docker Hub image](https://hub.docker.com/r/pearlfortune/pearl-miner)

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

1. Download the `miner-windows` zip from the [latest release](https://github.com/pearlfortune/pearl-miner/releases/latest) and extract it.
2. Right-click `start-qtc.bat`, choose "Edit", and set:
   - `WALLET`: your Quantus wallet address
   - `WORKER`: worker name, for example `rig01`
3. Double-click `start-qtc.bat` to start.

If the miner exits, the start script restarts it after 5 seconds. To stop mining, close the window or press `Ctrl+C`.

```bat
REM Manual / advanced run
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker workername
```

## Third-Party Mining Software

These miners are built and maintained by independent projects. Supported GPUs, dev fees and command options are as listed on each project's releases page. The examples below were tested on PF Pool. Check the project's releases page before switching versions.

Before running an example command on Windows, download the Windows package from that miner's releases page.

In HiveOS, QTC maps to a different coin by default (Qubitcoin, algorithm qhash). After importing a flight sheet, make sure **Hash algorithm** is set to the value shown in the example below. Do not select qhash.

### SRBMiner

[SRBMiner releases](https://github.com/doktor83/SRBMiner-Multi/releases)

> In the HiveOS flight sheet, put the algorithm, pool, wallet and worker name all in **Extra config arguments**, using your real wallet address and worker name.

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

[PeakMiner releases](https://github.com/peakminer/peakminer/releases)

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

[OneZeroMiner releases](https://github.com/OneZeroMiner/onezerominer/releases)

> `--no-cert-validation` is required. Without it, the miner cannot connect.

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

[ForgeMiner releases](https://github.com/0xHashRaptor/ForgeMiner/releases)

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

[RGMiner releases](https://github.com/Printscan/rgminer/releases)

> Only plain (unencrypted) `stratum+tcp://` connections work.
> By default it runs a CMP unlock and locks memory clock to 405 MHz. If you don't need this, add `--no-cmp-unlock --mem-control off`.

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

[KRig releases](https://github.com/kryptex/krig-miner/releases)

> In the HiveOS flight sheet, **Extra config arguments** must include `--coin quantus`.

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

[BzMiner releases](https://github.com/bzminer/bzminer/releases)

> By default it also mines on the CPU. Add `--cpu 0` to mine on GPUs only.
> Select GPUs by PCI address (for example `--devices 81:00`). Selecting by index is off by one, because the CPU is counted as a device.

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

[hetzi-miner releases](https://github.com/hetzi-miner/hetzi-miner/releases)

> Only plain (unencrypted) `stratum+tcp://` connections work.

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

[kobold-miner releases](https://github.com/kobold-dev/kobold-miner/releases)

> Use `qpow` as the algorithm on the command line, and `quantus` in the HiveOS flight sheet.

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

[Fl4shMiner releases](https://github.com/Fl4sh9174/Fl4shMiner/releases)

> Supports RTX 30 / 40 / 50 series only.
> Use `quantus.pearlfortune.org:7000` as the pool address as is. Do not add `stratum+ssl://`.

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
