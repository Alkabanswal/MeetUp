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

      <!-- Date -->
      <v-text-field
        v-model="date"
        label="Meeting Date"
        type="date"
      />

      <!-- Time -->
      <v-text-field
        v-model="time"
        label="Meeting Time"
        type="time"
      />

      <v-btn
        color="primary"
        class="mt-4"
        @click="updateMeetup"
      >
        Update Meetup
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMeetupStore } from '@/stores/meetup'

const store = useMeetupStore()

const route = useRoute()
const router = useRouter()

const meetup = store.meetups.find(
  meetup => meetup.id == route.params.id
)

const title = ref(meetup.title)
const description = ref(meetup.description)
const image = ref(meetup.image)

const date = ref(meetup.date || '')
const time = ref(meetup.time || '')

const updateMeetup = () => {
  store.updateMeetup({
    id: meetup.id,

    title: title.value,
    description: description.value,
    image: image.value,

    date: date.value,
    time: time.value,
  })

  router.push('/')
}
</script>