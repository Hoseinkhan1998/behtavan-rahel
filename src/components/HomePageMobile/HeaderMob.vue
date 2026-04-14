<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router"; // اضافه کردن useRouter
import { useDark, useToggle } from "@vueuse/core";

const router = useRouter(); // استفاده از useRouter

const emit = defineEmits(["scrollToService"]);
function scrollToService(id) {
  emit("scrollToService", id);
}
</script>

<template>
  <div dir="rtl" class="flex flex-row items-center py-3 justify-between">
    <!-- <div class="flex flex-row items-center gap-4">
      <img src="/images/logowhite.png" class="rounded-full h-28 w-36 -my-5" alt />
    </div> -->

    <router-link to="/" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110">خانه</router-link>
    <router-link to="/aboutus" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"> درباره ما </router-link>
    <router-link to="/contactus" class="cursor-pointer font-semibold hover:text-red-600 transition-all duration-150 hover:scale-110"> تماس باما </router-link>
    <a href="tel:09125269407" class="rounded-lg border-2 border-neutral-400 border-solid bg-green-600 px-[1vh] py-[6px] text-neutral-100">09125269407</a>
  </div>
</template>
