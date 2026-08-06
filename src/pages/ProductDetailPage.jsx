import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { ProductDetailSkeleton } from '../components/Skeleton';
import './ProductDetailPage.css';

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = useProduct(id);

  if (isLoading) {
    return (
      <div className="product-detail-page">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="product-detail-page product-detail-page--error">
        <p>Товар не найден</p>
        <button className="btn-back" onClick={() => navigate('/products')}>
          Назад к списку
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <button className="btn-back btn-back--top" onClick={() => navigate('/products')}>
        ← Назад к списку
      </button>

    <div className="product-detail">
        <img
          src={product.image}
          alt={product.name}
          className="product-detail__image"
        />
        <div className="product-detail__info">
          <h1 className="product-detail__title">{product.name}</h1>
          <p className="product-detail__price">{product.price} ₽</p>
          {product.category && (
            <p className="product-detail__category">Категория: {product.category.name}</p>
          )}
          <p className="product-detail__description">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
  