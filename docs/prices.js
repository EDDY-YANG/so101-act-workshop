const zh = new URLSearchParams(location.search).has('zh');
const byId = id => document.getElementById(id);
if (zh) {
  document.documentElement.lang = 'zh-CN';
  document.title = '采购清单与价格 · SO-101 Lab';
  const language = byId('language');
  language.textContent = 'English';
  language.href = 'prices.html';
  language.hreflang = 'en';
}

const form = byId('quotes');
const money = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'CNY'});
function calculate() {
  const out = byId('quote');
  if (!form.checkValidity()) {
    out.value = zh ? '请输入非负金额，最多两位小数。' : 'Enter non-negative prices to two decimal places.';
    return;
  }
  // Six teams share the bulk purchases. Wrist options replace one another.
  const teams = 6;
  const fixed = 1319 * teams + 5 * 54 + 3 * 36 + (8 + 5) * teams;
  const extras = ['wrist', 'front', 'stand', 'drive'].reduce((sum, id) => sum + Number(byId(id).value), 0);
  const total = fixed + teams * extras;
  out.value = zh ? `每组 ${money.format(total / teams)} · 全班 ${money.format(total)}`
                 : `${money.format(total / teams)} per team · ${money.format(total)} for six`;
}
form.addEventListener('input', calculate);
byId('reset').addEventListener('click', () => {
  form.reset();
  calculate();
});
form.addEventListener('submit', event => event.preventDefault());
byId('compare').addEventListener('click', () => {
  byId('front').value = 129;
  byId('stand').value = 122;
  byId('drive').value = 40;
  calculate();
});
calculate();
