<template>
  <div class="yellow-container">
    <h2 class="header-title">{{ title }}</h2>
    <div class="header-image">
      <!-- Dynamically construct the image source path -->
      <img :src="getImagePath(image)" alt="Icon" />
    </div>
  </div>
</template>

<script>
const requireHeaderImage = require.context("../assets/headers", false, /\.png$/);
export default {
  name: "Header",
  props: {
    title: {
      type: String,
      required: true, // Make title required
    },
    image: {
      type: String,
      required: true, // Make image name required
    },
  },
  methods: {
    getImagePath(imageName) {
      const fileName = `./${imageName}.png`;
      return requireHeaderImage.keys().includes(fileName)
        ? requireHeaderImage(fileName)
        : "";
    }
  }
};
</script>

<style scoped></style>
