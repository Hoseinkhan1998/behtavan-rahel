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
      <img src="/public/images/logowhite.png" class="rounded-full h-20 w-28" alt />
    </div>
    <div class="col-span-10 flex flex-row items-center gap-8 pe-5">
      <router-link to="/" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110">خانه</router-link>
      <router-link @click="scrollToService(1)" to="/" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110">خدمات</router-link>
      <router-link to="/aboutus" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"> درباره ما </router-link>
      <router-link to="/contactus" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"> تماس باما </router-link>
    </div>
    <div class="col-span-1">
      <a href="tel:09125269407" class="text-neutral-100 bg-green-700 rounded-lg px-3 py-1 hover:bg-green-600 transition-all duration-300">تماس با ما</a>
    </div>
  </div>
</template>
