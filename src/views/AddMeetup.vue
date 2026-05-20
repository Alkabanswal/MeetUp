<template>
  <v-container>
    <v-card class="pa-5">
      <v-text-field
        v-model="title"
        label="Title"
      />

      <v-textarea
        v-model="description"
        label="Description"
      />

      <v-text-field
        v-model="image"
        label="Image URL"
      />

      <!-- Date Picker -->
      <v-text-field
        v-model="date"
        label="Meeting Date"
        type="date"
      />

      <!-- Time Picker -->
      <v-text-field
        v-model="time"
        label="Meeting Time"
        type="time"
      />

      <v-btn
        color="primary"
        class="mt-4"
        @click="addMeetup"
      >
        Add Meetup
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMeetupStore } from '@/stores/meetup'

const title = ref('')
const description = ref('')
const image = ref('')
const date = ref('')
const time = ref('')

const router = useRouter()
const store = useMeetupStore()

const addMeetup = () => {
  store.addMeetup({
    title: title.value,
    description: description.value,

    image:
      image.value ||
      'https://picsum.photos/1200/500',

    date: date.value,
    time: time.value,
  })

  router.push('/')
}
</script>