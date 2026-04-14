<script setup>
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Autoplay, EffectCoverflow, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";
const modules = [Pagination, Autoplay, EffectCoverflow, EffectFade];

const slides = ["images/yadak1.jpg", "images/yadak2.jpg", "images/yadak3.jpg", "images/yadak4.jpg", "images/yadak5.jpg", "images/yadak6.jpg"];
</script>
<template>
  <div class="grid grid-cols-12">
    <!-- <div class="col-span-full flex justify-center text-center">
      <p class="text-4xl font-normal"><span class="font-semibold text-5xl">مطمئن</span> همراه همیشگی شما در جاده‌های شرق و جنوب تهران</p>
    </div> -->
    <div dir="rtl" class="col-span-full mt-5 lg:px-20 sm:px-5">
      <p class="text-xl leading-relaxed text-justify">
        ریخته‌گری یکی از قدیمی‌ترین و دقیق‌ترین روش‌های تولید قطعات فلزی است؛ جایی که فلز مذاب در قالب‌های ویژه ریخته می‌شود تا به شکلی دقیق و مهندسی‌شده تبدیل گردد. آلومینیوم
        به‌دلیل وزن کم، مقاومت بالا و قابلیت ماشین‌کاری عالی، انتخابی ایده‌آل برای صنایع مختلف است. در این فرایند، دقت ساخت و کیفیت قالب‌گیری نقش اساسی در عملکرد نهایی قطعه دارند.
        مجموعه <span class="font-semibold">«بهتوان راحل»</span> با تکیه بر تجربه، دانش و تجهیزات تخصصی، تلاش می‌کند محصولاتی ارائه دهد که استانداردهای سخت‌گیرانه صنعتی را برآورده کنند. ما باور داریم
        کیفیت از همان لحظه‌ای آغاز می‌شود که فلز ذوب می‌شود و شکل می‌گیرد.
      </p>
    </div>
    <!-- desktop swier -->
    <div class="col-span-full lg:block hidden px-20 mt-10">
      <swiper
        :effect="'coverflow'"
        :slidesPerView="3"
        :loop="true"
        :grabCursor="true"
        :autoplay="{
          delay: 2500,
          disableOnInteraction: false,
        }"
        :coverflowEffect="{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }"
        @slideChange="updateSelectedImage"
        :modules="modules">
        <swiper-slide v-for="(slide, index) in slides" :key="index">
          <img :src="slide" class="h-[60vh] w-[80vh] bg-cover bg-center" alt />
        </swiper-slide>
      </swiper>
    </div>
    <!-- mobile swier -->
    <div class="col-span-full lg:hidden block px-4 mt-10">
      <swiper
        :effect="'fade'"
        :spaceBetween="30"
        :loop="true"
        :grabCursor="true"
        :autoplay="{
          delay: 2500,
          disableOnInteraction: false,
        }"
        :modules="modules">
        <swiper-slide v-for="(slide, index) in slides" :key="index">
          <img :src="slide" class="h-[50vh] w-[100vh] bg-cover bg-center" alt />
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<style scoped></style>
