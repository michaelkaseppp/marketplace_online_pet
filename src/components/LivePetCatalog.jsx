import React, { useEffect, useState } from 'react';
import { fetchPetCatalog } from '../services/petApi';

const CATEGORIES = [
  { id: '', label: 'Semua' },
  { id: 'kucing', label: 'Kucing' },
  { id: 'anjing', label: 'Anjing' },
  { id: 'burung', label: 'Burung' },
  { id: 'ikan', label: 'Ikan' },
  { id: 'hamster', label: 'Hamster' },
  { id: 'kelinci', label: 'Kelinci' },
];

export default function LivePetCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [keyword, setKeyword] = useState('');
  const [catalog, setCatalog] = useState({
    status: 'idle',
    data: [],
    meta: null,
    message: '',
  });

  useEffect(() => {
    fetchPetCatalog({ category: selectedCategory, keyword }, setCatalog);
  }, [selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPetCatalog({ category: selectedCategory, keyword }, setCatalog);
  };

  const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <section style={{ maxWidth: '1120px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 12px', borderRadius: '999px', fontSize: '13px', fontWeight: 600 }}>
            Live Katalog API (PHP OOP)
          </span>
          <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: '8px 0 4px' }}>
            Katalog Hewan Peliharaan Terverifikasi
          </h2>
          <p style={{ color: '#4b5563', margin: 0 }}>
            Data diambil secara asynchronous menggunakan Fetch API dari backend PHP OOP.
          </p>
        </div>

        {/* Form Pencarian */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Cari ras (misal: Persia, Poodle)..."
            style={{
              padding: '10px 16px',
              borderRadius: '999px',
              border: '1px solid #d1d5db',
              minWidth: '240px',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            style={{
              background: '#15803d',
              color: '#ffffff',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '999px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Cari
          </button>
        </form>
      </div>

      {/* Filter Kategori */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '28px' }}>
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id || 'all'}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '8px 18px',
                borderRadius: '999px',
                border: active ? '1px solid #15803d' : '1px solid #e5e7eb',
                background: active ? '#15803d' : '#ffffff',
                color: active ? '#ffffff' : '#374151',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* State: Loading */}
      {catalog.status === 'loading' && (
        <div style={{ textAlign: 'center', padding: '48px', background: '#f9fafb', borderRadius: '16px', color: '#15803d', fontWeight: 600 }}>
          ⏳ {catalog.message}
        </div>
      )}

      {/* State: Error */}
      {catalog.status === 'error' && (
        <div style={{ textAlign: 'center', padding: '32px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '16px', color: '#b91c1c' }}>
          <strong>Terjadi Kesalahan:</strong> {catalog.message}
        </div>
      )}

      {/* State: Empty */}
      {catalog.status === 'empty' && (
        <div style={{ textAlign: 'center', padding: '48px', background: '#f9fafb', borderRadius: '16px', color: '#6b7280' }}>
          🐾 {catalog.message}
        </div>
      )}

      {/* State: Success (Grid Kartu Hewan) */}
      {catalog.status === 'success' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {catalog.data.map((pet) => (
            <div
              key={pet.id}
              style={{
                background: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '16px',
                padding: '18px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ background: '#ecfdf5', color: '#047857', fontSize: '12px', fontWeight: 700, padding: '4px 10px', borderRadius: '8px' }}>
                  {pet.category} • {pet.breed}
                </span>
                {pet.seller_verified && (
                  <span style={{ fontSize: '12px', color: '#15803d', fontWeight: 600 }}>✔ Verified</span>
                )}
              </div>

              <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#111827', margin: '0 0 8px' }}>
                {pet.name}
              </h3>

              <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 14px' }}>
                Usia: {pet.age_months} bulan
              </p>

              <div style={{ fontSize: '18px', fontWeight: 800, color: '#15803d' }}>
                {formatRupiah(pet.price)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}