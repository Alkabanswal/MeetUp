<template>
  <v-app>
    <v-app-bar color="primary">
      <v-toolbar-title>
        Meetup App
      </v-toolbar-title>

      <v-spacer />

      <v-btn to="/" variant="text">
        Home
      </v-btn>

      <v-btn to="/add" variant="text">
        Add Meetup
      </v-btn>

      <v-btn variant="text">
        About
      </v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
</script>