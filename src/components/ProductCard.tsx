import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Product {
  id: number;
  image: string;
  title: string;
  author: string;
  price: number;
  prevPrice?: number;
  sales: number;
  rating: number;
  ratingCount: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="product-item section-bg">
      <div className="product-item__thumb d-flex">
        <Link scroll={false} href="/product-details" className="link w-100">
          <Image src={product.image} alt={product.title} width={300} height={200} className="cover-img" />
        </Link>
        <button type="button" className="product-item__wishlist">
          <i className="fas fa-heart" />
        </button>
      </div>
      <div className="product-item__content">
        <h6 className="product-item__title">
          <Link scroll={false} href="/product-details" className="link">
            {product.title}
          </Link>
        </h6>
        <div className="product-item__info flx-between gap-2">
          <span className="product-item__author">
            by{' '}
            <Link scroll={false} href="/profile" className="link hover-text-decoration-underline">
              {product.author}
            </Link>
          </span>
          <div className="flx-align gap-2">
            <h6 className="product-item__price mb-0">${product.price}</h6>
            {product.prevPrice && (
              <span className="product-item__prevPrice text-decoration-line-through">
                ${product.prevPrice}
              </span>
            )}
          </div>
        </div>
        <div className="product-item__bottom flx-between gap-2">
          <div>
            <span className="product-item__sales font-14 mb-2">{product.sales} Sales</span>
            <div className="d-flex align-items-center gap-1">
              <ul className="star-rating">
                {[...Array(5)].map((_, i) => (
                  <li className="star-rating__item font-11" key={i}>
                    <i className={i < product.rating ? 'fas fa-star' : 'far fa-star'} />
                  </li>
                ))}
              </ul>
              <span className="star-rating__text text-heading fw-500 font-14">
                ({product.ratingCount})
              </span>
            </div>
          </div>
          <Link scroll={false} href="/product-details" className="btn btn-outline-light btn-sm pill">
            Live Demo
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
