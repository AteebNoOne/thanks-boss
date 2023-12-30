<template>
  <div class="see-more">
    <button :style="getStyles()">
      {{ name }}<img src="@/assets/recharche/down.svg" />
    </button>
  </div>
</template>

<script>
export default {
  name: "SeeMoreButton",
  props: {
    name: {
      type: String,
      default: "Voir plus",
    },
    transparent: {
      type: Boolean,
      default: true,
    },
  },
  methods: {
    getStyles() {
      if (this.transparent) {
        return {
          backgroundColor: "transparent",
        };
      } else {
        return {
          backgroundColor: "white",
        };
      }
    },
  },
};
</script>

<style scoped>
.see-more button {
  width: 100%;
  border: 1px solid #c4c4c4;
  font-size: 24px;
  font-weight: 500;
  font-family: Outfit;
}
</style>
