<template>
  <v-card>
    <v-img
      :src="meetup.image"
      height="200"
      cover
    />

    <v-card-title>
      {{ meetup.title }}
    </v-card-title>

   <v-card-text>
  <div class="mb-2">
    {{ meetup.description }}
  </div>

  <div>
    📅 {{ meetup.date }}
  </div>

  <div>
    ⏰ {{ meetup.time }}
  </div>
</v-card-text>

    <v-card-actions>
      <v-btn
        color="primary"
        @click="$router.push('/edit/' + meetup.id)"
      >
        Edit
      </v-btn>

      <v-btn
        color="error"
        @click="deleteItem"
      >
        Delete
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { useMeetupStore } from '@/stores/meetup'

const props = defineProps({
  meetup: Object,
})

const store = useMeetupStore()

const deleteItem = () => {
  store.deleteMeetup(props.meetup.id)
}
</script>