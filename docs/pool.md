# PF Pool

[English](./pool.md) | [简体中文](./pool.zh-CN.md)　·　[Home](../README.md)

## Addresses

**PRL**

| Region | PRL endpoint for all miners |
| --- | --- |
| Global | `global.pearlfortune.org:443` |
| Japan | `jp.pearlfortune.org:443` |

**QTC:** `quantus.pearlfortune.org:7000` for every miner. See the [QTC guide](./quantus.md).

The PRL endpoint on port 443 supports SSL, and no password is needed. Still, use the address exactly as each example shows it, because some miners fail when the prefix is changed.

## Pool fees (PRL)

| Payout mode | Pool fee | How it pays |
| --- | --- | --- |
| **PPS** (default) | **4%** | Paid at a fixed rate for the hashrate you submit. Income is steady |
| **PPLNS** | **2%** | A share of the blocks the pool finds. Income varies with luck |

The minimum payout is **1 PRL**. Current fees are shown on the [pool website](https://pearlfortune.org/pearl/).

To switch modes, contact an admin in [Discord](https://discord.gg/s6Hpcer4rK).

## Pool fees (QTC)

| Payout mode | Pool fee |
| --- | ---: |
| FPPS (default) | 5% |
| PPLNS | 2% |

Payouts run hourly with a **0.1 QTC** minimum. Check the [pool website](https://pearlfortune.org/) for current fees. To change payout modes, contact an admin on [Discord](https://discord.gg/s6Hpcer4rK).

## If PF Pool cannot be reached

Add more `--proxy` options to set backup pools, for example both `global.pearlfortune.org:443` and `jp.pearlfortune.org:443` for PRL. The miner switches to the next one after about 60 seconds offline and goes back when the main pool recovers. It only switches between the pools you list and never adds others on its own.

## Track your earnings

Look up your payout address on [pearlfortune.org](https://pearlfortune.org/). You can see your workers, shares, credits and payouts.
