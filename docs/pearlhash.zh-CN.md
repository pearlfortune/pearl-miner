# Pearl (PRL)

[English](./pearlhash.md) | [简体中文](./pearlhash.zh-CN.md)　·　[命令生成器](https://miner.pearlfortune.org/zh/)

命令里的 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址（`prl1` 开头）。还没有地址？可以用官方[网页钱包](https://compute.pearlresearch.ai/)或[电脑钱包](https://github.com/pearl-research-labs/pearl/releases?q=pearl-wallet&expanded=true#release-pearl-wallet-v3.0.0)创建，也可以用交易所的 PRL 充值地址。

可以写多个 `--proxy`：第一个是主地址，其余是备用，主地址断开 60 秒后切到下一个。有多个区域的矿池，选离你近的区域当主地址。

| 矿池 | 软件抽水 | `--address` 填 | 链接 |
| --- | ---: | --- | --- |
| [PF Pool](#pf-pool) · **推荐** | **0%** | PRL 收款地址 | [官网](https://pearlfortune.org/pearl/) · [手续费与结算](./pool.zh-CN.md#矿池手续费prl) |
| [Kryptex](#kryptex) | 1% | PRL 收款地址 | [官网](https://pool.kryptex.com/prl) |
| [Peryn](#peryn) | 1% | PRL 收款地址 | [官网](https://peryn.ai/) |
| [F2Pool](#f2pool) | 1% | F2Pool 账号名 | [官网](https://www.f2pool.com/coin/pearl) |
| [HeroMiners](#herominers) | 1% | PRL 收款地址 | [官网](https://pearl.herominers.com/) |
| [LuckyPool](#luckypool) | 1% | PRL 收款地址 | [官网](https://pearl.luckypool.io/) |

## PF Pool

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "PF_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "global.pearlfortune.org:443",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--proxy jp.pearlfortune.org:443"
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Kryptex

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "Kryptex_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://prl.kryptex.network:8048",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": ""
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Peryn

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "Peryn_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://pool.peryn.ai:3443",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": ""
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## F2Pool

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**HiveOS**

将 JSON 中的 `YOUR_F2POOL_ACCOUNT` 换成账号名，保留 `%WORKER_NAME%`，再导入飞行表。

```json
{
  "name": "F2Pool_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://pearl.f2pool.com:5500",
        "miner": "pearlfortune",
        "template": "YOUR_F2POOL_ACCOUNT.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": ""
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

## HeroMiners

其他区域：`stratum+tcp://fi.pearl.herominers.com:1200` 芬兰、`stratum+tcp://fr.pearl.herominers.com:1200` 法国、`stratum+tcp://ru.pearl.herominers.com:1200` 俄罗斯、`stratum+tcp://us.pearl.herominers.com:1200` 美国、`stratum+tcp://br.pearl.herominers.com:1200` 巴西、`stratum+tcp://hk.pearl.herominers.com:1200` 香港、`stratum+tcp://sg.pearl.herominers.com:1200` 新加坡、`stratum+tcp://jp.pearl.herominers.com:1200` 日本

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy stratum+tcp://de.pearl.herominers.com:1200 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+tcp://de.pearl.herominers.com:1200 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "HeroMiners_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://de.pearl.herominers.com:1200",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": ""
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy stratum+tcp://de.pearl.herominers.com:1200 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

## LuckyPool

其他区域：`stratum+tcp://pearl-pl.luckypool.io:3360` 波兰、`stratum+tcp://pearl-tr.luckypool.io:3360` 土耳其、`stratum+tcp://pearl-ru.luckypool.io:3360` 俄罗斯、`stratum+tcp://pearl-us-east.luckypool.io:3360` 美国东部、`stratum+tcp://pearl-us-west.luckypool.io:3360` 美国西部、`stratum+tcp://pearl-br.luckypool.io:3360` 巴西、`stratum+tcp://pearl-hk.luckypool.io:3360` 香港、`stratum+tcp://pearl-sg1.luckypool.io:3360` 新加坡、`stratum+tcp://pearl-jp.luckypool.io:3360` 日本、`stratum+tcp://pearl-in.luckypool.io:3360` 印度、`stratum+tcp://pearl-au.luckypool.io:3360` 澳大利亚

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl-eu1.luckypool.io:3360 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --proxy stratum+tcp://pearl-eu1.luckypool.io:3360 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 PRL 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "LuckyPool_PRL",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://pearl-eu1.luckypool.io:3360",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": ""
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
  --name pearl-miner \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --proxy stratum+tcp://pearl-eu1.luckypool.io:3360 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>
