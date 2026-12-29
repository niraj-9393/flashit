import api from "@/lib/axios";


export const getAllCategory = async () => {
  const response = await api.get("/category");
  return response.data.data;
};
