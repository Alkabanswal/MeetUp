<template>
  <v-container>
    <!-- Buttons -->
    <v-row>
      <v-col
        cols="12"
        sm="6"
        class="text-center text-sm-right"
      >
        <v-btn
          size="large"
          color="info"
          to="/meetups"
        >
          Explore Meetups
        </v-btn>
      </v-col>

      <v-col
        cols="12"
        sm="6"
        class="text-center text-sm-left"
      >
        <v-btn
          size="large"
          color="info"
          to="/meetup/new"
        >
          Organize Meetup
        </v-btn>
      </v-col>
    </v-row>

    <!-- Loader -->
    <v-row>
      <v-col cols="12" class="text-center">
        <v-progress-circular
          v-if="loading"
          indeterminate
          color="primary"
          :width="7"
          :size="70"
        />
      </v-col>
    </v-row>

    <!-- Carousel -->
    <v-row
      v-if="!loading"
      class="mt-4"
    >
      <v-col cols="12">
        <v-carousel
          height="400"
          show-arrows="hover"
        >
          <v-carousel-item
            v-for="meetup in meetups"
            :key="meetup.id"
            :src="meetup.imageUrl"
            cover
            @click="onLoadMeetup(meetup.id)"
          >
            
          </v-carousel-item>
        </v-carousel>
      </v-col>
    </v-row>

    
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      loading: false,

      meetups: [
        {
          id: '1',
          title: 'Vue Meetup',
          imageUrl: 'https://picsum.photos/1200/400?random=1',
        },
        {
          id: '2',
          title: 'React Meetup',
          imageUrl: 'https://picsum.photos/1200/400?random=2',
        },
        {
          id: '3',
          title: 'Angular Meetup',
          imageUrl: 'https://picsum.photos/1200/400?random=3',
        },
      ],
    }
  },

  methods: {
    onLoadMeetup(id) {
      this.$router.push('/meetups/' + id)
    },
  },
}
</script>

<style scoped>
.title {
  position: absolute;
  bottom: 50px;
  left: 50px;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 2rem;
  padding: 20px;
  border-radius: 8px;
}
</style>