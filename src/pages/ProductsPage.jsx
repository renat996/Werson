import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import './ProductsPage.css';

export function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();

  if (isLoading) {
    return <p className="status-message">Загрузка товаров...</p>;
  }

  if (isError) {
    return <p className="status-message status-message--error">Не удалось загрузить товары</p>;
  }

  return (
    <div className="products-page">
      <h1 className="products-page__title">Товары</h1>
      <div className="products-grid">
        {products.map((product) => (
           <ProductCard key={product._id} product={product} />
           ))}
      </div>
    </div>
  );
}