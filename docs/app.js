// PF Miner 网站的命令生成器:选币种、矿池、系统,填地址,生成可复制的启动命令
// 写死的版本只作兜底，页面打开后从 GitHub 取最新正式版替换
let V, REL, TGZ, ZIP;
const setVersion = v => { V = v; REL = `https://github.com/pearlfortune/pearl-miner/releases/download/v${V}/`; TGZ = `pearlfortune-v${V}.tar.gz`; ZIP = `miner-windows-v${V}.zip`; };
setVersion('2.4.11');
// 多区域矿池:前缀 + 区域 + 后缀展开成地址,区域名查 AREA;'.' 表示不带区域(矿池按位置分配)
const AREA = { '.': ['自动', 'Auto'], eu: ['欧洲', 'Europe'], eu1: ['欧洲', 'Europe'], de: ['德国', 'Germany'], fi: ['芬兰', 'Finland'], fr: ['法国', 'France'], pl: ['波兰', 'Poland'],
  tr: ['土耳其', 'Turkey'], ru: ['俄罗斯', 'Russia'], ae: ['阿联酋', 'UAE'], us: ['美国', 'USA'], 'us-east': ['美国东部', 'US East'], 'us-west': ['美国西部', 'US West'], ca: ['加拿大', 'Canada'],
  br: ['巴西', 'Brazil'], hk: ['香港', 'Hong Kong'], sg: ['新加坡', 'Singapore'], sg1: ['新加坡', 'Singapore'], jp: ['日本', 'Japan'], hk1: ['香港 1', 'Hong Kong 1'], hk2: ['香港 2', 'Hong Kong 2'], eu2: ['欧洲 2', 'Europe 2'],
  us1: ['美国 1', 'USA 1'], us2: ['美国 2', 'USA 2'], 'hk.': ['香港', 'Hong Kong'], 'sg.': ['新加坡', 'Singapore'], 'us.': ['美国', 'USA'], id: ['印度尼西亚', 'Indonesia'], in: ['印度', 'India'], au: ['澳大利亚', 'Australia'] };
const rg = (pre, post, list) => {
  const keys = list.split(' ');
  return { url: keys.map(k => pre + (k === '.' ? '' : k) + post), area: keys.map(k => AREA[k.replace(/^-/, '')]) };
};
const COINS = {
  prl: { n: 'PRL', alg: '', ph: 'YOUR_PRL_ADDRESS', ex: 'prl1 开头', old: 'Tesla V100', bat: 'start-miner.bat', pools: {
    pf: { n: 'PF 矿池', fee: 0, web: 'https://pearlfortune.org/pearl/', webLabel: 'pearlfortune.org', url: ['global.pearlfortune.org:443', 'jp.pearlfortune.org:443'], area: [['全球', 'Global'], ['日本', 'Japan']], site: 1, rec: 1 },
    kx: { n: 'Kryptex', fee: 1, web: 'https://pool.kryptex.com/prl', url: ['stratum+ssl://prl.kryptex.network:8048'] },
    py: { n: 'Peryn', fee: 1, web: 'https://peryn.ai/', url: ['stratum+ssl://pool.peryn.ai:3443'] },
    f2: { n: 'F2Pool', fee: 1, web: 'https://www.f2pool.com/coin/pearl', url: ['stratum+tcp://pearl.f2pool.com:5500'], acct: 1 },
    hm: { n: 'HeroMiners', fee: 1, web: 'https://pearl.herominers.com/', one: 1, ...rg('stratum+tcp://', '.pearl.herominers.com:1200', 'de fi fr ru us br hk sg jp') },
    lp: { n: 'LuckyPool', fee: 1, web: 'https://pearl.luckypool.io/', one: 1, ...rg('stratum+tcp://pearl-', '.luckypool.io:3360', 'eu1 pl tr ru us-east us-west br hk sg1 jp in au') } } },
  qtc: { n: 'QTC', alg: 'quantus', ph: 'YOUR_QTC_ADDRESS', ex: 'qz 开头', old: 'RTX 20、GTX 16 / 10、CMP、V100、H100', bat: 'start-qtc.bat', pools: {
    pf: { n: 'PF 矿池', fee: 0, web: 'https://pearlfortune.org/quantus', url: ['quantus.pearlfortune.org:7000'], site: 1, rec: 1 },
    kx: { n: 'Kryptex', fee: 2, web: 'https://pool.kryptex.com/qtc', one: 1, ...rg('qtc', '.kryptex.network:8049', '. -eu -us -br -ru -ae -hk -sg') },
    lp: { n: 'LuckyPool', fee: 2, web: 'https://quantus.luckypool.io/', one: 1, ...rg('', '.lproute.com:5660', 'eu pl tr ru us-east us-west ca br hk sg jp id in au') },
    hm: { n: 'HeroMiners', fee: 2, web: 'https://quantus.herominers.com/', one: 1, ...rg('stratum+tcp://', '.quantus.herominers.com:1155', 'de fi fr ru us br hk sg jp') },
    m2: { n: '2Miners', fee: 2, web: 'https://2miners.com/qtc-mining-pool', one: 1, url: ['stratum+tcp://qtc.2miners.com:3636', 'stratum+tcp://us-qtc.2miners.com:3636', 'stratum+tcp://asia-qtc.2miners.com:3636'],
      area: [AREA.eu, AREA.us, ['亚洲', 'Asia']] },
    f2: { n: 'F2Pool', fee: 2, web: 'https://www.f2pool.com/coin/quantus', url: ['stratum+tcp://qtc.f2pool.com:4500'], acct: 1 } } },
  trai: { n: 'TRAI', alg: 'tenrai', ph: 'YOUR_TRAI_ADDRESS', ex: 'trai1 开头', old: 'Tesla V100、TITAN V', pools: {
    iv: { n: 'InnovPool', fee: 1, web: 'https://trai.innovpool.com/', one: 1, rec: 1, url: ['hk1', 'hk2', 'eu1', 'eu2', 'us1', 'us2'].map(k => `stratum+tls://fast-${k}.innovpool.com:24243`),
      area: [AREA.hk1, AREA.hk2, ['欧洲 1', 'Europe 1'], AREA.eu2, AREA.us1, AREA.us2] },
    sn: { n: 'Suprnova', fee: 1, web: 'https://trai.suprnova.cc/', url: ['stratum+tls://trai.suprnova.cc:8686'] },
    ar: { n: 'AriaPool', fee: 1, web: 'https://pool.ariabrain.com/trai.html', one: 1, ...rg('stratum+tls://', 'trai.ariabrain.com:28741', '. hk. sg. us.') },
    tp: { n: 'Tenrai Pool', fee: 1, web: 'https://pool.tenrai-technologies.org/', url: ['stratum+tls://pool.tenrai-technologies.org:28741'] } } },
  prox: { n: 'PROX', alg: 'proxima', ph: 'YOUR_PROX_ADDRESS', ex: '0x 开头', old: 'Tesla V100', noOC: 1, only: ['linux', 'docker'], pools: {
    il: { n: 'InnovPool', fee: 1, web: 'https://prox.innovpool.com/', rec: 1, url: ['fast-hk1.innovpool.com:19701', 'fast-hk2.innovpool.com:19701', 'hk.innovpool.com:19701'] } } } };
const OSES = { linux: 'Linux', windows: 'Windows', hive: 'HiveOS', docker: 'Docker' };
// 顺序同 SuanZu 超频:核心偏移、锁核心、显存偏移、锁显存、功耗、风扇
const OC = { co: ['核心偏移', 'MHz', 'coffset'], cc: ['锁核心频率', 'MHz', 'cclock'], mo: ['显存偏移', 'MHz', 'moffset'], mc: ['锁显存频率', 'MHz', 'mclock'], pl: ['功耗上限', 'W', 'plimit'], fan: ['风扇', '%', 'fan'] };

let st = { coin: 'prl', os: 'linux', pool: 'pf', addr: {}, srv: {}, worker: '', old: false, co: '', cc: '', mo: '', mc: '', pl: '', fan: '' };
try {
  const saved = JSON.parse(localStorage.getItem('pfcmd') || '{}');
  if (Object.hasOwn(COINS, saved.coin) && Object.hasOwn(OSES, saved.os)) {
    for (const key of Object.keys(st)) {
      if (key !== 'addr' && key !== 'srv' && key !== 'pool' && typeof saved[key] === typeof st[key]) st[key] = saved[key];
    }
    for (const key of [...Object.keys(COINS), 'f2']) {
      if (typeof saved.addr?.[key] === 'string') st.addr[key] = saved.addr[key];
    }
    for (const [key, list] of Object.entries(saved.srv || {})) {
      if (Array.isArray(list) && list.every(Number.isInteger)) st.srv[key] = list;
    }
    if (!Object.hasOwn(COINS[st.coin].pools, st.pool)) st.pool = '';
  }
} catch { /* Storage may be disabled. The form still works in memory. */ }
const save = () => { try { localStorage.setItem('pfcmd', JSON.stringify(st)); } catch (e) {} };

// PRL、TRAI 地址自带校验位(bech32m),错一个字就能发现;hrp 是 1 之前的前缀
function bech(a, hrp) {
  a = a.toLowerCase(); let c = 1;
  const A = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l', G = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  const p = v => { const t = c >>> 25; c = ((c & 0x1ffffff) << 5) ^ v; G.forEach((g, i) => { if (t >> i & 1) c ^= g; }); };
  for (const h of hrp) p(h.charCodeAt(0) >> 5);
  p(0);
  for (const h of hrp) p(h.charCodeAt(0) & 31);
  for (const h of a.slice(hrp.length + 1)) { const i = A.indexOf(h); if (i < 0) return false; p(i); }
  return (c >>> 0) === 0x2bc830a3;
}
function addrError(coin, acct, a) {
  if (acct) return /^[A-Za-z0-9_-]{2,40}$/.test(a) ? '' : '账号只能有字母、数字、横线和下划线';
  if (coin === 'prl') return !/^prl1/i.test(a) ? 'PRL 地址以 prl1 开头' : a.length < 40 || !bech(a, 'prl') ? '地址不对，检查有没有抄错或漏字' : '';
  if (coin === 'trai') return !/^trai1/i.test(a) ? 'TRAI 地址以 trai1 开头' : a.length < 40 || !bech(a, 'trai') ? '地址不对，检查有没有抄错或漏字' : '';
  if (coin === 'qtc') return /^qz[1-9A-HJ-NP-Za-km-z]{40,60}$/.test(a) ? '' : 'QTC 地址以 qz 开头，检查有没有抄错或漏字';
  return /^(0x)?[0-9a-fA-F]{64}$/.test(a) ? '' : 'PROX 地址是 64 位十六进制，可以带 0x';
}
const addrKey = () => COINS[st.coin].pools[st.pool]?.acct ? 'f2' : st.coin;
// 勾选的矿池地址,按列表顺序:第一个是主地址,其余是备用;默认全选,至少留一个
const srvKey = () => st.coin + '.' + st.pool;
function picked(p) {
  const list = (st.srv[srvKey()] || []).filter(i => i >= 0 && i < p.url.length).sort((a, b) => a - b);
  return list.length ? list : p.one ? [0] : p.url.map((u, i) => i);
}

// 结果里的 code 是一串片段:字符串原样输出,{k,v} 是用户填的部分
function build() {
  const c = COINS[st.coin];
  if (c.only && !c.only.includes(st.os)) st.os = 'linux';
  if (!c.pools[st.pool]) st.pool = Object.keys(c.pools)[0];
  const p = c.pools[st.pool], os = st.os, raw = (st.addr[addrKey()] || '').trim(), err = raw ? addrError(st.coin, p.acct, raw) : '';
  const ph = p.acct ? 'YOUR_F2POOL_ACCOUNT' : c.ph, addr = { k: 'addr', v: raw && !err ? raw : ph };
  const wErr = /^[A-Za-z0-9_.-]*$/.test(st.worker) ? '' : '只能用英文字母、数字、点、横线和下划线';
  const worker = { k: 'worker', v: st.worker && !wErr ? st.worker : os === 'windows' ? 'rig01' : '"$(hostname)"' };
  const NL = ' \\\n  ', r = { c, p, os, raw, err, wErr, ph, label: p.acct ? 'F2Pool 账号' : `${c.n} 收款地址`, needAddr: os !== 'hive' || !!p.acct,
    needWorker: os !== 'hive', canOld: os === 'linux', canOC: (os === 'linux' || os === 'hive') && !c.noOC, before: null, after: '', lang: '终端' };
  const urls = picked(p).map(i => p.url[i]);
  const ocSet = r.canOC ? Object.keys(OC).filter(k => st[k] && validOC(k, st[k])) : [];
  r.urls = urls;
  const args = [...(c.alg ? [NL, `--algorithm ${c.alg}`] : []), ...urls.flatMap(u => [NL, `--proxy ${u}`]), NL, '--address ', addr, NL, '--worker ', worker];
  if (os === 'linux') {
    for (const k of ocSet) args.push(NL, `--gpu-${OC[k][2]} `, { k, v: st[k] });
    r.code = [`wget ${REL}${TGZ}\ntar xzf ${TGZ} && cd pearlfortune\n`, st.old ? './miner-cuda12' : '"$(./pick-miner.sh)"', ...args];
    r.after = '关掉终端就会停。要一直跑，放进 screen。';
  } else if (os === 'docker') {
    r.before = ['先装 ', 'NVIDIA Container Toolkit', 'https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html'];
    r.code = ['docker run -d', NL, `--name pearl-miner${st.coin === 'prl' ? '' : '-' + st.coin}`, NL, '--restart unless-stopped', NL, '--gpus all', NL, `pearlfortune/pearl-miner:v${V}`, ...args];
  } else if (os === 'windows') {
    r.before = ['先下载并解压 ', ZIP, REL + ZIP]; r.lang = '命令提示符';
    r.code = ['miner.exe', ...(c.alg ? [` --algorithm ${c.alg}`] : []), ...urls.map(u => ` --proxy ${u}`), ' --address ', addr, ' --worker ', worker];
    r.after = '在解压目录打开命令提示符，运行这一行。';
  } else {
    r.before = [`先在 HiveOS 添加 ${c.n} 钱包`]; r.lang = '飞行表';
    const t = p.acct ? '@@.%WORKER_NAME%' : p.site ? '%WAL%' : '%WAL%.%WORKER_NAME%';
    const j = JSON.stringify({ name: `${p.site ? 'PF' : p.n}_${c.n}`, isFavorite: false, items: [{ coin: c.n, pool_ssl: false, dpool_ssl: false, miner: 'custom', miner_alt: 'pearlfortune',
      miner_config: { url: urls[0], miner: 'pearlfortune', template: t, install_url: REL + TGZ, user_config: [...(c.alg ? [`--algorithm ${c.alg}`] : []), ...urls.slice(1).map(u => `--proxy ${u}`), ...ocSet.map(k => `--gpu-${OC[k][2]} ${st[k]}`)].join('\n') }, pool_geo: [] }] }, null, 2).split('@@');
    r.code = j.length > 1 ? [j[0], addr, j[1]] : j;
    r.after = '导入飞行表，应用到矿机。' + (urls.length > 1 ? '备用地址写在「其他参数」里。' : '') + (st.coin === 'prl' ? 'Tesla V100 要用低于 580 的驱动。' : '');
  }
  r.text = r.code.map(x => x.v ?? x).join('');
  r.ready = !r.needAddr || (!!raw && !err);
  save();
  return r;
}

const $ = i => document.getElementById(i);
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const x in a) x in e ? e[x] = a[x] : e.setAttribute(x, a[x]); e.append(...k); return e; };

// 每种语言一个网址(/、/zh/、/ru/),语言跟随页面;资源路径相对样式表所在目录
// 俄语按英文原文查 RU 表;拼接的句子在调用处直接给第三个参数。漏译时控制台提示并显示英文
const LANG = document.documentElement.lang.slice(0, 2);
const ROOT = document.querySelector('link[rel=stylesheet]').getAttribute('href').replace(/style\.css.*$/, '');
const RU = {
  'Command builder':'Генератор команд', 'Features':'Возможности', 'Compatibility & fees':'Совместимость и комиссии',
  'NVIDIA GPU miner for Pearl (PRL), Quantus (QTC), Tenrai (TRAI) and Proxima (PROX).':'Майнер Pearl (PRL), Quantus (QTC), Tenrai (TRAI) и Proxima (PROX) для видеокарт NVIDIA.',
  'Address starting with trai1':'Адрес с префиксом trai1', 'TRAI addresses start with trai1.':'Адрес TRAI начинается с trai1.',
  'Invalid TRAI checksum or length. Check the address.':'Неверная контрольная сумма или длина адреса TRAI. Проверьте адрес.',
  'Hong Kong 1':'Гонконг 1', 'Europe 1':'Европа 1', 'Hong Kong 2':'Гонконг 2', 'Europe 2':'Европа 2', 'USA 1':'США 1', 'USA 2':'США 2',
  'No miner fee on PF Pool':'Без комиссии майнера на PF Pool', 'Use this or HiveOS OC, not both':'Разгон здесь или в HiveOS',
  'Choose a pool':'Выберите пул', 'Choose your system':'Выберите систему', 'Enter your address':'Введите адрес', 'Copy and run':'Скопируйте и запустите',
  'RTX 20–50 series':'RTX 20–50', 'Download PF Miner':'Скачать PF Miner', 'Docs':'Документация', 'Start mining':'Начать майнинг',
  'Coin':'Монета', 'Pool':'Пул', 'Pool addresses':'Адреса пула',
  'Pick one or more. The first is the main address; the miner switches to the next after 60 seconds offline.':'Выберите один или несколько адресов. Первый — основной. Если связи нет 60 секунд, майнер переключится на следующий адрес.',
  'Operating system':'Операционная система', 'Need an address?':'Нет адреса?', 'Web wallet ↗':'Веб-кошелёк ↗', 'Desktop wallet ↗':'Кошелёк для ПК ↗',
  'You can also use a PRL deposit address from an exchange.':'Можно также указать адрес для депозита PRL на бирже.',
  'Worker name':'Имя воркера', '(optional)':'(необязательно)', 'Overclocking':'Разгон',
  'Overclocking requires root. Leave a field blank to omit that setting. A fan value of 0 stops the fans.':'Для разгона нужны права root. Оставьте поле пустым, чтобы пропустить параметр. Если указать 0 для скорости вентиляторов, они остановятся.',
  'Supported GPUs':'Поддерживаемые видеокарты',
  'NVIDIA RTX 20–50 series, CMP, Tesla V100 and newer data center GPUs.':'Видеокарты NVIDIA серий RTX 20–50, CMP, Tesla V100 и более новые серверные видеокарты.',
  'RTX 50 series cards require driver 575 or later.':'Для видеокарт серии RTX 50 нужен драйвер версии 575 или новее.',
  'Algorithm':'Алгоритм', 'PF Pool':'PF Pool', 'Other pools':'Другие пулы', 'N/A':'—', 'Miner fees only. Pool fees are separate.':'Указана комиссия майнера. Комиссия пула взимается отдельно.',
  'Power saving':'Энергосбережение',
  'PRL on Linux only. With the core clock locked, RTX 50 series GPUs used about 2–7% less power in tests with little change in hashrate.':'Только PRL на Linux. В тестах при фиксированной частоте ядра видеокарты серии RTX 50 потребляли примерно на 2–7% меньше энергии почти без потери хешрейта.',
  'GPU tuning':'Разгон видеокарт',
  'Set power limits, core and memory clocks, and fan speeds per GPU as root on Linux and HiveOS. Unavailable on Windows or PROX. On HiveOS, put them in Extra config arguments and leave HiveOS overclocking off.':'На Linux и HiveOS с правами root можно задать лимит мощности, частоты ядра и памяти, а также скорость вентиляторов отдельно для каждой видеокарты. На Windows и при майнинге PROX эта функция недоступна. В HiveOS укажите параметры в поле Extra config arguments и отключите разгон в самой HiveOS.',
  'GPU isolation':'Изоляция видеокарт',
  'If a GPU hangs, it stays offline until the miner restarts. Other GPUs keep mining. Enabled by default.':'Зависшая видеокарта простаивает до перезапуска майнера, остальные продолжают майнить. Включено по умолчанию.',
  'Pool failover':'Переключение пулов',
  'Repeat --proxy to add backup pools. The miner switches after 60 seconds offline and returns when the primary pool recovers.':'Чтобы добавить резервные пулы, укажите --proxy несколько раз. Если связи нет 60 секунд, майнер переходит на резервный пул и возвращается на основной, когда тот снова доступен.',
  'Live dashboard':'Панель в терминале',
  'Check hashrate, temperature and shares per GPU in the terminal. Updates every 2 seconds.':'Хешрейт, температура и шары по каждой карте прямо в терминале. Обновление каждые 2 секунды.',
  'Miner fee ':'Комиссия майнера ', 'No miner fee':'Без комиссии майнера', 'Pool fees are separate. See the pool website.':'Комиссия пула взимается отдельно. Её размер указан на сайте пула.', 'Recommended':'Рекомендуем', 'Global':'Весь мир', 'Japan':'Япония', 'Auto':'Авто', 'Europe':'Европа', 'Germany':'Германия', 'Finland':'Финляндия', 'France':'Франция', 'Poland':'Польша', 'Turkey':'Турция', 'Russia':'Россия', 'UAE':'ОАЭ', 'USA':'США', 'US East':'США, восток', 'US West':'США, запад', 'Canada':'Канада', 'Brazil':'Бразилия', 'Hong Kong':'Гонконг', 'Singapore':'Сингапур', 'Indonesia':'Индонезия', 'India':'Индия', 'Australia':'Австралия', 'Asia':'Азия',
  'Enter your account name, not an address':'Имя аккаунта, а не адрес', 'Address starting with prl1':'Адрес с префиксом prl1',
  'Address starting with qz':'Адрес с префиксом qz', '64 hex digits, optional 0x prefix':'64 hex-символа, с 0x или без',
  'Defaults to rig01':'По умолчанию rig01', 'Defaults to hostname':'По умолчанию имя хоста', 'Use the CUDA 12 binary':'Сборка для CUDA 12', ', ':', ',
  'Core offset':'Офсет ядра', 'Lock core clock':'Фикс. частота ядра', 'Memory offset':'Офсет памяти', 'Lock memory clock':'Фикс. частота памяти', 'Power limit':'Лимит мощности', 'Fan':'Вентилятор',
  '.':'.', 'Flight sheet JSON':'JSON полётного листа', 'Command Prompt':'Командная строка',
  'Closing the terminal stops the miner. Use screen to keep it running.':'Если закрыть терминал, майнер остановится. Чтобы он продолжал работать в фоне, используйте screen.',
  'Open Command Prompt in the extracted folder and run this line.':'Откройте командную строку в папке с распакованными файлами и выполните эту команду.',
  'When you see ':'Если в логе есть ', ' in the log, the pool has accepted a share. ':' — пул принял шару. ',
  'Enter your address at ':'Введите адрес на ', ' to check hashrate and earnings.':', чтобы увидеть хешрейт и доход.',
  'Copy JSON':'Копировать JSON', 'Copy command':'Копировать команду', 'Copied':'Скопировано', 'Selected — copy now':'Выделено — скопируйте',
  'PRL addresses start with prl1.':'Адрес PRL начинается с prl1.', 'Invalid PRL checksum or length. Check the address.':'Неверная контрольная сумма или длина адреса PRL. Проверьте адрес.',
  'Use 2–40 letters, numbers, hyphens or underscores.':'От 2 до 40 символов: латинские буквы, цифры, дефис и подчёркивание.',
  'Check the QTC address. It must start with qz.':'Проверьте адрес QTC: он должен начинаться с qz.', 'Use 64 hex digits with an optional 0x prefix.':'Нужно 64 hex-символа, с 0x или без.',
  'Use letters, numbers, dots, hyphens or underscores.':'Только латинские буквы, цифры, точка, дефис и подчёркивание.',
  'Enter 0 to 100':'Введите от 0 до 100', 'Enter up to 5 digits':'Не больше 5 цифр',
  'Core':'Ядро', 'Mem offset':'Офсет памяти', 'Memory':'Память', 'Power':'Мощность', 'Not set':'Не задан', 'Check tuning values':'Проверьте параметры разгона'
};
const tr = (zh, english, ru) => LANG === 'zh' ? zh : LANG !== 'ru' ? english : ru ?? RU[english] ?? (console.warn('ru missing:', english), english);
const strings = {
  navStart:['命令生成器','Command builder'], features:['功能特性','Features'], support:['支持与费率','Compatibility & fees'],
  switch:['English','中文'], subtitle:['NVIDIA 显卡挖矿软件，支持 Pearl（PRL）、Quantus（QTC）、Tenrai（TRAI）和 Proxima（PROX）。','NVIDIA GPU miner for Pearl (PRL), Quantus (QTC), Tenrai (TRAI) and Proxima (PROX).'],
  factFee:['PF 矿池免软件抽水','No miner fee on PF Pool'], hiveOc:['与 HiveOS 自带超频二选一','Use this or HiveOS OC, not both'], step1:['选择矿池','Choose a pool'], step2:['选择系统','Choose your system'], step3:['填写收款地址','Enter your address'], step4:['复制命令运行','Copy and run'], factGpu:['RTX 20–50 系','RTX 20–50 series'],
  download:['下载 PF Miner','Download PF Miner'], docs:['使用文档','Docs'], builder:['开始挖矿','Start mining'],
  coin:['币种','Coin'], pool:['矿池','Pool'], servers:['矿池地址','Pool addresses'], serversHint:['可多选。第一个是主地址，其余是备用，主地址断开 60 秒后切换。','Pick one or more. The first is the main address; the miner switches to the next after 60 seconds offline.'], os:['操作系统','Operating system'], help:['没有地址？','Need an address?'],
  web:['官方网页钱包 ↗','Web wallet ↗'], desktop:['官方电脑钱包 ↗','Desktop wallet ↗'], exchange:['也可以使用交易所的 PRL 充值地址。','You can also use a PRL deposit address from an exchange.'],
  worker:['矿机名','Worker name'], optional:['（可选）','(optional)'], advanced:['超频','Overclocking'],
  tuning:['显卡超频需要 root 权限。留空则不添加对应参数。风扇填 0 会让风扇停转。','Overclocking requires root. Leave a field blank to omit that setting. A fan value of 0 stops the fans.'],
  gpu:['支持的显卡','Supported GPUs'], hardware:['NVIDIA RTX 20 至 50 系、CMP、Tesla V100 及更新的数据中心显卡。','NVIDIA RTX 20–50 series, CMP, Tesla V100 and newer data center GPUs.'],
  driver:['RTX 50 系需要 575 或更新的驱动。','RTX 50 series cards require driver 575 or later.'],
  algorithm:['算法','Algorithm'], pf:['PF 矿池','PF Pool'], others:['其他矿池','Other pools'], na:['不支持','N/A'],
  fees:['表中为软件抽水，矿池手续费另计。','Miner fees only. Pool fees are separate.'],
  poolFeeHint:['矿池手续费另计，以矿池网站为准。','Pool fees are separate. See the pool website.']
};
const icon = name => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use = document.createElementNS(svg.namespaceURI,'use');
  use.setAttribute('href', '#' + name);
  svg.setAttribute('aria-hidden','true');
  svg.append(use);
  return svg;
};
const link = (href, label) => el('a',{href,target:'_blank',rel:'noopener'},label);
const textFor = key => tr(...strings[key]);
const coinNames = { prl:'Pearl', qtc:'Quantus', trai:'Tenrai', prox:'Proxima' };
const poolName = p => p.site ? textFor('pf') : p.n;
const ocLabels = {co:'Core offset', cc:'Lock core clock', mo:'Memory offset', mc:'Lock memory clock', pl:'Power limit', fan:'Fan'};
const validOC = (k, value) => !value || (k === 'fan' ? /^\d{1,3}$/.test(value) && +value <= 100 : /^-?\d{1,5}$/.test(value));
let result, copyTimer;
function features() {
  const rows = [
    [tr('省电模式','Power saving'),tr('仅限 Linux 上的 PRL。RTX 50 系锁定核心频率后，实测省电约 2%–7%，算力基本不变。','PRL on Linux only. With the core clock locked, RTX 50 series GPUs used about 2–7% less power in tests with little change in hashrate.'),'--power-save 1'],
    [tr('显卡超频','GPU tuning'),tr('Linux 和 HiveOS 下以 root 身份逐卡设置功耗上限、核心和显存频率、风扇。Windows 和 PROX 不支持。HiveOS 写在飞行表「其他参数」里，不要同时用 HiveOS 自带超频。','Set power limits, core and memory clocks, and fan speeds per GPU as root on Linux and HiveOS. Unavailable on Windows or PROX. On HiveOS, put them in Extra config arguments and leave HiveOS overclocking off.')],
    [tr('故障隔离','GPU isolation'),tr('单张显卡卡死时，将它隔离到矿工重启，其他卡继续挖矿。默认开启。','If a GPU hangs, it stays offline until the miner restarts. Other GPUs keep mining. Enabled by default.'),'--gpu-hang-isolate on'],
    [tr('备用矿池','Pool failover'),tr('多次指定 --proxy 即可添加备用矿池。主矿池断开 60 秒后自动切换，恢复后切回。','Repeat --proxy to add backup pools. The miner switches after 60 seconds offline and returns when the primary pool recovers.')],
    [tr('实时面板','Live dashboard'),tr('在终端查看每张卡的算力、温度和份额，每 2 秒刷新。','Check hashrate, temperature and shares per GPU in the terminal. Updates every 2 seconds.'),'--tui']
  ];
  $('featureList').replaceChildren(...rows.map(([title, desc, param]) =>
    el('div',{className:'feat'},el('h3',{},title),el('div',{},el('p',{},desc),...(param ? [el('code',{},param)] : [])))));
}

function dropdown(trigger, menu, entries, selected, contents, pick) {
  const btn = $(trigger), list = $(menu);
  btn.replaceChildren(...contents(selected, entries[selected], true),icon('down'));
  list.replaceChildren(...Object.entries(entries).map(([key,value]) => {
    const choice = el('button',{'aria-pressed':String(selected === key)},...contents(key,value));
    choice.onclick = () => { closeMenus(); pick(key); render(); btn.focus(); };
    return choice;
  }));
}
function closeMenus() {
  for (const id of ['coin','poolBtn']) {
    const btn = $(id);
    btn.setAttribute('aria-expanded','false');
    const target = $(btn.getAttribute('aria-controls'));
    target.hidden = true;
  }
}
for (const id of ['coin','poolBtn']) {
  const btn = $(id), list = $(btn.getAttribute('aria-controls'));
  btn.onclick = () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    closeMenus();
    if (!open) {
      btn.setAttribute('aria-expanded','true');
      list.hidden = false;
      list.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    }
  };
  list.addEventListener('keydown',event => {
    if (!['ArrowUp','ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const items = [...list.children];
    items[(items.indexOf(document.activeElement) + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length].focus();
  });
}
document.addEventListener('click',event => {
  if (!event.target.closest('.select')) closeMenus();
});
document.addEventListener('focusin',event => {
  if (!event.target.closest('.select:has([aria-expanded=true])')) closeMenus();
});
document.addEventListener('keydown',event => {
  if (event.key === 'Escape') {
    const current = document.querySelector('button[aria-controls][aria-expanded=true]:not(#help)');
    closeMenus();
    current?.focus();
  }
});

function render() {
  const r = build();
  dropdown('coin','coins',COINS,st.coin,(key,c) => [
    key === 'prox' || key === 'trai' ? el('span',{className:'token','aria-hidden':'true'},key === 'prox' ? 'P' : 'T') : el('img',{className:'token',src:ROOT+'assets/coin-'+key+'.svg',alt:''}),
    c.n,el('span',{className:'fullName'},coinNames[key])
  ],key => { st.coin = key; st.pool = Object.keys(COINS[key].pools)[0]; });
  dropdown('poolBtn','pools',r.c.pools,st.pool,(key,p,trigger) => [
    icon('pool'),el('span',{},poolName(p)),
    ...(p.rec ? [el('span',{className:'rec'},tr('推荐','Recommended'))] : []),  // 推荐矿池:有 PF 矿池的币种推荐 PF,TRAI、PROX 推荐 InnovPool
    el('span',{className:'fee' + (p.fee ? ' paid' : '')},(p.fee ? tr('软件抽水 ','Miner fee ') + p.fee + '%' : tr('免软件抽水','No miner fee')))
  ],key => st.pool = key);
  $('poolSite').href = r.p.web;
  $('poolSite').textContent = (r.p.webLabel || r.p.web.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')) + ' ↗';
  const on = picked(r.p);
  $('serversHint').hidden = r.p.url.length < 2;
  $('servers').replaceChildren(...r.p.url.map((u, i) => {
    const sel = on.includes(i);
    const b = el('button',{'aria-pressed':String(sel),id:'srv-'+i},
      el('span',{className:'box','aria-hidden':'true'},icon('check')),
      el('span',{className:'host',title:u},u.replace(/^stratum\+[a-z-]+:\/\//, '')),  // 列表里不显示协议前缀，命令里照常带
      ...(r.p.area ? [el('span',{className:'area'},tr(...r.p.area[i]))] : []));
    b.onclick = () => {
      const next = sel ? on.filter(x => x !== i) : [...on, i];
      if (!next.length) return;
      st.srv[srvKey()] = next; render(); $('srv-'+i).focus({preventScroll:true});
    };
    return b;
  }));
  $('systems').replaceChildren(...Object.entries(OSES).filter(([key]) => !r.c.only || r.c.only.includes(key)).map(([key,label]) => {
    const b = el('button',{'aria-pressed':String(st.os === key),id:'sys-'+key},icon(key),label);
    b.onclick = () => { st.os = key; render(); $('sys-'+key).focus({preventScroll:true}); };
    return b;
  }));
  $('addressGroup').hidden = !r.needAddr;
  $('workerGroup').hidden = !r.needWorker;
  $('addrLabel').textContent = tr(r.label, r.p.acct ? 'F2Pool account' : r.c.n+' payout address', r.p.acct ? 'Имя аккаунта F2Pool' : 'Адрес ' + r.c.n + ' для выплат');
  $('address').placeholder = r.p.acct ? tr('输入 F2Pool 账号名，不填地址','Enter your account name, not an address') :
    {prl:tr('输入以 prl1 开头的地址','Address starting with prl1'),qtc:tr('输入以 qz 开头的地址','Address starting with qz'),trai:tr('输入以 trai1 开头的地址','Address starting with trai1'),prox:tr('64 位十六进制，可带 0x','64 hex digits, optional 0x prefix')}[st.coin];
  $('address').value = st.addr[addrKey()] || '';
  $('worker').value = st.worker;
  $('worker').placeholder = st.os === 'windows' ? tr('默认 rig01','Defaults to rig01') : tr('默认使用主机名','Defaults to hostname');
  $('help').hidden = addrKey() !== 'prl';
  $('wallet').hidden = true;
  $('help').setAttribute('aria-expanded','false');
  $('advanced').hidden = !r.canOC;
  $('old').closest('label').hidden = !r.canOld;
  $('old').checked = st.old;
  $('oldLabel').textContent = tr('使用 CUDA 12 版本','Use the CUDA 12 binary') + ' (' + r.c.old.replaceAll('、',tr('、',', ')) + ')';
  $('tuning').hidden = !r.canOC;
  $('hiveOcNote').hidden = r.os !== 'hive';
  $('ocFields').replaceChildren(...Object.entries(OC).map(([key,[name,unit]]) => {
    const input = el('input',{value:st[key],id:key,placeholder:unit,autocomplete:'off','aria-describedby':key+'Error'});
    input.oninput = () => { st[key] = input.value; preview(); };
    return el('label',{},tr(name,ocLabels[key]),input,el('span',{className:'error',id:key+'Error'}));
  }));
  const b = r.before;
  $('before').replaceChildren();
  if (b) {
    const first = {windows:'Download and extract ',docker:'Install ',hive:'Add a '+r.c.n+' wallet in HiveOS'}[r.os];
    const firstRu = {windows:'Скачайте и распакуйте ',docker:'Установите ',hive:'Добавьте кошелёк '+r.c.n+' в HiveOS'}[r.os];
    $('before').append(icon('info'),el('div',{},tr(b[0],first,firstRu),...(b.length > 1 ? [link(b[2],b[1])] : []),tr('。','.')));
  }
  $('file').textContent = r.os === 'hive' ? tr('飞行表 JSON','Flight sheet JSON') :
    r.os === 'windows' ? tr(r.lang,'Command Prompt') : tr(OSES[r.os] + ' 终端', OSES[r.os] + ' terminal', 'Терминал ' + OSES[r.os]);
  const after = {
    linux:'Closing the terminal stops the miner. Use screen to keep it running.',
    windows:'Open Command Prompt in the extracted folder and run this line.',
    hive:'Import the flight sheet and apply it to your rig.' + (r.urls.length > 1 ? ' Backup addresses go in Extra config arguments.' : '') + (st.coin === 'prl' ? ' Tesla V100 requires a driver below 580.' : '')
  };
  const afterRu = {
    hive:'Импортируйте полётный лист и примените его к ригу.' + (r.urls.length > 1 ? ' Укажите адреса резервных пулов в поле Extra config arguments.' : '') + (st.coin === 'prl' ? ' Для Tesla V100 нужен драйвер версии ниже 580.' : '')
  };
  $('after').replaceChildren();
  if (r.after) $('after').append(icon('info'), el('div',{},tr(r.after,after[r.os],afterRu[r.os])));
  $('success').replaceChildren(icon('ok'), el('div',{},tr('日志出现 ','When you see '),el('code',{},'accepted=true'),
    tr(' 表示矿池已收下份额。',' in the log, the pool has accepted a share. '),
    ...(r.p.site ? [tr('在 ','Enter your address at '),link(st.coin === 'prl' ? r.p.web : 'https://pearlfortune.org/','pearlfortune.org'),tr(' 输入地址查算力和收益。',' to check hashrate and earnings.')] :
      [tr('在 '+r.p.n+' 查看收益。','Check earnings on '+r.p.n+'.','Доход смотрите на '+r.p.n+'.')])));
  preview(r);
}

function copyLabel() {
  clearTimeout(copyTimer);
  $('copyBtn').replaceChildren(icon('copy'),result.os === 'hive' ? tr('复制 JSON','Copy JSON') : tr('复制命令','Copy command'));
}
function preview(r = build()) {
  result = r;
  const error = {prl:!/^prl1/i.test(r.raw) ? 'PRL addresses start with prl1.' : 'Invalid PRL checksum or length. Check the address.',
    f2:'Use 2–40 letters, numbers, hyphens or underscores.',qtc:'Check the QTC address. It must start with qz.',
    trai:!/^trai1/i.test(r.raw) ? 'TRAI addresses start with trai1.' : 'Invalid TRAI checksum or length. Check the address.',prox:'Use 64 hex digits with an optional 0x prefix.'};
  $('addrError').textContent = r.err ? tr(r.p.acct ? '账号需 2–40 位，只能用英文字母、数字、横线和下划线' : r.err,error[addrKey()]) : '';
  $('address').setAttribute('aria-invalid',String(!!r.err));
  $('workerError').textContent = r.wErr ? tr(r.wErr,'Use letters, numbers, dots, hyphens or underscores.') : '';
  $('worker').setAttribute('aria-invalid',String(!!r.wErr));
  let invalid = (r.needAddr && r.err) || (r.needWorker && r.wErr);
  for (const k in OC) {
    const bad = r.canOC && !validOC(k, st[k]);
    $(k+'Error').textContent = bad ? (k === 'fan' ? tr('请输入 0 到 100','Enter 0 to 100') : tr('请输入最多 5 位整数','Enter up to 5 digits')) : '';
    $(k).setAttribute('aria-invalid',String(bad));
    invalid ||= bad;
  }
  const ocShort = {co:[tr('核心偏移','Core offset'),'MHz'],cc:[tr('核心','Core'),'MHz'],mo:[tr('显存偏移','Mem offset'),'MHz'],mc:[tr('显存','Memory'),'MHz'],pl:[tr('功耗','Power'),'W'],fan:[tr('风扇','Fan'),'%']};
  const filled = Object.keys(OC).filter(k => st[k] && validOC(k, st[k]));
  $('ocState').textContent = filled.length
    ? filled.map(k => ocShort[k][0] + ' ' + ((k === 'co' || k === 'mo') && !st[k].startsWith('-') ? '+' : '') + st[k] + ocShort[k][1]).join(' · ')
    : tr('未设置','Not set');
  $('ocState').classList.toggle('set', filled.length > 0);
  if (Object.keys(OC).some(k => !validOC(k, st[k]))) $('ocState').textContent = '';
  $('advancedError').textContent = r.canOC && Object.keys(OC).some(k => !validOC(k, st[k]))
    ? tr('请检查超频参数','Check tuning values') : '';
  $('copyBtn').disabled = !!invalid;
  copyLabel();
  const parts = [];
  for (const part of r.code) {
    if (typeof part !== 'string') {
      parts.push(el('mark',{},part.v));
      continue;
    }
    const tokens = part.split(/(--[\w-]+|\b(?:wget|tar|cd|docker|miner\.exe)\b|"(?:\w+)"(?=:)|%WAL%|%WORKER_NAME%)/g);
    tokens.forEach((token,i) => {
      if (i % 2) parts.push(el('span',{className:token.startsWith('%') ? 'variable' : 'syntax'},token));
      else parts.push(token);
    });
  }
  $('output').replaceChildren(...parts);
}
$('address').oninput = e => { st.addr[addrKey()] = e.target.value; preview(); };
$('worker').oninput = e => { st.worker = e.target.value; preview(); };
$('old').onchange = e => { st.old = e.target.checked; preview(); };
$('help').onclick = () => {
  $('wallet').hidden = !$('wallet').hidden;
  $('help').setAttribute('aria-expanded',String(!$('wallet').hidden));
};
$('copyBtn').onclick = async () => {
  const btn = $('copyBtn'), current = result;
  let copied = false;
  try { await navigator.clipboard.writeText(current.text); copied = true; }
  catch {
    if (result !== current) return;
    window.getSelection().selectAllChildren($('output'));
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) window.getSelection().removeAllRanges();
  }
  if (result !== current) return;
  clearTimeout(copyTimer);
  btn.replaceChildren(...(copied ? [icon('check'),tr('已复制','Copied')] : [tr('已选中，请复制','Selected — copy now')]));
  copyTimer = setTimeout(copyLabel,2000);
};
function translate() {
  document.querySelectorAll('[data-i]').forEach(item => item.textContent = textFor(item.dataset.i));
  features();
  render();
}
fetch('https://api.github.com/repos/pearlfortune/pearl-miner/releases/latest')
  .then(r => r.ok ? r.json() : null)
  .then(d => {
    const m = d && /^v(\d+\.\d+\.\d+)$/.exec(d.tag_name || '');
    if (!m || m[1] === V) return;
    setVersion(m[1]);
    $('ver').textContent = 'v' + V;
    render();
  })
  .catch(() => {});
translate();
