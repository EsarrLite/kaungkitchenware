'use client';

import { Product } from '@/data/products';
import { Phone, MessageCircle, Facebook } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleCall = () => {
    window.open(`tel:${product.phone}`, '_self');
  };

  const handleViber = () => {
    window.open(product.viber, '_blank');
  };

  const handleFacebook = () => {
    window.open(product.facebook, '_blank');
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="relative h-48 bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Fallback to placeholder if image doesn't exist
            const target = e.target as HTMLImageElement;
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIFBsYWNlaG9sZGVyPC90ZXh0Pjwvc3ZnPg==';
          }}
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <span className="text-sm text-orange-500 font-medium">{product.brand}</span>
          <h3 className="text-lg font-semibold text-gray-800 mt-1 line-clamp-2">
            {product.name}
          </h3>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <span className="text-xl font-bold text-orange-500">{product.price}</span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleCall}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Phone className="w-4 h-4" />
            <span>Call Now</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleViber}
              className="bg-purple-500 hover:bg-purple-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Viber</span>
            </button>

            <button
              onClick={handleFacebook}
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 text-sm"
            >
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
