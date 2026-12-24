<script setup lang="ts">
// import ref dan reactive dari vue
import { reactive, ref } from 'vue';
//import useRouter dari vue-router
import { useRouter } from 'vue-router';

// import ref dan reactive dari vue

const router = useRouter()

// form state
const name = ref<string>('')
const username = ref<string>('')
const email = ref<string>('')
const password  = ref<string>('')

// validation errors
const errors = reactive<Record<string, string>>({})

// Mutations
const { mutate, isPending } = useUserCreate()


</script>
