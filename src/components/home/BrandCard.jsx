import Link from 'next/link';

export default function BrandCard({ brand }) {
  return (
    <Link
      href={`/products?brand=${encodeURIComponent(brand.name)}`}
      prefetch={false}
      className="group bg-white rounded-full border border-gray-100 shadow-md hover:shadow-xl transition flex flex-col items-center justify-center gap-3"
      style={{ width: '120px', height: '120px' }}
    >
      <img
        src={brand.logo}
        alt={brand.name}
        style={{ height: '30px', objectFit: 'contain', filter: 'grayscale(100%)', transition: 'filter 0.3s' }}
        className="group-hover:grayscale-0"
      />
      <p className="text-sm font-semibold text-gray-600 group-hover:text-black transition">
        {brand.name}
      </p>
    </Link>
  );
}