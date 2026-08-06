import $mainApi from "./mainApi"

export async function fetchProducts() {
  const { data } = await $mainApi.get("/products")
  return data.data 
}

export async function fetchProductById(id) {
  const { data } = await $mainApi.get(`/products/${id}`)
  return data.data 
}