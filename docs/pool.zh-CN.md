# PF 矿池

[English](./pool.md) | [简体中文](./pool.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

## 连接地址

**PRL**

| 地区 | PRL 矿池地址（所有矿工） |
| --- | --- |
| 全球 | `global.pearlfortune.org:443` |
| 日本 | `jp.pearlfortune.org:443` |

**QTC**：所有软件都用 `quantus.pearlfortune.org:7000`，见 [QTC 教程](./quantus.zh-CN.md)。

PRL 的 443 端口支持 SSL，不需要密码。不过请按各示例的写法填地址，有些软件改了前缀会连不上。

## 矿池手续费（PRL）

| 结算方式 | 手续费 | 怎么算 |
| --- | --- | --- |
| **PPS**（默认） | **4%** | 按提交的算力固定单价结算，收入稳定 |
| **PPLNS** | **2%** | 按份额分配矿池实际挖到的区块，收入随运气波动 |

最低支付 **1 PRL**。最新费率以[矿池网站](https://pearlfortune.org/pearl/)为准。

要切换结算方式，请到 [Discord](https://discord.gg/s6Hpcer4rK) 联系管理员。

## 矿池手续费（QTC）

| 结算方式 | 手续费 |
| --- | ---: |
| FPPS（默认） | 5% |
| PPLNS | 2% |

每小时支付一次，最低支付 **0.1 QTC**。最新费率以[矿池官网](https://pearlfortune.org/)为准。切换结算方式请联系 [Discord](https://discord.gg/s6Hpcer4rK) 管理员。

## 连不上 PF 矿池时

命令里多写几个 `--proxy` 就是备用矿池，例如 PRL 同时写 `global.pearlfortune.org:443` 和 `jp.pearlfortune.org:443`。主矿池断开约 60 秒后切到下一个，恢复后切回。软件只在你填写的矿池之间切换，不会自动加入其他矿池。

## 查看收益

在 [pearlfortune.org](https://pearlfortune.org/) 查询你的收款地址，可以看到矿机、份额、入账和支付记录。
