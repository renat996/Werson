const API_BASE_URL = 'https://fakestoreapi.com'; 

export async function fetchProducts() {
  const res = await fetch(`${API_BASE_URL}/products`);
  if (!res.ok) {
    throw new Error('Не удалось загрузить список товаров');
  }
  return res.json();
}

export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!res.ok) {
    throw new Error('Товар не найден');
  }
  return res.json();
}