const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

/**
 * Mengambil daftar katalog hewan peliharaan dari backend PHP OOP
 */
export async function fetchPetCatalog(
  { category = '', keyword = '', timeoutMs = 8000 } = {},
  onStateChange
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  // 1. State Loading
  onStateChange?.({
    status: 'loading',
    data: [],
    meta: null,
    message: 'Memuat daftar hewan peliharaan...',
  });

  try {
    const params = new URLSearchParams();
    if (category && category !== 'semua') params.append('category', category);
    if (keyword.trim()) params.append('q', keyword.trim());

    const queryString = params.toString();
    const url = `${API_BASE_URL}/pets.php${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    // 2. Penanganan Error HTTP (400 / 500)
    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.message || `Gagal memuat katalog (HTTP ${response.status})`);
    }

    const result = await response.json();
    const items = Array.isArray(result.data) ? result.data : [];

    // 3. Penanganan Data Kosong (Empty State)
    if (items.length === 0) {
      onStateChange?.({
        status: 'empty',
        data: [],
        meta: result.meta || null,
        message: 'Hewan atau ras yang kamu cari belum tersedia di katalog.',
      });
      return [];
    }

    // 4. Sukses
    onStateChange?.({
      status: 'success',
      data: items,
      meta: result.meta || null,
      message: '',
    });
    return items;
  } catch (error) {
    // 5. Penanganan Timeout vs Network Error
    const isTimeout = error.name === 'AbortError';
    const message = isTimeout
      ? 'Koneksi timeout. Server PHP membutuhkan waktu terlalu lama untuk merespons.'
      : error.message || 'Gagal terhubung ke server API Petopia.';

    onStateChange?.({
      status: 'error',
      data: [],
      meta: null,
      message,
    });
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Mengambil detail satu hewan berdasarkan ID
 */
export async function fetchPetById(id, timeoutMs = 8000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}/pets.php?id=${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.message || `Hewan tidak ditemukan (HTTP ${response.status})`);
    }

    const result = await response.json();
    return result.data || null;
  } finally {
    clearTimeout(timeoutId);
  }
}