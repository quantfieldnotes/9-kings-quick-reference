function firstOpen(key) {
  try {
    const id = '9k-open:' + key;
    if (sessionStorage.getItem(id)) return false;
    sessionStorage.setItem(id, '1');
    return true;
  } catch { return false; }
}
const pageName = location.pathname.split('/').pop() || 'index.html';
if (firstOpen(pageName)) document.documentElement.classList.add('page-intro');
