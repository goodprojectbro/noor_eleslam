const urls = Array.from({length:12}).map((_,i) => fetch(`https://api.aladhan.com/v1/gToHCalendar/${i+1}/2024`).then(r => r.json()));
Promise.all(urls).then(res => {
  const months = res.map(d => d.data[15].hijri.month.ar);
  const cleanMonths = months.map(m => m.replace(/[\u0617-\u061A\u064B-\u0652]/g, '').replace('ذوالحجة', 'ذو الحجة').replace('الأوّل', 'الأول'));
  console.log(cleanMonths);
});
