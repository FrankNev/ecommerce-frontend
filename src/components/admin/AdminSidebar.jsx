'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart2,
  ShoppingBag,
  ClipboardList,
  FileText,
  Users,
  ChevronLeft,
  PanelLeftClose,
  PanelLeftOpen,
  Store,
  LayoutList,
  Zap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'metricas', label: 'Métricas', href: '/admin/metrics', icon: BarChart2 },
  { id: 'ordenes', label: 'Órdenes', href: '/admin/orders', icon: ClipboardList },
  { id: 'productos', label: 'Productos', href: '/admin/products', icon: ShoppingBag },
  { id: 'categorias', label: 'Categorías', href: '/admin/categories', icon: LayoutList },
  { id: 'ofertas', label: 'Ofertas', href: '/admin/offers', icon: Zap },
  { id: 'reportes', label: 'Reportes', href: '/admin/reports', icon: FileText },
  { id: 'clientes', label: 'Clientes', href: '/admin/clients', icon: Users },
];

export default function AdminSidebar() {
  const [expanded, setExpanded] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      {/* Botón flotante inferior izquierdo cuando está contraído */}
      {!expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="fixed left-0 bottom-12 z-50 rounded-r-full px-4 py-3 bg-white text-gray-400 shadow-lg transition-all duration-300 ease-in-out hover:pl-6 hover:text-gray-900 cursor-pointer"
          aria-label="Expandir menú"
          title="Expandir"
        >
          <PanelLeftOpen size={18} />
        </button>
      )}

      {/* Sidebar expandido */}
      <aside
        className={`sticky top-0 flex flex-col h-[100dvh] bg-white border-r shrink-0 transition-all duration-300 ease-in-out z-20 overflow-hidden ${
          expanded ? 'w-[180px] border-gray-100 opacity-100' : 'w-0 border-transparent opacity-0 pointer-events-none'
        }`}
      >
        {/* Logo / Brand */}
        <div className="flex items-center h-16 border-b border-gray-100 shrink-0 px-5">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-gray-900 cursor-pointer transition w-full"
          >
            <ChevronLeft />
            <Store size={20} className="shrink-0" />
            <span className="font-black text-md whitespace-nowrap">
              Volver
            </span>
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + '/');

              return (
                <li key={item.id}>
                  <button
                    onClick={() => router.push(item.href)}
                    className={`
                      w-full relative flex items-center h-10 text-sm font-medium transition-colors cursor-pointer px-4 gap-3 group
                      ${isActive
                        ? 'text-gray-900 bg-gray-100'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-gray-900 rounded-r-full" />
                    )}

                    <Icon
                      size={18}
                      className={`shrink-0 transition-colors ${isActive ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-700'
                        }`}
                    />

                    <span className="whitespace-nowrap truncate">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Botón colapsar */}
        <div className="shrink-0 border-t border-gray-100 py-3 px-4 flex justify-end">
          <button
            onClick={() => setExpanded(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition cursor-pointer"
            aria-label="Contraer menú"
            title="Contraer"
          >
            <PanelLeftClose size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}