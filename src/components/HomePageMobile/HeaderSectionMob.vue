<script setup>

const emit = defineEmits(["handleDisplay"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}
</script>

<template>
  <div
    class="grid grid-cols-9 pt-[20vh] inset-0 bg-cover bg-center"
    :style="{ backgroundImage: `url(/images/yadakmain.png)`, height:'90vh' }"
  >
    <div class="absolute inset-0 opacity-100 bg-[#0000009c]" :style="{ height:'90vh' }"></div>
    <div class="col-span-full flex items-center flex-col text-center">
      <p class="text-5xl text-neutral-100 font-semibold z-10">یدک کش و خدمات خودرویی سیار</p>
      <p class="text-5xl text-neutral-100 font-semibold z-10 mt-3">مطمئن</p>
      <p class="text-2xl mt-10 text-neutral-100 font-semibold z-10">با مدیریت مهدی مزینانی</p>
      <a
        href="tel:+989191108784"
        class="text-neutral-100 hover:text-red-600 mt-3 transition-all duration-300 hover:scale-150 z-10"
      >۰۹۱۹۱۱۰۸۷۸۴</a>
      <div class="z-10">
        <img src="/images/logo.png" class="h-[200px] w-[200px]" alt />
      </div>
    </div>
  </div>
</template>

  <style scoped>
</style>