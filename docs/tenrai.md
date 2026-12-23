# Tenrai (TRAI)

[English](./tenrai.md) | [简体中文](./tenrai.zh-CN.md)　·　[Command builder](https://miner.pearlfortune.org/)

Replace `YOUR_TRAI_ADDRESS` in the commands with your TRAI payout address (starts with `trai1`). No address yet? Create one in the official [web wallet](https://wallet.tenrai-technologies.org/).

Tenrai mines on GPUs only. It supports GeForce, CMP and workstation cards. Each GPU holds a 2 GB dataset plus working buffers. Tesla V100 and TITAN V need the CUDA 12 binary (`miner-cuda12`). Other data center GPUs (T4, A100, H100 and so on) are not supported. Pool addresses must use TLS (`stratum+tls://`).

You can pass several `--proxy` options: the first is the main address and the rest are backups; the miner switches to the next one after 60 seconds offline. For pools with several regions, use the nearest region as the main address.

| Pool | Miner fee | `--address` | Links |
| --- | ---: | --- | --- |
| [InnovPool](#innovpool) · **Recommended** | 1% | TRAI payout address | [Website](https://trai.innovpool.com/) |
| [Suprnova](#suprnova) | 1% | TRAI payout address | [Website](https://trai.suprnova.cc/) |
| [AriaPool](#ariapool) | 1% | TRAI payout address | [Website](https://pool.ariabrain.com/trai.html) |
| [Tenrai Pool](#tenrai-pool) | 1% | TRAI payout address | [Website](https://pool.tenrai-technologies.org/) |

## InnovPool

Other regions: `stratum+tls://fast-hk2.innovpool.com:24243` Hong Kong 2 · `stratum+tls://fast-eu1.innovpool.com:24243` Europe 1 · `stratum+tls://fast-eu2.innovpool.com:24243` Europe 2 · `stratum+tls://fast-us1.innovpool.com:24243` USA 1 · `stratum+tls://fast-us2.innovpool.com:24243` USA 2

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://fast-hk1.innovpool.com:24243 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://fast-hk1.innovpool.com:24243 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your TRAI wallet and apply it to the rig. Keep `%WAL%` in the template.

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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--algorithm tenrai"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d \
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --algorithm tenrai \
  --proxy stratum+tls://fast-hk1.innovpool.com:24243 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Suprnova

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://trai.suprnova.cc:8686 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://trai.suprnova.cc:8686 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your TRAI wallet and apply it to the rig. Keep `%WAL%` in the template.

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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--algorithm tenrai"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d \
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --algorithm tenrai \
  --proxy stratum+tls://trai.suprnova.cc:8686 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## AriaPool

Other regions: `stratum+tls://hk.trai.ariabrain.com:28741` Hong Kong · `stratum+tls://sg.trai.ariabrain.com:28741` Singapore · `stratum+tls://us.trai.ariabrain.com:28741` USA

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://trai.ariabrain.com:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://trai.ariabrain.com:28741 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your TRAI wallet and apply it to the rig. Keep `%WAL%` in the template.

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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--algorithm tenrai"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d \
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --algorithm tenrai \
  --proxy stratum+tls://trai.ariabrain.com:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>

## Tenrai Pool

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune
"$(./pick-miner.sh)" \
  --algorithm tenrai \
  --proxy stratum+tls://pool.tenrai-technologies.org:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm tenrai --proxy stratum+tls://pool.tenrai-technologies.org:28741 --address YOUR_TRAI_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your TRAI wallet and apply it to the rig. Keep `%WAL%` in the template.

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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--algorithm tenrai"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d \
  --name pearl-miner-trai \
  --restart unless-stopped \
  --gpus all \
  pearlfortune/pearl-miner:v2.4.10 \
  --algorithm tenrai \
  --proxy stratum+tls://pool.tenrai-technologies.org:28741 \
  --address YOUR_TRAI_ADDRESS \
  --worker "$(hostname)"
```

</details>
