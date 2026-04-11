<script setup lang="ts">
const { data: checkResult } = await useFetch<{ authenticated: boolean }>('/api/holoffice/check')
const isAuthenticated = ref(checkResult.value?.authenticated ?? false)
const password = ref('')
const error = ref(false)
const loading = ref(false)

async function handleSubmit() {
  loading.value = true
  error.value = false
  try {
    const res = await $fetch<{ success: boolean }>('/api/holoffice/auth', {
      method: 'POST',
      body: { password: password.value },
    })
    if (res.success) {
      isAuthenticated.value = true
    } else {
      error.value = true
    }
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="overflow-y-auto flex flex-col w-screen h-screen bg-body">
    <!-- Password Modal -->
    <div
      v-if="!isAuthenticated"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    >
      <div class="flex flex-col gap-6 w-full max-w-[400px] p-8 bg-[#F0F0F0] shadow-child">
        <h2>{{ $t('holoffice.modal_title') }}</h2>
        <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <input
            v-model="password"
            type="password"
            :placeholder="$t('holoffice.placeholder')"
            class="w-full px-3 py-2 bg-transparent border-b border-[#378137] outline-none body-sm"
            autofocus
          />
          <p v-if="error" class="body-sm text-red-500">{{ $t('holoffice.error') }}</p>
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-2 text-sm font-medium text-white bg-[#378137] rounded cursor-pointer hover:bg-[#2d6b2d] disabled:opacity-50"
          >
            {{ loading ? '...' : $t('holoffice.submit') }}
          </button>
        </form>
      </div>
    </div>

    <!-- Page Content (visible only after auth) -->
    <template v-if="isAuthenticated">
      <div class="flex flex-col items-center justify-center flex-1 gap-4 p-8">
        <h1>Holoffice</h1>
        <p class="body-sm text-black/75">{{ $t('holoffice.placeholder_content') }}</p>
      </div>
    </template>
  </div>
</template>
