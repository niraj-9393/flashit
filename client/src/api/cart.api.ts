import api from "@/lib/axios"

export const  addTocart = async(productId:string)=>{
    const response = await api.post(`/cart/add/${productId}`)
    return response.data.data;
}