import { useMutation } from "@tanstack/vue-query";

import Api from "../../service/api";

import Cookies from "js-cookie";

interface UserRequest {
    name: string;
    username: string;
    email: string;
    password?: string
}

export const useUserUpdate = () => {
    return useMutation({
        // Mutation untuk update user
        mutationFn: async ({ id, data }: { id: number, data: UserRequest }) => {
            // ambil token dari cookies
            const token = Cookies.get('token')

            // Gunakan service Api untuk melakukan update user
            const response = await Api.put(`/api/users/${id}`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            // Mengambil response data
            return response.data;
        }
    })
}
