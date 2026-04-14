<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router"; // اضافه کردن useRouter
import { useDark, useToggle } from "@vueuse/core";
// import { Link } from "@inertiajs/inertia-vue3";

const router = useRouter(); // استفاده از useRouter

const emit = defineEmits(["scrollToService"]);
function scrollToService(id) {
  emit("scrollToService", id);
}
</script>

<template>
  <div dir="rtl" class="items-center grid grid-cols-12">
    <div class="col-span-1">
      <img src="/public/images/logo.png" class="rounded-full h-20 w-20" alt />
    </div>
    <div class="col-span-10 flex flex-row items-center justify-between pe-5">
      <p 
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >خانه</p>
      <p @click="scrollToService(1)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >یدک کش</p>
      <p @click="scrollToService(2)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >خودروبر</p>
      <p @click="scrollToService(3)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >جرثفیل سبک وسنگین</p>
      <p @click="scrollToService(4)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >اعزام امداد گر</p>
      <p @click="scrollToService(5)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >امداد رسانی</p>
      <p @click="scrollToService(6)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >پنچری در محل</p>
      <p @click="scrollToService(7)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >باطری به باطری</p>
      <p @click="scrollToService(8)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >سوخت رسانی</p>
      <p @click="scrollToService(9)"
        class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"
      >تعویض زاپاس</p>
    </div>
    <div class="col-span-1">
      <a
        href="tel:09191108784"
        class="text-neutral-100 bg-green-700 rounded-lg px-3 py-1 hover:bg-green-600 transition-all duration-300"
      >تماس با ما</a>
    </div>
  </div>
</template>

