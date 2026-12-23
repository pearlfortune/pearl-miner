# Proxima (PROX)

[English](./proxima.md) | [简体中文](./proxima.zh-CN.md)　·　[Command builder](https://miner.pearlfortune.org/)

## InnovPool

Miner fee **1%** · [Pool website](https://innovpool.com/)

Replace `0xYOUR_ACCOUNT_ID` with your account ID (`0x` followed by 64 hexadecimal digits). Remove overclocking options for PROX.

<details>
<summary>Start commands</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz
tar xzf pearlfortune-v2.4.10.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm proxima \
  --proxy fast-hk1.innovpool.com:19701 \
  --proxy fast-hk2.innovpool.com:19701 \
  --proxy hk.innovpool.com:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

**Windows**

Extract the [Windows ZIP](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/miner-windows-v2.4.10.zip) and open Command Prompt in that folder. Replace `rig01` with your worker name.

```bat
miner.exe --algorithm proxima --proxy fast-hk1.innovpool.com:19701 --proxy fast-hk2.innovpool.com:19701 --proxy hk.innovpool.com:19701 --address 0xYOUR_ACCOUNT_ID --worker rig01
```

**HiveOS**

Import the flight sheet, select your PROX wallet and apply it to the rig. Keep `%WAL%` in the template.

```json
{
  "name": "innovpool_PROX",
  "isFavorite": false,
  "items": [
    {
      "coin": "PROX",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "fast-hk1.innovpool.com:19701",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.10/pearlfortune-v2.4.10.tar.gz",
        "user_config": "--algorithm proxima"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

Install the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html) first.

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.10 \
  --algorithm proxima \
  --proxy fast-hk1.innovpool.com:19701 \
  --proxy fast-hk2.innovpool.com:19701 \
  --proxy hk.innovpool.com:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

</details>
