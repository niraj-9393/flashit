import api from "@/lib/axios";
import type { ApiResponse, Product } from "@/Types/product.type";

export const getAllProducts = async(): Promise<Product[]> => {
 const response = await api.get<ApiResponse<Product[]>>(
    '/product'
 )
 return response.data.data;
}
export const getProductById = async (productId: string): Promise<Product> => {
 const response = await api.get<ApiResponse<Product>>(
    `/product/${productId}`
 )
 return response.data.data;
}
export const getSimilarProduct = async(productId:string): Promise<Product[]> => {
 const response = await api.get<ApiResponse<Product[]>>(
    `/product/similar/${productId}`
 )
 return response.data.data;
}
