import { useQuery } from "@tanstack/vue-query";

import Api from "../../service/api";

import Cookies from "js-cookie";

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
}

// composable useUserById dengan parameter id dan return tyoe User
export const useUserById = (id: number) => {
    return useQuery<User, Error>({

        // query key, disesuaikan dengan ID user untuk caching
        queryKey: ['user', id],

          queryFn: async () => {

              // get token from Cookies
              const token = Cookies.get('token');

              // get user by Id from Api
              const response = await Api.get(`api/users/${id}`, {
                  headers: {
                      Authorization: `Bearer ${token}`
                  }
              });

              // return data
              return response.data.data as User;
          }
    })
}
