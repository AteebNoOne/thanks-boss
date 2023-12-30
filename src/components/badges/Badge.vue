<template>
  <button :style="getStyles()">{{ BadgeText }}</button>
</template>

<script>
export default {
  name: "Badge",
  props: {
    BadgeText: {
      type: String,
      required: true,
    },
    BadgeColor: {
      type: String,
    },
  },
  methods: {
    getStyles() {
      if (!this.BadgeColor) {
        return {
          backgroundColor: "#E5E5E5",
          border: "1px solid #E5E5E5",
          color: "black",
        };
      } else if (this.BadgeColor === "nf-yellow") {
        return {
          backgroundColor: "transparent",
          border: "1px solid #FBDE2F",
          color: "black",
        };
      } else if (this.BadgeColor === "yellow") {
        return {
          backgroundColor: "#FBDE2F",
          border: "1px solid #FBDE2F",
          color: "black",
        };
      }
    },
  },
};
</script>

<style scoped>
button {
  border-radius: 50px;
  padding-left: 10px;
  padding-right: 10px;
  width: fit-content;
  height: auto;
}
</style>
