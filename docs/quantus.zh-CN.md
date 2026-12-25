# Quantus (QTC)

[English](./quantus.md) | [简体中文](./quantus.zh-CN.md)　·　[命令生成器](https://miner.pearlfortune.org/zh/)

命令里的 `YOUR_QTC_ADDRESS` 换成你的 QTC 收款地址。请勿使用 PRL 地址。

可以写多个 `--proxy`：第一个是主地址，其余是备用，主地址断开 60 秒后切到下一个。有多个区域的矿池，选离你近的区域当主地址。

| 矿池 | 软件抽水 | `--address` 填 | 链接 |
| --- | ---: | --- | --- |
| [PF Pool](#pf-pool) · **推荐** | **0%** | QTC 收款地址 | [官网](https://pearlfortune.org/quantus/) · [手续费与结算](./pool.zh-CN.md#矿池手续费qtc) |
| [Kryptex](#kryptex) | 2% | QTC 收款地址 | [官网](https://pool.kryptex.com/qtc) |
| [LuckyPool](#luckypool) | 2% | QTC 收款地址 | [官网](https://quantus.luckypool.io/) |
| [HeroMiners](#herominers) | 2% | QTC 收款地址 | [官网](https://quantus.herominers.com/) |
| [2Miners](#2miners) | 2% | QTC 收款地址 | [官网](https://2miners.com/qtc-mining-pool) |
| [F2Pool](#f2pool) | 2% | F2Pool 账号名 | [官网](https://www.f2pool.com/coin/quantus) |

## PF Pool

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "PF_QTC",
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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Kryptex

其他区域：`qtc-eu.kryptex.network:8049` 欧洲、`qtc-us.kryptex.network:8049` 美国、`qtc-br.kryptex.network:8049` 巴西、`qtc-ru.kryptex.network:8049` 俄罗斯、`qtc-ae.kryptex.network:8049` 阿联酋、`qtc-hk.kryptex.network:8049` 香港、`qtc-sg.kryptex.network:8049` 新加坡

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy qtc.kryptex.network:8049 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy qtc.kryptex.network:8049 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "Kryptex_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "qtc.kryptex.network:8049",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy qtc.kryptex.network:8049 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

## LuckyPool

其他区域：`pl.lproute.com:5660` 波兰、`tr.lproute.com:5660` 土耳其、`ru.lproute.com:5660` 俄罗斯、`us-east.lproute.com:5660` 美国东部、`us-west.lproute.com:5660` 美国西部、`ca.lproute.com:5660` 加拿大、`br.lproute.com:5660` 巴西、`hk.lproute.com:5660` 香港、`sg.lproute.com:5660` 新加坡、`jp.lproute.com:5660` 日本、`id.lproute.com:5660` 印度尼西亚、`in.lproute.com:5660` 印度、`au.lproute.com:5660` 澳大利亚

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy eu.lproute.com:5660 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy eu.lproute.com:5660 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "LuckyPool_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "eu.lproute.com:5660",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy eu.lproute.com:5660 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

## HeroMiners

其他区域：`stratum+tcp://fi.quantus.herominers.com:1155` 芬兰、`stratum+tcp://fr.quantus.herominers.com:1155` 法国、`stratum+tcp://ru.quantus.herominers.com:1155` 俄罗斯、`stratum+tcp://us.quantus.herominers.com:1155` 美国、`stratum+tcp://br.quantus.herominers.com:1155` 巴西、`stratum+tcp://hk.quantus.herominers.com:1155` 香港、`stratum+tcp://sg.quantus.herominers.com:1155` 新加坡、`stratum+tcp://jp.quantus.herominers.com:1155` 日本

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy stratum+tcp://de.quantus.herominers.com:1155 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://de.quantus.herominers.com:1155 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "HeroMiners_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://de.quantus.herominers.com:1155",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy stratum+tcp://de.quantus.herominers.com:1155 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

## 2Miners

其他区域：`stratum+tcp://us-qtc.2miners.com:3636` 美国、`stratum+tcp://asia-qtc.2miners.com:3636` 亚洲

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy stratum+tcp://qtc.2miners.com:3636 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://qtc.2miners.com:3636 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "2Miners_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://qtc.2miners.com:3636",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy stratum+tcp://qtc.2miners.com:3636 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

## F2Pool

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy stratum+tcp://qtc.f2pool.com:4500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://qtc.f2pool.com:4500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**HiveOS**

将 JSON 中的 `YOUR_F2POOL_ACCOUNT` 换成账号名，保留 `%WORKER_NAME%`，再导入飞行表。

```json
{
  "name": "F2Pool_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://qtc.f2pool.com:4500",
        "miner": "pearlfortune",
        "template": "YOUR_F2POOL_ACCOUNT.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d \
  --name pearl-miner-qtc \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm quantus \
  --proxy stratum+tcp://qtc.f2pool.com:4500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>
