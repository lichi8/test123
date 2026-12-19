// Static demo submit adapter. Online destinations must be a self owned secure proxy.
window.ZHICHANG_SUBMISSION_ENDPOINT = window.ZHICHANG_SUBMISSION_ENDPOINT || '';
window.submitZhichangRecord = async function(kind, record) {
  const endpoint = window.ZHICHANG_SUBMISSION_ENDPOINT;
  if (endpoint) {
    const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, record }) });
    if (!response.ok) throw new Error('Online submission failed');
    return '云端接收';
  }
  const key = kind === 'customer_request' ? 'zhichang-cases' : 'zhichang-providers';
  const rows = JSON.parse(localStorage.getItem(key) || '[]');
  rows.unshift(record);
  localStorage.setItem(key, JSON.stringify(rows));
  return '本机保存';
};
