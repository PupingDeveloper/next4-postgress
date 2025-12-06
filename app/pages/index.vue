<script setup lang="ts">

// definePageMeta({
//   middleware: 'auth'
// });

useHead({
  title: 'DreamBuddy - Turn Your Dreams Into Reality',
  meta: [
    { 
      name: 'description', 
      content: 'Track your savings goals, share with the community, and turn your dreams into reality. Join thousands of users saving smarter with DreamBuddy.' 
    }
  ]
});
</script>
<template>
    <div class="">
        <LandingHero />
        <LandingFeature />
        <LandingHowitwork />
        <LandingComunity />
        <LandingTestimonials />
        <LandingCTA />
    </div>
</template>