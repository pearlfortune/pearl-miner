# PF Miner

[English](./README.md) | 简体中文

使用 NVIDIA 显卡挖 Pearl、Quantus、Tenrai 和 Proxima，支持 Linux、Windows、HiveOS 和 Docker。

**[下载最新版](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [快速上手](https://miner.pearlfortune.org/zh/) · [Discord](https://discord.gg/s6Hpcer4rK)

## 支持的算法

> #### PF Miner + PF Pool = Miner fee 0%

| 币种     | 算法      |  Fee | 推荐矿池  | 启动命令                              |
| -------- | --------- | ---: | --------- | ------------------------------------- |
| **PRL**  | pearlhash |   1% | [PF 矿池](https://pearlfortune.org/pearl/) | [查看命令](./docs/pearlhash.zh-CN.md) |
| **QTC**  | quantus   |   2% | PF 矿池   | [查看命令](./docs/quantus.zh-CN.md)   |
| **TRAI** | tenrai    |   1% | InnovPool | [查看命令](./docs/tenrai.zh-CN.md)    |
| **PROX** | proxima   |   1% | InnovPool | [查看命令](./docs/proxima.zh-CN.md)   |

## 功能特点

- **省电模式**　RTX 50 系锁定核心频率后，挖 PRL 实测省电约 2%～7%。
- **显卡超频**　Linux 下可逐卡设置频率、功耗上限和风扇转速。
- **故障隔离**　单张显卡卡死时，其他显卡继续挖矿。
- **备用矿池**　主矿池断开后自动切换，恢复后切回。

## 常用参数

- `-a`　选择算法：`pearlhash`、`quantus`、`tenrai`、`proxima`
- `--proxy`　矿池地址，重复添加即为备用矿池
- `--address`　收款地址或矿池账号
- `--worker`　矿机名，默认用主机名
- `--gpu-devices`　选择显卡，例如 `0,2`，默认全部
- `--tui`　打开终端实时面板

## 显卡超频

**仅限 Linux，需要 root 权限。**

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100。**`0` 会让风扇停转** |
| `--power-save 0-3` | 省电档位，只用于 PRL，详见[省电模式](./docs/power-save.zh-CN.md) |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |

#### 使用示例

将以下一组参数追加到启动命令末尾。数值仅演示写法，请按显卡型号调整。

**所有显卡**　功耗上限 250 W，核心锁定 2900 MHz，偏移 +600 MHz。

```sh
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600
```

**按卡设置**　按显卡顺序用逗号分隔，`*` 表示不改。以下示例跳过第 1 张卡，第 2、3 张分别锁定 2540 和 1800 MHz。

```sh
--gpu-cclock '*,2540,1800'
```

## 进阶使用

[省电模式](./docs/power-save.zh-CN.md) · [高级参数](./docs/options.zh-CN.md) · [安装教程](https://miner.pearlfortune.org/zh/#guides) · [电脑上出现了没装过的 PF Miner？](./docs/not-installed.zh-CN.md)
