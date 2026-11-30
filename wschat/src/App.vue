<script setup>
  import { onMounted, ref } from 'vue';
  import { WSClientRoom } from 'wsmini';

  const data = ref('');

  onMounted(async () => {
    const wsClient = new WSClientRoom('ws://localhost:8889');
    await wsClient.connect();
    data.value = await wsClient.rpc('hello');
  })
</script>

<template>
  <h1>IM Chat</h1>
  <p>{{ data }}</p>
</template>
