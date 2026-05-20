<template>
  <v-container>
    <!-- Carousel -->
    <v-carousel height="400">
      <v-carousel-item
        v-for="meetup in meetups"
        :key="meetup.id"
        :src="meetup.image"
        cover
      >
        <div class="carousel-title">
          {{ meetup.title }}
        </div>
      </v-carousel-item>
    </v-carousel>

    <!-- Meetup List -->
    <v-row class="mt-5">
      <v-col
        v-for="meetup in meetups"
        :key="meetup.id"
        cols="12"
        md="4"
      >
        <MeetupCard :meetup="meetup" />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useMeetupStore } from '@/stores/meetup'
import MeetupCard from '@/components/MeetupCard.vue'

const store = useMeetupStore()

const meetups = computed(() => store.meetups)
</script>

<style scoped>
.carousel-title {
  position: absolute;
  bottom: 40px;
  left: 40px;
  color: white;
  font-size: 32px;
  background: rgba(0,0,0,0.5);
  padding: 10px 20px;
}
</style>