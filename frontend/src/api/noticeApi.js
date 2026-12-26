// Dedicated admin notice write API.
//
// Notice writes are kept in this module (rather than apiClient) so that edits
// to the large shared API client cannot accidentally break the notice form.
// The category travels as a query parameter; the backend resolves it to the
// canonical Notice / Press Release / Government Schemes category.

const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || 'http://localhost:8080';
const API_BASE = `${API_ORIGIN}/api/v1`;

function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, value);
    }
  });
  const query = search.toString();
  return query ? `?${query}` : '';
}

async function request(path, options = {}) {
  const token = localStorage.getItem('iifccms_auth_token');
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    let message = text;
    try {
      const parsed = JSON.parse(text);
      message = parsed.message || parsed.error || text;
    } catch {
      // Keep the raw response text.
    }
    const error = new Error(message || `Request failed with status ${res.status}`);
    error.status = res.status;
    throw error;
  }

  if (res.status === 204) return null;
  return res.json();
}

export function createNotice(payload, categoryId, category) {
  return request(`/admin/notices${buildQuery({ categoryId, category })}`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function updateNotice(id, payload, categoryId, category) {
  return request(`/admin/notices/${id}${buildQuery({ categoryId, category })}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
}
