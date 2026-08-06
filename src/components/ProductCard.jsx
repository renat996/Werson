import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

export function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/products/${product._id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/products/${product._id}`)}
    >
      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
        />
      ) : (
        <div className="product-card__image product-card__image--placeholder">Нет фото</div>
      )}
      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__price">{product.price} ₽</p>
      </div>
    </div>
  );
}