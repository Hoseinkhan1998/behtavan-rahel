<script setup>
const emit = defineEmits(["handleDisplay"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}
</script>

<template>
  <div class="grid grid-cols-9 pt-[20vh] inset-0 bg-cover bg-center" :style="{ backgroundImage: `url(/images/yadakmain.png)`, height: '90vh' }">
    <div class="absolute inset-0 opacity-100 bg-[#0000009c]" :style="{ height: '90vh' }"></div>
    <div class="col-span-full flex items-center flex-col text-center">
      <p class="text-5xl text-neutral-100 font-semibold z-10">بهتوان راحل</p>
      <p class="text-5xl text-neutral-100 leading-normal font-semibold z-10 mt-3">مهندسی کیفیت در ریخته‌گری آلومینیوم</p>
      <p class="text-2xl mt-10 text-neutral-100 font-semibold z-10">کیفیت را ریخته‌گری می‌کنیم</p>
    </div>
  </div>
</template>

<style scoped></style>
