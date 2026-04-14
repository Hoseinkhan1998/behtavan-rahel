<script setup>
import Header from "./Header.vue";

const emit = defineEmits(["handleDisplay"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}
</script>

<template>
  <div
    class="grid grid-cols-9 items-center inset-0 bg-cover bg-center"
    :style="{ backgroundImage: `url(/images/yadakmain.png)`, height:'105vh' }"
  >
    <div class="absolute inset-0 opacity-100 bg-[#000000bb]" :style="{ height:'102vh' }"></div>
    <div class="col-span-full flex items-center flex-col justify-center">
      <p class="text-5xl text-neutral-100 font-semibold z-10">یدک کش و خدمات خودرویی سیار</p>
      <p class="text-5xl text-neutral-100 font-semibold z-10">مطمئن</p>
      <p class="text-2xl mt-10 text-neutral-100 font-semibold z-10">با مدیریت مهدی مزینانی</p>
      <a
        href="tel:09191108784"
        class="text-neutral-100 hover:text-red-600 mt-3 transition-all duration-300 hover:scale-150 z-10"
      >۰۹۱۹۱۱۰۸۷۸۴</a>
      <div class="z-10" >
        <img src="/images/logo.png" class="h-[200px]  w-[200px]" alt />
      </div>
    </div>
  </div>
</template>

  <style scoped>
</style>