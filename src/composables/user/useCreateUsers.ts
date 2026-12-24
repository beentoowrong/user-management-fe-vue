import { useMutation } from "@tanstack/vue-query";

import Api from "../../service/api";

import Cookies from "js-cookie";

interface userRequest {
    name: string;
    username: string;
    email: string;
    password: string;
}

export const useUserCreate = () => {
    return useMutation({

      // mutation untuk create user
        mutationFn: async (data: userRequest) => {
          // get token from Cookies
            const token = Cookies.get("token");

          // menggunakan service API untuk Register
            const response = await Api.post('/api/users', data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
          // mengembalikan response data
            return response.data;
      }
    })
}
