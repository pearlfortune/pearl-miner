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

Check the Pool Share card on the [PRL pool overview](https://pearlfortune.org/pearl/) for current PPS and PPLNS rates. PF Miner waives its software fee on PF Pool. The pool still charges a fee for the selected payout mode.

| Payout mode | How it pays |
| --- | --- |
| **PPS** (default) | A fixed rate per accepted share |
| **PPLNS** | A share of the blocks the pool finds. Income varies with block luck |

The minimum payout is **1 PRL**. To switch modes, contact an admin on [Discord](https://discord.gg/s6Hpcer4rK).

## Pool fees (QTC)

Check the Pool Share card on the [QTC pool overview](https://pearlfortune.org/quantus/) for current FPPS and PPLNS rates. The default is **FPPS**. To switch to **PPLNS**, contact an admin on [Discord](https://discord.gg/s6Hpcer4rK).

Payouts run hourly with a **0.1 QTC** minimum.

## If PF Pool cannot be reached

Add more `--proxy` options to set backup pools, for example both `global.pearlfortune.org:443` and `jp.pearlfortune.org:443` for PRL. The miner switches to the next one after about 60 seconds offline and goes back when the main pool recovers. It only switches between the pools you list and never adds others on its own.

## Track your earnings

Look up your payout address on [pearlfortune.org](https://pearlfortune.org/). You can see your workers, shares, credits and payouts.
