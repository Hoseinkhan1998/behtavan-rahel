<script setup>
import { ref } from "vue";
import Header from "./HomePage/Header.vue";
import Footer from "./HomePage/Footer.vue";

const emit = defineEmits(["handleDisplay", "goBack"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}
function goback() {
  emit("goBack");
}

const userContent = `
شرکت سنجش پژوهش کنگرو (CanGrow) با هدف رشد و پیشرفت مشتریان خود از طریق خدمات مستشاری به اشخاص حقیقی و حقوقی پا به عرصه ظهور گذاشته است. بطوریکه توسط آموزش ، مشاوره و اجرای پروژه های اجرائی توانسته احساس رضایت و وفاداری مشتریان خود را جلب کند.

دلیل موفقیت ما در رضایت مشتری هایمان استفاده و به کارگیری از اساتید دانشگاهی و کارافرینان مجرب در حوزه ی کسب و کار است. از آنجایی که این ادعا را داریم که برای رشد کسب‌و‌کار شما آمده‌ایم. جریان مالی شرکت را بصورت نتیجه محور رقم زده‌ایم. بطوریکه رشد خود را در گرو رشد مشتری هایمان می‌دانیم.

ماموریت ما درکنگرو تلاش برای رشد کسب و کارها از طریق به کارگیری علم مدیریت است.
علت موفقیت افراد در گذشته شانس یا اقبال نام می‌گرفت. اماامروز این شانس و اقبال بلند منوط به دانش، علم و مهارت است. مثل یک تردستی، تا زمانی که مخاطب از راز آن آگاه نباشد آن را سحر یا جادو می‌نامد. با دانش مدیریت مولفه‌های موثر بر موفقیت کسب‌وکار قابل بررسی و محاسبه شده‌است. چراکه داشتن این دانش به ما این امکان را می‌دهد تا تمامی موانع،چالش‌ها و تهدیدها را پشت سر گذاشته و راهی صاف و هموار برای رسیدن به قله موفقیت را در کمترین زمان طی نماییم. هدف اصلی ما در کنگرو رهایی ذهن شما از دانش مدیریت است؛ چراکه متخصصین ما با مطالعه و پژوهش در این حوزه می‌توانند نقش آفرینی موثری در رشد و پیشرفت کسب‌و‌کار شما داشته باشند. مطالعه و پژوهش در علم مدیریت، فرهنگ سازمانی کنگرو را شکل می‌دهد. ما این علم را قطعه‌ای از پازل موفقیت می‌دانیم. ما همواره در تلاش ایم تا پازل موفقیت مشتریان خود را از طریق ارائه خدمات مستشاری کامل کنی.
`;
</script>

<template>
  <!-- عکس اصلی -->
  <div dir="rtl" class="relative grid grid-cols-12">
    <div
      class="relative col-span-full -top-[88px] inset-0 bg-cover bg-center"
      :style="{  backgroundImage: `url(images/film.png)`,height:'70vh' }"
    >
      <div class="absolute inset-0 opacity-100 bg-[#00000069]" :style="{ height:'70vh' }"></div>
      <!-- قسمت معرفی -->
      <div class="w-full absolute bottom-20">
        <div class="flex mr-10">
          <div class="flex flex-col gap-3 text-neutral-100 px-10 py-3 rounded-lg backdrop-blur">
            <!-- عنوان -->
            <p class="text-4xl font-semibold">درباره ما</p>
          </div>
        </div>
      </div>
    </div>
    <div class="col-span-full mt-10 px-20">
      <pre>{{ userContent }}</pre>
    </div>
  </div>
</template>

<style scoped>
pre {
  white-space: pre-wrap; /* متن با شکست خطوط و فاصله‌ها نمایش داده شود */
  font-family: inherit; /* فونت پیش‌فرض را برای یکدستی حفظ کن */
  line-height: 1.6; /* ارتفاع خطوط را کمی بهبود بده */
}
</style>