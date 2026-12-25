# Quantus (QTC)

[English](./quantus.md) | [简体中文](./quantus.zh-CN.md)　·　[Command builder](https://miner.pearlfortune.org/)

Replace `YOUR_QTC_ADDRESS` in the commands with your QTC payout address. A PRL address will not work.

You can pass several `--proxy` options: the first is the main address and the rest are backups; the miner switches to the next one after 60 seconds offline. For pools with several regions, use the nearest region as the main address.

| Pool | Miner fee | `--address` | Links |
| --- | ---: | --- | --- |
| [PF Pool](#pf-pool) · **Recommended** | **0%** | QTC payout address | [Website](https://pearlfortune.org/quantus/) · [Pool fees and payouts](./pool.md#pool-fees-qtc) |
| [Kryptex](#kryptex) | 2% | QTC payout address | [Website](https://pool.kryptex.com/qtc) |
| [LuckyPool](#luckypool) | 2% | QTC payout address | [Website](https://quantus.luckypool.io/) |
| [HeroMiners](#herominers) | 2% | QTC payout address | [Website](https://quantus.herominers.com/) |
| [2Miners](#2miners) | 2% | QTC payout address | [Website](https://2miners.com/qtc-mining-pool) |
| [F2Pool](#f2pool) | 2% | F2Pool account name | [Website](https://www.f2pool.com/coin/quantus) |

## PF Pool

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `qtc-eu.kryptex.network:8049` Europe · `qtc-us.kryptex.network:8049` USA · `qtc-br.kryptex.network:8049` Brazil · `qtc-ru.kryptex.network:8049` Russia · `qtc-ae.kryptex.network:8049` UAE · `qtc-hk.kryptex.network:8049` Hong Kong · `qtc-sg.kryptex.network:8049` Singapore

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy qtc.kryptex.network:8049 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `pl.lproute.com:5660` Poland · `tr.lproute.com:5660` Turkey · `ru.lproute.com:5660` Russia · `us-east.lproute.com:5660` US East · `us-west.lproute.com:5660` US West · `ca.lproute.com:5660` Canada · `br.lproute.com:5660` Brazil · `hk.lproute.com:5660` Hong Kong · `sg.lproute.com:5660` Singapore · `jp.lproute.com:5660` Japan · `id.lproute.com:5660` Indonesia · `in.lproute.com:5660` India · `au.lproute.com:5660` Australia

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy eu.lproute.com:5660 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `stratum+tcp://fi.quantus.herominers.com:1155` Finland · `stratum+tcp://fr.quantus.herominers.com:1155` France · `stratum+tcp://ru.quantus.herominers.com:1155` Russia · `stratum+tcp://us.quantus.herominers.com:1155` USA · `stratum+tcp://br.quantus.herominers.com:1155` Brazil · `stratum+tcp://hk.quantus.herominers.com:1155` Hong Kong · `stratum+tcp://sg.quantus.herominers.com:1155` Singapore · `stratum+tcp://jp.quantus.herominers.com:1155` Japan

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://de.quantus.herominers.com:1155 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `stratum+tcp://us-qtc.2miners.com:3636` USA · `stratum+tcp://asia-qtc.2miners.com:3636` Asia

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://qtc.2miners.com:3636 --address YOUR_QTC_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your QTC wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm quantus --proxy stratum+tcp://qtc.f2pool.com:4500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**HiveOS**

Replace `YOUR_F2POOL_ACCOUNT` in the JSON with your account name. Keep `%WORKER_NAME%` and import the flight sheet.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
