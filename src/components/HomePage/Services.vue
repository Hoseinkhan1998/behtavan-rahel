<script setup>
import { ref, onMounted } from "vue";

const services = ref([
  {
    id: 1,
    title: "ریخته‌گری آلومینیوم",
    image: "/images/services/yadakkesh.png",
    description:
      "تولید انواع قطعات آلومینیومی با استفاده از فرآیندهای استاندارد ریخته‌گری و کنترل دقیق دما و قالب. این روش امکان تولید قطعات با شکل‌های پیچیده و استحکام مناسب را فراهم می‌کند. در بهتوان راحل تلاش می‌کنیم هر قطعه با دقت و کیفیتی تولید شود که پاسخگوی نیاز صنایع مختلف باشد.",
  },
  {
    id: 2,
    title: "طراحی و ساخت قالب",
    image: "/images/services/khodrobar.png",
    description:
      "کیفیت قطعه ریخته‌گری تا حد زیادی به دقت قالب آن وابسته است. ما با طراحی اصولی و ساخت قالب‌های مهندسی، شرایطی فراهم می‌کنیم تا قطعات با حداقل خطا و بیشترین دقت تولید شوند. این فرآیند باعث افزایش دوام قالب و بهبود کیفیت نهایی محصول خواهد شد.",
  },
  {
    id: 3,
    title: "تولید قطعات صنعتی",
    image: "/images/services/jaresaghil.png",
    description:
      "تولید انواع قطعات آلومینیومی مورد استفاده در صنایع مختلف از جمله ماشین‌آلات، تجهیزات صنعتی و قطعات سفارشی. با بهره‌گیری از تجربه عملی در این حوزه، بهتوان راحل تلاش می‌کند قطعاتی با کیفیت پایدار و عملکرد قابل اعتماد ارائه دهد.",
  },
  {
    id: 4,
    title: "ریخته‌گری قطعات سفارشی",
    image: "/images/services/ezamemdad.png",
    description:
      "هر پروژه صنعتی ممکن است نیازمند قطعات خاص با ابعاد یا طراحی ویژه باشد. ما امکان تولید قطعات سفارشی بر اساس نقشه یا نمونه ارائه شده توسط مشتری را فراهم می‌کنیم. هدف ما ارائه راهکاری دقیق برای نیازهای خاص هر پروژه است.",
  },
  {
    id: 5,
    title: "پرداخت و تمیزکاری قطعات",
    image: "/images/services/emdadresani.png",
    description:
      "پس از فرآیند ریخته‌گری، قطعات نیاز به پرداخت و آماده‌سازی دارند. در این مرحله زوائد حذف شده و سطح قطعه بهبود داده می‌شود تا برای استفاده در مراحل بعدی تولید یا مونتاژ آماده گردد.",
  },
  {
    id: 6,
    title: "کنترل کیفیت قطعات",
    image: "/images/services/panchargiri.png",
    description:
      "کنترل کیفیت بخش مهمی از فرآیند تولید است. قطعات تولید شده از نظر ابعاد، ساختار و سلامت سطحی بررسی می‌شوند تا از تطابق آن‌ها با استانداردهای مورد نیاز اطمینان حاصل شود. این کار باعث افزایش اعتماد و دوام محصولات خواهد شد.",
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
    { threshold: 0.2 },
  );

  document.querySelectorAll(".service-card").forEach((el, index) => {
    el.dataset.index = index;
    observer.observe(el);
  });
});
</script>
<template>
  <div class="grid grid-cols-12 lg:gap-x-10 lg:gap-y-5 gap-y-10 gap-x-0 lg:px-20 sm:px-3">
    <div class="rounded-lg border-2 bg-services py-3 border-neutral-400 border-dashed flex flex-col items-center justify-center text-center col-span-full">
      <p class="text-3xl">خدمات ما</p>
    </div>
    <!-- carts -->
    <div
      v-for="(service, index) in services"
      :key="service.id"
      :id="`service-${service.id}`"
      class="service-card lg:col-span-4 mt-5 lg:min-h-[70vh] h-full col-span-full flex flex-col shadow-lg shadow-neutral-300 border-[1px] border-neutral-400 border-solid rounded-lg hover:scale-105 transition-all duration-300"
      :class="{ 'animate-show': visibleCards.includes(index) }">
      <p class="text-center bg-cart text-2xl font-semibold py-2 rounded-t-lg bg-neutral-700 text-white">{{ service.title }}</p>
      <img :src="service.image" class="w-full h-[40vh] bg-cover bg-center bg-no-repeat" alt />
      <div class="flex flex-col px-2 gap-3 mt-3 text-justify" dir="rtl">
        <p>{{ service.description }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bg-services {
  background: rgb(223, 127, 31);
  background: linear-gradient(90deg, rgba(223, 127, 31, 0) 68%, rgba(126, 119, 111, 0.222) 77%, rgba(18, 14, 11, 0.802) 90%);
}

.service-card {
  opacity: 0;
  transform: translateY(50px);
  transition:
    opacity 0.8s ease-out,
    transform 0.8s ease-out;
}

.service-card.animate-show {
  opacity: 1;
  transform: translateY(0);
}
</style>
>
