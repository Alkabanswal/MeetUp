import { defineStore } from "pinia";

export const useMeetupStore = defineStore("meetups", {
  state: () => ({
    meetups: JSON.parse(localStorage.getItem("meetups")) || [
      {
        id: 1,
        title: "Vue Meetup",
        description: "Vue community meetup",
        image: "https://picsum.photos/1200/500?random=1",
      },
    ],
  }),

  actions: {
    saveToLocalStorage() {
      localStorage.setItem("meetups", JSON.stringify(this.meetups));
    },

    addMeetup(meetup) {
        this.meetups.push({
          id: Date.now(),
      
          title: meetup.title,
          description: meetup.description,
      
          image:
            meetup.image ||
            'https://picsum.photos/1200/500',
      
          date: meetup.date,
          time: meetup.time,
        })
      
        this.saveToLocalStorage()
      },

    deleteMeetup(id) {
      this.meetups = this.meetups.filter((meetup) => meetup.id !== id);

      this.saveToLocalStorage();
    },

    updateMeetup(updatedMeetup) {
      const index = this.meetups.findIndex(
        (meetup) => meetup.id === updatedMeetup.id
      );

      if (index !== -1) {
        this.meetups[index] = updatedMeetup;
      }

      this.saveToLocalStorage();
    },
  },
});
