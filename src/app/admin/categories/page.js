'use client';

import AdminCategories from '@/components/admin/AdminCategories';

export default function OrdenesPage() {
  return (
    <div className="p-2 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Categorías</h1>
      <AdminCategories />
    </div>
  );
}