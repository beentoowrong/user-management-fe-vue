<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useRegister } from '../../composables/auth/userRegister';

interface ValidationErrors {
    [key: string]: string;
}

const router = useRouter();

const name = ref<string>('')
const username = ref<string>('')
const email = ref<string>('')
const password = ref<string>('')

const errors = reactive<ValidationErrors>({});

const { mutate, isPending } = useRegister();

const handleRegister = (e: Event) => {
    e.preventDefault()

    // call mutate function from useRegister
    mutate(
      {
            name: name.value,
            username: username.value,
            email: email.value,
            password: password.value
        },
        {
            onSuccess: () => {
              // redirect to login page after success
              router.push("/login")
            },
            onError: (error: any) => {
          // assign error with the error response
          Object.assign(errors, error.response.data.errors)
        },
      }
    )
}

</script>

<template>
<div class="p-5 mb-4 bg-light rounded-3 shadow-sm">
        <div class="container-fluid py-5">
            <h1 class="display-5 fw-bold">HALAMAN REGISTER</h1>
            <p class="col-md-12 fs-4">Belajar FullStack Developer dengan Golang dan Vue 3 TypeScript</p>
        </div>
    </div>
</template>
