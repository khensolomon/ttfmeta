import { defineStore } from "pinia";

export const useDataStore = defineStore("data", {
  state: () => ({
    ready: false,
    loading: true,
    message: null,
    error: null,
    // files: [],
    metas: [],
    count: 0,
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  actions: {
    increment() {
      this.count++;
    },
    remove(i) {
      // this.metas.splice(i, 1);
      if (this.metas.length >= 2) {
        this.metas.splice(i, 1);

        console.log("remove splice", i, this.metas.length);
      } else {
        console.log("remove pop", i, this.metas.length);
        // this.metas = [];
        this.metas.pop();
      }
    },
  },
});
