<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import HeaderSectionMob from "../HomePageMobile/HeaderSectionMob.vue";
import HeaderSection from "../HomePage/HeaderSection.vue";
import Footer from "./Footer.vue";
import Header from "./Header.vue";
import Services from "./Services.vue";
import Introduction from "./Introduction.vue";
import HeaderMob from "../HomePageMobile/HeaderMob.vue";

const emit = defineEmits(["handleDisplay"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}

const props = defineProps({
  isMobile: Boolean,
});

const showScrollToTop = ref(false);

const handleScroll = () => {
  const playtableElement = document.querySelector(".playtable");
  if (playtableElement) {
    const { top } = playtableElement.getBoundingClientRect();
    showScrollToTop.value = window.scrollY > top;
  }
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function scrollToService(serviceId) {
  const element = document.getElementById(`service-${serviceId}`);
  if (element) {
    // محاسبه موقعیت عنصر نسبت به صفحه و کم کردن 200 پیکسل
    const yOffset = -200;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY + yOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div class="grid grid-cols-12 relative">
    <div class="col-span-full z-20 sticky top-0 lg:block hidden">
      <div class="bg-[#000000af] text-white px-5 backdrop-blur-sm">
        <Header @scrollToService="scrollToService" />
      </div>
    </div>
    <div class="col-span-full z-20 lg:hidden block">
      <div class="bg-[#000000d2] text-white px-5 py-4 backdrop-blur">
        <HeaderMob @scrollToService="scrollToService" />
      </div>
    </div>
    <div class="col-span-full lg:block hidden -mt-24">
      <HeaderSection @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full lg:hidden block -mt-24">
      <HeaderSectionMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-10 playtable">
      <Introduction @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-24">
      <Services @handleDisplay="handleDisplay" />
    </div>
  </div>
  <button
    v-if="showScrollToTop"
    @click="scrollToTop"
    class="fixed lg:bottom-8 bottom-20 z-30 left-4"
  >
    <div class="bg-neutral-700 text-white p-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="size-5"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
      </svg>
    </div>
  </button>
</template>

<style>
.playtable {
  scroll-margin-top: 16px;
}
</style>
