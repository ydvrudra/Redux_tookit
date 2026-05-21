//features/product/cartApi

export const AddToCart = async(item) => {
    const response = await fetch('https://dummyjson.com/cart', {
        method:'POST',
        body:JSON.stringify(item),
        headers: { 'content-type':'application/json'}
    })
    const data = await response.json()
    return data
}