document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('entryForm');
  const tbody = document.getElementById('tableBody');

  if (!form || !tbody) return;

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  async function loadRows() {
    tbody.innerHTML = `<tr><td class="px-4 py-3 text-slate-400" colspan="5">Loading...</td></tr>`;
    try {
      const res = await fetch('http://localhost/StudentFormPhp/backend/load.php', { headers: { 'Accept': 'application/json' }});
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Failed to load data');

      const rows = (json.data || []).slice().reverse();
      if (!rows.length) {
        tbody.innerHTML = `<tr><td class="px-4 py-3 text-slate-500" colspan="5">No data yet. Add your first entry!</td></tr>`;
        return;
      }

      tbody.innerHTML = rows.map((row, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="px-4 py-3">${idx + 1}</td>
          <td class="px-4 py-3">${escapeHtml(row.name)}</td>
          <td class="px-4 py-3">${escapeHtml(row.email)}</td>
          <td class="px-4 py-3">${escapeHtml(row.student_id)}</td>
          <td class="px-4 py-3">${escapeHtml(row.batch)}</td>
        </tr>
      `).join('');

    } catch (err) {
      tbody.innerHTML = `<tr><td class="px-4 py-3 text-red-600" colspan="5">${escapeHtml(err.message)}</td></tr>`;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    try {
      const res = await fetch('http://localhost/StudentFormPhp/backend/create.php', {
        method: 'POST',
        body: fd,
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Failed to save');
      form.reset();
      await loadRows();
    } catch (err) {
      alert(err.message);
    }
  });

  loadRows();
});
