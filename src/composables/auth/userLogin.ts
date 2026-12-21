import { useMutation } from '@tanstack/vue-query';
import Api from '../../service/api'

interface LoginRequest {
    username: string;
    password: string;
}

export const useLogin = () => {
    return useMutation({

        // mutation untuk login
        mutationFn: async (data: LoginRequest) => {

            // menggunakan service API untuk login
            const response = await Api.post('/api/login', data);

            // mengembalikan response data
            return response.data
        }
    })
}
