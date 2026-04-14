<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import HeaderSectionMob from "./HeaderSectionMob.vue";
import OurTeamMob from "./OurTeamMob.vue";
import LastNewsMob from "./LastNewsMob.vue";
import OurCustomersMob from "./OurCustomersMob.vue";
import OurModulesMob from "./OurModulesMob.vue";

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

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div class="grid grid-cols-12">
    <div class="col-span-full -mt-20">
      <HeaderSectionMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-20 playtable">
      <OurModulesMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-36">
      <OurTeamMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-36">
      <LastNewsMob @handleDisplay="handleDisplay" />
    </div>
    <div class="col-span-full mt-36">
      <OurCustomersMob @handleDisplay="handleDisplay" />
    </div>
  </div>
  <button v-if="showScrollToTop" @click="scrollToTop" class="fixed bottom-4 left-4">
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
