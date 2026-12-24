export async function api(path, method = 'GET', body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({ message: 'Server is not responding' }));
  if (!res.ok) throw Object.assign(new Error(data.message), { status: res.status });
  return data;
}
