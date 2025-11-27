(function () {
const selector = '.play-detail-list.u-relative';

const observer = new MutationObserver(() => {
const lists = [...document.querySelectorAll(selector)]
  .filter(list => !list.classList.contains('ui-sortable'));
if (lists.length > 0) {
applyRanking(lists);
}
});

observer.observe(document.body, { childList: true, subtree: true });

// Wait until lists load
const wait = setInterval(() => {
const lists = [...document.querySelectorAll(selector)]
  .filter(list => !list.classList.contains('ui-sortable'));
if (lists.length > 0) {
clearInterval(wait);
applyRanking(lists);
}
}, 500);


function applyRanking(lists) {
lists.forEach(list => {
const items = [...list.children];
items.forEach((item, idx) => {
if (item.querySelector('.osu-rank-label')) return;
if (item.classList.contains('show-more-link')) return;


const label = document.createElement('span');
label.className = 'osu-rank-label';
label.textContent = `#${idx + 1}`;


label.style.cssText = `
font-weight:700;
margin-right:8px;
padding:2px 6px;
border-radius:4px;
background:rgba(0,0,0,0);
color:white;
font-size:14px;
display:inline-flex;
align-items:center;
justify-content:center;
width:32px;
box-sizing:border-box;
`;


item.insertBefore(label, item.firstChild);
});
});
}
})();