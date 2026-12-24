import { useMutation } from "@tanstack/vue-query";

import Api from "../../service/api";

import Cookies from "js-cookie";

export const useUserDelete = () => {
    return useMutation({
        // Mutation function untuk delete user
        mutationFn: async (id: number) => {
            // ambil token dari Cookies
            const token = Cookies.get('token')

            // Lakukan request DELETE ke endpoint API
            const response = await Api.delete(`/api/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            // kembalikan response
            return response.data
        }
    })
}
