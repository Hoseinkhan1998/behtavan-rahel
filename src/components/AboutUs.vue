<script setup>
import { ref } from "vue";
import Header from "./HomePage/Header.vue";
import Footer from "./HomePage/Footer.vue";
import HeaderMob from "./HomePageMobile/HeaderMob.vue";

const emit = defineEmits(["handleDisplay", "goBack"]);

function handleDisplay(item) {
  emit("handleDisplay", item);
}
function goback() {
  emit("goBack");
}

const userContent = `مجموعه «بهتوان راحل» با مدیریت جناب آقای مزینانی و بیش از بیست سال تجربه در صنعت ریخته‌گری آلومینیوم، یکی از فعالان باسابقه و مورد اعتماد در این حوزه به شمار می‌رود. ریخته‌گری آلومینیوم هنری صنعتی است که در آن فلز مذاب در قالب‌های دقیق ریخته می‌شود تا قطعاتی مقاوم و مهندسی‌شده شکل بگیرند؛ و ما طی سال‌ها فعالیت، این هنر را به استانداردی تبدیل کرده‌ایم که کیفیت و دقت در آن حرف اول را می‌زند. تیم ما از کارگران زبردست و متخصصی تشکیل شده که مهارت عملی را با تجربه طولانی ترکیب کرده‌اند تا بهترین نتیجه را ارائه دهند. در بهتوان راحل، هر قطعه از مرحله طراحی تا قالب‌سازی و تولید، با نظارت کامل و رعایت اصول فنی انجام می‌شود. هدف ما ارائه محصولاتی است که هم پاسخگوی نیاز صنایع باشند و هم نشان‌دهنده تعهد ما به کیفیت و صداقت در کار.`;
</script>

<template>
  <!-- عکس اصلی -->
  <div dir="rtl" class="relative grid grid-cols-12">
    <div class="col-span-full z-20 sticky top-0 lg:block hidden">
      <div class="bg-[#000000af] text-white px-5 backdrop-blur-sm">
        <Header @scrollToService="scrollToService" />
      </div>
    </div>
    <div class="col-span-full sticky top-0 z-20 lg:hidden block">
      <div class="bg-[#000000d2] text-white px-5 py-4 backdrop-blur">
        <HeaderMob @scrollToService="scrollToService" />
      </div>
    </div>
    <div class="relative col-span-full inset-0 bg-cover bg-center" :style="{ backgroundImage: `url(images/film.png)`, height: '70vh' }">
      <div class="absolute inset-0 opacity-100 bg-[#00000069]" :style="{ height: '70vh' }"></div>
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
    <div class="col-span-full text-justify leading-relaxed mt-10 sm:px-2 lg:px-20">
      <p>
        به طور کلی، ریخته گری فرایندی است که در آن با ذوب فلز و آلیاژ، تزریق آن به قالب و در نهایت سردکردن مذاب، قطعات مختلف ساخته می‌شود. با در نظر داشتن این تعریف، در ریخته گری
        آلومینیوم، این فلز و آلیاژهای آن تحت حرارت قرار می‌گیرند تا ذوب شوند. سپس مذاب فلز در قالبی مشخص ریخته می‌شود تا شکل آن را به خود بگیرد. پس از سرد شدن و حذف قالب، قطعه
        نهایی تولید می‌گردد. هر چند ممکن است به فرایندهای پس از ریخته گری چون عملیات حرارتی یا پرداخت سطحی نیاز داشته باشد. ریخته گری، روش‌های مختلفی دارد که هر کدام نیز ویژگی‌های
        خاص خود را دارند. با توجه به جنس فلز، نوع قطعه و ویژگی‌های قطعه مورد نظر، یکی از این روش‌ها انتخاب خواهد شد. پیشنهاد ما به شما، مطالعه مقاله ریخته گری برای شناخت بهتر این
        روش‌ها است. بر اساس این توضیحات، باید گفت که ریخته گری آلومینیوم به روش‌های مختلفی قابل انجام است. اما فرد متخصص ریخته گری، با توجه به اندازه قطعه، پرداخت سطحی مورد نیاز،
        ویژگی‌های قطعه نهایی و البته هزینه‌های تولید، یکی از روش‌ها را انتخاب خواهد کرد
      </p>
    </div>
    <div class="col-span-full text-justify leading-relaxed mt-10 sm:px-2 lg:px-20">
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
