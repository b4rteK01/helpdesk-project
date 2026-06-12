/*
 * API Client — centralne miejsce wywołań backendu.
 * Token JWT jest dołączany do każdego chronionego żądania (W8).
 * Brak tokenu lub 401 powoduje wylogowanie (W8).
 * Używamy względnych URL — Vite proxy kieruje ruch do localhost:3000.
 */

const BASE_URL = '';   // puste = względne URL, proxy Vite obsługuje routing

function getToken() {
  return sessionStorage.getItem('hd_token');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (
    res.status === 401 &&
    !path.includes('/users/change-password') &&
    !path.includes('/users/me')) {
    const data = await res.json().catch(() => ({}));

    sessionStorage.removeItem('hd_token');
    window.dispatchEvent(new Event('hd:logout'));

    throw new Error(
      data.error || 'Niepoprawne dane wejściowe.'
    );
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Brak uprawnień do wykonania tej operacji (${res.status})`);
  }

  return data;
}

/* ---- Auth ---- */
export async function login(username, password) {
  return request('/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

export async function register(username, password) {
  return request('/register', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

/* ---- Tickets ---- */
export async function fetchTickets() {
  return request('/tickets');
}

export async function createTicket(
  title,
  description,
  priority
) {
  return request('/tickets', {
    method: 'POST',
    body: JSON.stringify({
      title,
      description,
      priority
    }),
  });
}

export async function updateTicketStatus(
  id,
  status
) {
  return request(`/tickets/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({
      status
    }),
  });
}

export async function deleteTicket(id) {
  return request(`/tickets/${id}`, {
    method: 'DELETE',
  });
}

export async function updateTicket(
  id,
  title,
  description,
  priority
) {
  return request(`/tickets/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      title,
      description,
      priority
    }),
  });
}

/* ---- Admin ---- */
export async function fetchAdminPanel() {
  return request('/tickets/admin');
}

export async function fetchTicketStats() {
  return request('/tickets/stats');
}

/* ---- User account ---- */
export async function deleteMyAccount(password) {
  return request('/users/me', {
    method: 'DELETE',
    body: JSON.stringify({
      password
    }),
  });
}

export async function changePassword(
  currentPassword,
  newPassword
) {
  return request('/users/change-password', {
    method: 'POST',
    body: JSON.stringify({
      currentPassword,
      newPassword
    }),
  });
}

export async function fetchUsers() {
  return request('/users');
}

export async function deleteUser(
  id,
  adminPassword
) {
  return request(`/users/${id}`, {
    method: 'DELETE',
    body: JSON.stringify({
      adminPassword
    })
  });
}

export async function changeUserPassword(
  userId,
  adminPassword,
  newPassword
) {
  return request(
    `/users/${userId}/password`,
    {
      method: 'PUT',
      body: JSON.stringify({
        adminPassword,
        newPassword
      }),
    }
  );
}