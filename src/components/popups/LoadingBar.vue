<template>
  <div v-if="loading" class="loading-bg">
    <div class="loading-circle"></div>
  </div>
</template>

<script>
export default {
  name: "LoadingBar",
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.loading-circle {
  width: 50px;
  height: 50px;
  border: 4px solid black;
  border-top: 4px solid #fbde2f;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  position: fixed;
  top: 50%;
  left: 50%;
  margin-top: -25px;
  /* Half of the height */
  margin-left: -25px;
  /* Half of the width */
}

.loading-bg {
  width: 100vw;
  height: 100vh;
  background-color: #b0b0b09c;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

</style>
