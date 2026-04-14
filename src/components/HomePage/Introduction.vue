<script setup>
import { ref, onMounted } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Pagination, Autoplay, EffectCoverflow, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import 'swiper/css/effect-fade';
const modules = [Pagination, Autoplay, EffectCoverflow, EffectFade];

const slides = [
  "images/yadak1.jpg",
  "images/yadak2.jpg",
  "images/yadak3.jpg",
  "images/yadak4.jpg",
  "images/yadak5.jpg",
  "images/yadak6.jpg",
];
</script>
<template>
  <div class="grid grid-cols-12">
    <div class="col-span-full flex justify-center text-center">
      <p class="text-4xl font-normal">
        <span class="font-semibold text-5xl">مطمئن</span> همراه همیشگی شما در جاده‌های شرق و جنوب تهران
      </p>
    </div>
    <div dir="rtl" class="col-span-full mt-5 lg:px-20 sm:px-5">
      <p class="text-xl leading-relaxed">
        شرکت
        <span class="font-semibold text-lg">«مطمئن»</span> با بیش از ۱۵ سال سابقه درخشان در زمینه خدمات یدک‌کشی و تعمیرات سیار، یکی از نام‌های قابل اعتماد در صنعت امداد خودرو است.
        <br />ما در
        <span class="font-semibold text-lg">«مطمئن»</span> با ارائه خدمات حرفه‌ای یدک‌کشی، خودروهای شما را در سریع‌ترین زمان ممکن به مقصد دلخواه منتقل می‌کنیم و در مواقع اضطراری، تعمیرات فوری را در محل انجام می‌دهیم. خدماتی که نه تنها در جاده‌ها، بلکه در زندگی روزمره، به‌ویژه هنگام خرابی ناگهانی خودرو، یک نیاز ضروری محسوب می‌شود. فعالیت اصلی ما در مناطق
        <span
          class="font-semibold text-lg"
        >شرق</span> و
        <span class="font-semibold text-lg">جنوب</span> تهران متمرکزه و همیشه آماده‌ایم تا با سرعت و دقت به کمک شما بیاییم. هدفمون اینه که آرامش و اطمینان رو به رانندگان هدیه بدیم!
        <br />حمل خودروی با سیستم چرخ گیر بدون آسیب رسانی به خودرو، امداد رسانی به اکثر نقاط تهران و حومه،خدمات شبانه روزی ،با نازلترین قیمت امدادخودرو
        <span
          class="font-semibold text-lg"
        >مطمئن</span> جزوء ارزان ترین یدک کش ها درسطح تهران میباشد.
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
        :modules="modules"
      >
        <swiper-slide v-for="(slide, index) in slides" :key="index">
          <img :src="slide" class=" h-[80vh] w-[80vh] bg-cover bg-center" alt />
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
        :modules="modules"
      >
        <swiper-slide v-for="(slide, index) in slides" :key="index">
          <img :src="slide" class=" h-[50vh] w-[100vh] bg-cover bg-center" alt />
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>



<style scoped>
</style>