// 教程页:给每个代码块加复制按钮
const L = { zh: ['复制', '已复制', '已选中，请复制'], ru: ['Копировать', 'Скопировано', 'Выделено — скопируйте'], en: ['Copy', 'Copied', 'Selected — copy now'] };
const T = L[document.documentElement.lang.slice(0, 2)] || L.en;
const label = T[0];
for (const pre of document.querySelectorAll('.doc pre')) {
  const box = document.createElement('div');
  const btn = document.createElement('button');
  box.className = 'codeBox';
  btn.type = 'button';
  btn.className = 'copyCode';
  btn.textContent = label;
  btn.onclick = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(pre.innerText); ok = true; }
    catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
    btn.textContent = ok ? T[1] : T[2];
    setTimeout(() => { btn.textContent = label; }, 2000);
  };
  pre.replaceWith(box);
  box.append(pre, btn);
}

// 教程页：写死的版本号只是默认值，打开时换成 GitHub 上的最新版本(同主页 app.js)
const cur = /(?:download\/v|pearl-miner:v)(\d+\.\d+\.\d+)/.exec(document.body.innerHTML);
if (cur) fetch('https://api.github.com/repos/pearlfortune/pearl-miner/releases/latest')
  .then(r => r.ok ? r.json() : null)
  .then(d => {
    const m = d && /^v(\d+\.\d+\.\d+)$/.exec(d.tag_name || '');
    if (!m || m[1] === cur[1]) return;
    const swap = s => s.split(cur[1]).join(m[1]);
    const walk = document.createTreeWalker(document.querySelector('.doc') || document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) if (n.nodeValue.includes(cur[1])) n.nodeValue = swap(n.nodeValue);
    for (const a of document.querySelectorAll('a[href*="' + cur[1] + '"]')) a.href = swap(a.getAttribute('href'));
  })
  .catch(() => {});
