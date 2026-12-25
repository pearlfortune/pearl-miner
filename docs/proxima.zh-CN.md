# Proxima (PROX)

[English](./proxima.md) | [简体中文](./proxima.zh-CN.md)　·　[命令生成器](https://miner.pearlfortune.org/zh/)

## InnovPool

软件抽水 **1%**　·　[矿池官网](https://innovpool.com/)

将 `0xYOUR_ACCOUNT_ID` 换成你的账户 ID（`0x` 加 64 位十六进制数）。挖 PROX 时请移除超频参数。

<details>
<summary>启动命令</summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz
tar xzf pearlfortune-v2.4.11.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm proxima \
  --proxy fast-hk1.innovpool.com:19701 \
  --proxy fast-hk2.innovpool.com:19701 \
  --proxy hk.innovpool.com:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

**Windows**

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/miner-windows-v2.4.11.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm proxima --proxy fast-hk1.innovpool.com:19701 --proxy fast-hk2.innovpool.com:19701 --proxy hk.innovpool.com:19701 --address 0xYOUR_ACCOUNT_ID --worker rig01
```

**HiveOS**

导入飞行表，选择 PROX 钱包并应用到矿机。保留 `%WAL%` 占位符。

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
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.11/pearlfortune-v2.4.11.tar.gz",
        "user_config": "--algorithm proxima"
      },
      "pool_geo": []
    }
  ]
}
```

**Docker**

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.11 \
  --algorithm proxima \
  --proxy fast-hk1.innovpool.com:19701 \
  --proxy fast-hk2.innovpool.com:19701 \
  --proxy hk.innovpool.com:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

</details>
