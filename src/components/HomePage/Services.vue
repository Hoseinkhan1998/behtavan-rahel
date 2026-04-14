<script setup>
import { ref, onMounted } from "vue";

const services = ref([
  {
    id: 1,
    title: "یدک کش",
    image: "/images/services/yadakkesh.png",
    description:
      "یدک‌کشی یعنی نجات خودروتون در مواقع خرابی یا تصادف با انتقال سریع و ایمن به مقصد. در «مطمئن» ما با تجهیزات به‌روز و تیمی حرفه‌ای، این کار رو با دقت انجام می‌دیم. ۱۵ سال تجربه‌مون تضمین می‌کنه که خودروی شما در دستای مطمئنیه. تمرکزمون روی شرق و جنوب تهران یعنی دسترسی سریع‌تر به شما. با ما دیگه نگران گیر کردن توی جاده نیستید!",
  },
  {
    id: 2,
    title: "خودروبر",
    image: "/images/services/khodrobar.png",
    description:
      "خودروبر خدمتیه برای جابه‌جایی خودروها به هر نقطه‌ای که بخواید، بدون دردسر و آسیب. «مطمئن» با خودروبرهای پیشرفته و راننده‌های آموزش‌دیده، خیال‌تون رو راحت می‌کنه. سابقه طولانی ما نشون‌دهنده تعهد به کیفیت و اعتماده. در شرق و جنوب تهران، همیشه نزدیک شما هستیم. انتخاب ما یعنی آسودگی خاطر در هر انتقال!",
  },
  {
    id: 3,
    title: "جرثقیل سبک و سنگین",
    image: "/images/services/jaresaghil.png",
    description:
      "جرثقیل سبک و سنگین برای بلند کردن و جابه‌جایی خودروهای کوچک تا بزرگ در شرایط خاصه. «مطمئن» با داشتن جرثقیل‌های مدرن و اپراتورهای ماهر، این کار رو بی‌نقص انجام می‌ده. تجربه ۱۵ ساله‌مون یعنی هیچ چالشی برامون بزرگ نیست. در مناطق شرق و جنوب تهران، سرعت عمل‌مون بی‌رقیبه. ما رو انتخاب کنید چون حرفه‌ای بودن اولویت ماست!",
  },
  {
    id: 4,
    title: "اعزام امدادگر",
    image: "/images/services/ezamemdad.png",
    description:
      "اعزام امدادگر یعنی فرستادن متخصص به محل برای رفع سریع مشکلات خودروی شما. در «مطمئن»، امدادگرهای ما با دانش و ابزار کامل به کمک‌تون میان. سال‌ها تجربه باعث شده بهترین راه‌حل‌ها رو ارائه بدیم. در شرق و جنوب تهران، همیشه یه امدادگر نزدیک شماست. ما رو انتخاب کنید تا امدادرسانی واقعی رو تجربه کنید!",
  },
  {
    id: 5,
    title: "امدادرسانی",
    image: "/images/services/emdadresani.png",
    description:
      "امدادرسانی یعنی پشتیبانی همه‌جانبه در مواقع اضطراری خودرو، از خرابی تا حوادث جاده‌ای. «مطمئن» با خدمات شبانه‌روزی و تیمی آماده، کنار شماست تا استرس‌تون کم بشه. ۱۵ سال سابقه یعنی ما می‌دونیم چطور سریع عمل کنیم. در شرق و جنوب تهران، نزدیک‌ترین گزینه به شما هستیم. با ما، امداد یعنی اطمینان و آرامش!",
  },
  {
    id: 6,
    title: "پنچری در محل",
    image: "/images/services/panchargiri.png",
    description:
      "پنچری در محل یعنی تعمیر یا تعویض لاستیک خودروتون همونجا که هستید. «مطمئن» با ابزار حرفه‌ای و سرعت بالا، شما رو سریع به راه می‌ندازه. تجربه چندین ساله‌مون یعنی کیفیت کارمون تضمین‌شده‌ست. در شرق و جنوب تهران، همیشه در دسترسیم. ما رو انتخاب کنید چون راحتی شما اولویت ماست!",
  },
  {
    id: 7,
    title: "باتری به باتری",
    image: "/images/services/batribebatri.png",
    description:
      "باتری به باتری یعنی راه‌اندازی سریع خودروی شما وقتی باتری خوابیده. در «مطمئن» با تجهیزات مناسب و تکنسین‌های کاربلد، این کار رو فوری انجام می‌دیم. سابقه درخشان‌مون نشون می‌ده که می‌تونید به ما تکیه کنید. در مناطق شرق و جنوب تهران، سریع می‌رسیم. با ما، دیگه توی جاده منتظر نمی‌مونید!",
  },
  {
    id: 8,
    title: "سوخت‌رسانی",
    image: "/images/services/sokhtresani.png",
    description:
      "سوخت‌رسانی یعنی رسوندن بنزین یا گازوئیل به شما وقتی توی جاده تمومش کرده باشید. «مطمئن» با سرویس سریع و مطمئن، شما رو از این موقعیت نجات می‌ده. ۱۵ سال تجربه یعنی ما می‌دونیم چطور کارتون رو راه بندازیم. در شرق و جنوب تهران، همیشه آماده خدمتیم. ما رو انتخاب کنید تا توی هیچ جاده‌ای گیر نکنید!",
  },
  {
    id: 9,
    title: "تعویض زاپاس",
    image: "/images/services/zapas.png",
    description:
      "تعویض زاپاس یعنی جایگزینی سریع لاستیک پنچر با زاپاس خودروی شما در محل. «مطمئن» با تیم حرفه‌ای و سرعت عمل بالا، این کار رو براتون راحت می‌کنه. سال‌ها فعالیت‌مون یعنی مهارت‌مون حرف نداره. در شرق و جنوب تهران، نزدیک‌ترین کمک به شماست. با ما، سفرتون بدون وقفه ادامه پیدا می‌کنه!",
  },
]);

const visibleCards = ref([]);

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleCards.value.push(Number(entry.target.dataset.index));
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll(".service-card").forEach((el, index) => {
    el.dataset.index = index;
    observer.observe(el);
  });
});
</script>
<template>
  <div class="grid grid-cols-12 lg:gap-x-10 lg:gap-y-5 gap-y-10 gap-x-0 lg:px-20 sm:px-3">
    <div
      class="rounded-lg border-2 bg-services py-3 border-neutral-400 border-dashed flex flex-col items-center justify-center text-center col-span-full"
    >
      <p class="text-3xl">خدمات ما</p>
    </div>
    <!-- carts -->
    <div
      v-for="(service, index) in services"
      :key="service.id"
      :id="`service-${service.id}`"
      class="service-card lg:col-span-4 mt-5 lg:min-h-[70vh] h-full col-span-full flex flex-col shadow-lg shadow-neutral-300 border-[1px] border-neutral-400 border-solid rounded-lg hover:scale-105 transition-all duration-300"
      :class="{ 'animate-show': visibleCards.includes(index) }"
    >
      <p
        class="text-center bg-cart text-2xl font-semibold py-2 rounded-t-lg bg-neutral-200 text-orange-600"
      >{{ service.title }}</p>
      <img
        :src="service.image"
        class="w-full h-[40vh] bg-cover bg-center bg-no-repeat"
        alt
      />
      <div class="flex flex-col px-2 gap-3 mt-3" dir="rtl">
        <p>{{ service.description }}</p>
      </div>
    </div>
  </div>
</template>



<style scoped>
.bg-services {
  background: rgb(223, 127, 31);
  background: linear-gradient(
    90deg,
    rgba(223, 127, 31, 0) 68%,
    rgba(223, 127, 31, 0.22172619047619047) 77%,
    rgba(223, 127, 31, 0.8015581232492998) 90%
  );
}
.bg-cart {
  background: rgb(31, 177, 223);
  background: linear-gradient(
    90deg,
    rgba(31, 177, 223, 0.165703781512605) 47%,
    rgba(31, 177, 223, 0.2945553221288515) 64%,
    rgba(31, 177, 223, 0.5466561624649859) 75%,
    rgba(31, 177, 223, 0.7175245098039216) 84%
  );
}

.service-card {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

.service-card.animate-show {
  opacity: 1;
  transform: translateY(0);
}
</style>>