# PF Miner

English | [简体中文](./README.zh-CN.md)

Mine Pearl, Quantus, Tenrai and Proxima with NVIDIA GPUs on Linux, Windows, HiveOS and Docker.

**[Download latest](https://github.com/pearlfortune/pearl-miner/releases/latest)** · [Get started](https://miner.pearlfortune.org/) · [Discord](https://discord.gg/s6Hpcer4rK)

## Supported algorithms

> #### PF Miner + PF Pool = Miner fee 0%

| Coin     | Algorithm |  Fee | Recommended pool | Commands                    |
| -------- | --------- | ---: | ---------------- | --------------------------- |
| **PRL**  | pearlhash |   1% | [PF Pool](https://pearlfortune.org/pearl/) | [View](./docs/pearlhash.md) |
| **QTC**  | quantus   |   2% | PF Pool          | [View](./docs/quantus.md)   |
| **TRAI** | tenrai    |   1% | InnovPool        | [View](./docs/tenrai.md)    |
| **PROX** | proxima   |   1% | InnovPool        | [View](./docs/proxima.md)   |

## Features

- **Power saving** reduced power draw by about 2–7% in PRL tests on RTX 50 cards with locked core clocks.
- **Overclocking** lets you set clocks, power limits and fan speeds per GPU on Linux.
- **GPU isolation** keeps the other cards mining when one hangs.
- **Pool failover** switches to a backup when the primary pool goes offline and returns when it recovers.

## Common options

- `-a` Choose `pearlhash`, `quantus`, `tenrai` or `proxima`
- `--proxy` Pool address. Repeat to add backups
- `--address` Payout address or pool account
- `--worker` Worker name. Defaults to the hostname
- `--gpu-devices` Select GPUs, for example `0,2`. Defaults to all
- `--tui` Open the live terminal dashboard

## Overclocking

**Linux with root access only.**

| Option | What it does |
| --- | --- |
| `--gpu-plimit W` | Power limit |
| `--gpu-cclock MHz` | Lock the core clock |
| `--gpu-coffset MHz` | Core clock offset. Negative values are allowed |
| `--gpu-mclock MHz` | Lock the memory clock |
| `--gpu-moffset MHz` | Memory clock offset. Negative values are allowed |
| `--gpu-fan %` | Fixed fan speed, 0 to 100. **`0` stops the fans** |
| `--power-save 0-3` | Power saving level, PRL only. See [Power saving](./docs/power-save.md) |
| `--gpu-reset-oc` | Reset the GPU to its defaults before your settings are applied |
| `--gpu-disable-oc` | Ignore all overclocking options |

#### Examples

Append one set of options to the end of your command. These values only show the syntax. Adjust them for your GPU model.

**All GPUs** · Set a 250 W power limit, lock the core at 2900 MHz and apply a +600 MHz offset.

```sh
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600
```

**Per GPU** · Separate values with commas in GPU order. `*` leaves a card unchanged. This example skips the first card and locks the second and third at 2540 and 1800 MHz.

```sh
--gpu-cclock '*,2540,1800'
```

## More guides

[Power saving](./docs/power-save.md) · [Advanced options](./docs/options.md) · [Setup guides](https://miner.pearlfortune.org/#guides) · [Found PF Miner you did not install?](./docs/not-installed.md)
