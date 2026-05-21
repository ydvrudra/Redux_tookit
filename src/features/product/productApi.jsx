//features/product/productApi


export const fetchAllProducts = async() => {
    const response = await fetch('https://dummyjson.com/products')
    const data = await response.json();
    return data;
}