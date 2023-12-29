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
      // Construct and return the path based on the image name
      return require(`@/assets/headers/${imageName}.png`);
    }
  }
};
</script>

<style scoped></style>
