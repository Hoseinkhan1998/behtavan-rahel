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
    <div class="flex flex-row items-center gap-4">
      <img src="/images/logo.png" class="rounded-full h-20 w-20 -my-5" alt />
      <div class="w-full flex items-center justify-between">
        <div class="dropdown">
          <div
            tabindex="0"
            role="button"
            class="rounded-lg border-2 focus:bg-red-600 border-neutral-400 border-solid px-[1vh] py-1 flex flex-row items-center gap-1"
          >
            <p class="text-lg font-semibold">خدمات ما</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <ul
            tabindex="0"
            class="dropdown-content menu gap-4 bg-base-100 rounded-box z-1 w-48 p-4 mt-5 shadow-sm"
          >
            <li @click="scrollToService(1)" class="text-lg">یدک کش</li>
            <li @click="scrollToService(2)" class="text-lg">خودروبر</li>
            <li @click="scrollToService(3)" class="text-lg">جرثفیل سبک وسنگین</li>
            <li @click="scrollToService(4)" class="text-lg">اعزام امداد گر</li>
            <li @click="scrollToService(5)" class="text-lg">امداد رسانی</li>
            <li @click="scrollToService(6)" class="text-lg">پنچری در محل</li>
            <li @click="scrollToService(7)" class="text-lg">باطری به باطری</li>
            <li @click="scrollToService(8)" class="text-lg">سوخت رسانی</li>
            <li @click="scrollToService(9)" class="text-lg">تعویض زاپاس</li>
          </ul>
        </div>
      </div>
    </div>
    <a
      href="tel:02133590271"
      class="rounded-lg border-2 border-neutral-400 border-solid bg-green-600 px-[1vh] py-[6px] text-neutral-100"
    >02133590271</a>
  </div>
</template>
