# Pearl (PRL)

[English](./pearlhash.md) | [简体中文](./pearlhash.zh-CN.md)　·　[Command builder](https://miner.pearlfortune.org/)

Replace `YOUR_PRL_ADDRESS` in the commands with your PRL payout address (starts with `prl1`). No address yet? Create one in the official [web wallet](https://compute.pearlresearch.ai/) or [desktop wallet](https://github.com/pearl-research-labs/pearl/releases?q=pearl-wallet&expanded=true#release-pearl-wallet-v3.0.0), or use a PRL deposit address from an exchange.

You can pass several `--proxy` options: the first is the main address and the rest are backups; the miner switches to the next one after 60 seconds offline. For pools with several regions, use the nearest region as the main address.

| Pool | Miner fee | `--address` | Links |
| --- | ---: | --- | --- |
| [PF Pool](#pf-pool) · **Recommended** | **0%** | PRL payout address | [Website](https://pearlfortune.org/pearl/) · [Pool fees and payouts](./pool.md#pool-fees-prl) |
| [Kryptex](#kryptex) | 1% | PRL payout address | [Website](https://pool.kryptex.com/prl) |
| [Peryn](#peryn) | 1% | PRL payout address | [Website](https://peryn.ai/) |
| [F2Pool](#f2pool) | 1% | F2Pool account name | [Website](https://www.f2pool.com/coin/pearl) |
| [HeroMiners](#herominers) | 1% | PRL payout address | [Website](https://pearl.herominers.com/) |
| [LuckyPool](#luckypool) | 1% | PRL payout address | [Website](https://pearl.luckypool.io/) |

## PF Pool

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**HiveOS**

Replace `YOUR_F2POOL_ACCOUNT` in the JSON with your account name. Keep `%WORKER_NAME%` and import the flight sheet.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `stratum+tcp://fi.pearl.herominers.com:1200` Finland · `stratum+tcp://fr.pearl.herominers.com:1200` France · `stratum+tcp://ru.pearl.herominers.com:1200` Russia · `stratum+tcp://us.pearl.herominers.com:1200` USA · `stratum+tcp://br.pearl.herominers.com:1200` Brazil · `stratum+tcp://hk.pearl.herominers.com:1200` Hong Kong · `stratum+tcp://sg.pearl.herominers.com:1200` Singapore · `stratum+tcp://jp.pearl.herominers.com:1200` Japan

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+tcp://de.pearl.herominers.com:1200 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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

Other regions: `stratum+tcp://pearl-pl.luckypool.io:3360` Poland · `stratum+tcp://pearl-tr.luckypool.io:3360` Turkey · `stratum+tcp://pearl-ru.luckypool.io:3360` Russia · `stratum+tcp://pearl-us-east.luckypool.io:3360` US East · `stratum+tcp://pearl-us-west.luckypool.io:3360` US West · `stratum+tcp://pearl-br.luckypool.io:3360` Brazil · `stratum+tcp://pearl-hk.luckypool.io:3360` Hong Kong · `stratum+tcp://pearl-sg1.luckypool.io:3360` Singapore · `stratum+tcp://pearl-jp.luckypool.io:3360` Japan · `stratum+tcp://pearl-in.luckypool.io:3360` India · `stratum+tcp://pearl-au.luckypool.io:3360` Australia

<details>
<summary>Start commands</summary>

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

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --proxy stratum+tcp://pearl-eu1.luckypool.io:3360 --address YOUR_PRL_ADDRESS --worker rig01
```

**HiveOS**

Import the flight sheet, select your PRL wallet and apply it to the rig. Keep `%WAL%` in the template.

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

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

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
