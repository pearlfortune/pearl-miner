# Tenrai (TRAI)

[English](./tenrai.md) | [简体中文](./tenrai.zh-CN.md)　·　[命令生成器](https://miner.pearlfortune.org/zh/)

命令里的 `YOUR_TRAI_ADDRESS` 换成你的 TRAI 收款地址（`trai1` 开头）。还没有地址？可以用官方[网页钱包](https://wallet.tenrai-technologies.org/)创建。

Tenrai 只用显卡挖，支持 GeForce、CMP 和工作站显卡。每张卡的数据集占 2 GB 显存，另外还要工作缓冲。Tesla V100 和 TITAN V 要用 CUDA 12 版本（`miner-cuda12`），其他数据中心显卡（T4、A100、H100 等）不支持。矿池地址都要用 TLS 加密连接（`stratum+tls://`）。

可以写多个 `--proxy`：第一个是主地址，其余是备用，主地址断开 60 秒后切到下一个。有多个区域的矿池，选离你近的区域当主地址。

| 矿池 | 软件抽水 | `--address` 填 | 链接 |
| --- | ---: | --- | --- |
| [InnovPool](#innovpool) · **推荐** | 1% | TRAI 收款地址 | [官网](https://trai.innovpool.com/) |
| [Suprnova](#suprnova) | 1% | TRAI 收款地址 | [官网](https://trai.suprnova.cc/) |
| [AriaPool](#ariapool) | 1% | TRAI 收款地址 | [官网](https://pool.ariabrain.com/trai.html) |
| [Tenrai Pool](#tenrai-pool) | 1% | TRAI 收款地址 | [官网](https://pool.tenrai-technologies.org/) |

## InnovPool

其他区域：`stratum+tls://fast-hk2.innovpool.com:24243` 香港 2、`stratum+tls://fast-eu1.innovpool.com:24243` 欧洲 1、`stratum+tls://fast-eu2.innovpool.com:24243` 欧洲 2、`stratum+tls://fast-us1.innovpool.com:24243` 美国 1、`stratum+tls://fast-us2.innovpool.com:24243` 美国 2

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://fast-hk1.innovpool.com:24243 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://fast-hk1.innovpool.com:24243 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 TRAI 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "InnovPool_TRAI",
  "isFavorite": false,
  "items": [
    {
      "coin": "TRAI",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tls://fast-hk1.innovpool.com:24243",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm tenrai"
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
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm tenrai \
  --proxy stratum+tls://fast-hk1.innovpool.com:24243 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Suprnova

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://trai.suprnova.cc:8686 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://trai.suprnova.cc:8686 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 TRAI 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "Suprnova_TRAI",
  "isFavorite": false,
  "items": [
    {
      "coin": "TRAI",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tls://trai.suprnova.cc:8686",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm tenrai"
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
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm tenrai \
  --proxy stratum+tls://trai.suprnova.cc:8686 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## AriaPool

其他区域：`stratum+tls://hk.trai.ariabrain.com:28741` 香港、`stratum+tls://sg.trai.ariabrain.com:28741` 新加坡、`stratum+tls://us.trai.ariabrain.com:28741` 美国

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://trai.ariabrain.com:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://trai.ariabrain.com:28741 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 TRAI 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "AriaPool_TRAI",
  "isFavorite": false,
  "items": [
    {
      "coin": "TRAI",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tls://trai.ariabrain.com:28741",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm tenrai"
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
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm tenrai \
  --proxy stratum+tls://trai.ariabrain.com:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Tenrai Pool

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://pool.tenrai-technologies.org:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://pool.tenrai-technologies.org:28741 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

导入飞行表，选择 TRAI 钱包并应用到矿机。保留 `%WAL%` 占位符。

```json
{
  "name": "Tenrai Pool_TRAI",
  "isFavorite": false,
  "items": [
    {
      "coin": "TRAI",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tls://pool.tenrai-technologies.org:28741",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm tenrai"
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
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.11 \
  --algorithm tenrai \
  --proxy stratum+tls://pool.tenrai-technologies.org:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>
