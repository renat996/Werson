import './Skeleton.css';

export function ProductDetailSkeleton() {
  return (
    <div className="product-detail">
      <div className="skeleton skeleton--image" />
      <div className="product-detail__info">
        <div className="skeleton skeleton--line" style={{ width: '60%', height: 28 }} />
        <div className="skeleton skeleton--line" style={{ width: '30%', height: 22, marginTop: 12 }} />
        <div className="skeleton skeleton--line" style={{ width: '100%', height: 16, marginTop: 20 }} />
        <div className="skeleton skeleton--line" style={{ width: '90%', height: 16, marginTop: 8 }} />
        <div className="skeleton skeleton--line" style={{ width: '80%', height: 16, marginTop: 8 }} />
      </div>
    </div>
  );
}