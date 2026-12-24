import Link from 'next/link';

export default function CategoryCard({ category }) {
  // Asumimos que category tiene la forma { id: 1, name: 'Celulares y Tablets', image: 'url_de_cloudinary' }
  return (
    <Link
      href={`/products?category=${category.id}`}
      prefetch={false}
      className="group bg-white rounded-md border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col overflow-hidden"
      style={{ width: '120px', height: '160px' }}
    >
      {/* Contenedor de la Imagen */}
      <div className="h-2/3 w-full bg-gray-50 flex items-center justify-center p-3 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      {/* Contenedor del Título */}
      <div className="h-1/3 w-full flex items-center justify-center p-2 text-center border-t border-gray-50 bg-white">
        <p className="text-sm font-semibold text-gray-600 group-hover:text-black transition line-clamp-2 leading-tight">
          {category.name}
        </p>
      </div>
    </Link>
  );
}