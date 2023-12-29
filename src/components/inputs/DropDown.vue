<template>
  <div class="drop-down-container">
    <div class="drop-down-wrapper">
      <div class="drop-down-menu" @click="toggleOptions">
        <div class="drop-down-option" :style="getStyles(0)">
          <span>{{ options.name[0] }}</span>
        </div>
      </div>
      <div class="drop-down-button" @click="toggleOptions">
        <img src="@/assets/inputs/down.svg" alt="Drop Down Button" />
      </div>
    </div>
    <div
      v-if="showOptions"
      class="drop-down-menu-dynamic"
      @click="setSelected(index)"
      v-for="(option, index) in options.name.slice(1)"
      :key="index"
    >
      <div class="drop-down-option" :style="getStyles(index + 1)">
        <span>{{ option }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DropDown",
  props: {
    options: {
      type: Object,
    },
  },
  data() {
    return {
      showOptions: false,
      selectedOption:"",
    };
  },
  methods: {
    getStyles(index) {
      if (this.options.color && this.options.color[index] === "blue") {
        return {
          border: "1px solid #5173D7",
          color: "#5173D7",
        };
      } else if (this.options.color && this.options.color[index] === "green") {
        return {
          border: "1px solid #35C778",
          color: "#35C778",
        };
      } else if (this.options.color && this.options.color[index] === "red") {
        return {
          border: "1px solid #B8051C",
          color: "#B8051C",
        };
      } else {
        return {};
      }
    },
    toggleOptions() {
      this.showOptions = !this.showOptions;
    },
    setSelected(index) {
        index = index +1;
      this.selectedOption = this.options.name[index];
      this.options.name.splice(index, 1, this.options.name[0]);
      this.options.name.splice(0, 1, this.selectedOption);

      if (this.options.color) {
        const selectedColor = this.options.color[index];
        this.options.color.splice(index, 1, this.options.color[0]);
        this.options.color.splice(0, 1, selectedColor);
      }
      this.$emit("setSelected", this.selectedOption);
      this.showOptions = false;
    },
  },
};
</script>

<style scoped>
.drop-down-container {
  position: relative;
  display: block;
  width: 160px;
  height: 44px;
  z-index: 1;
}

.drop-down-wrapper {
  display: flex;
  width: 160px;
}

.drop-down-menu {
  display: flex;
  width: 160px;
  height: 44px;
}
.drop-down-menu:hover {
  cursor: pointer;
}
.drop-down-menu-dynamic {
  display: flex;
  width: 160px;
  height: 41px;
  margin-top: 3%;
}
.drop-down-menu-dynamic:hover {
  background-color: #e5e5e5;
  cursor: pointer;
}
.drop-down-option {
  display: flex;
  width: fit-content;
  max-width: 80px;
  height: 31px;
  background-color: white;
  border: 1px solid #979797;
  color: #979797;
  margin-top: auto;
  margin-bottom: auto;
  margin-left: 20px;
  margin-right: 20px;
  justify-content: center;
}

.drop-down-option span {
  display: flex;
  font-size: 16px;
  font-weight: 500;
  font-family: Outfit;
  margin-top: auto;
  margin-bottom: auto;
  margin-left: 5px;
  margin-right: 5px;
}

.drop-down-button {
  margin-top: auto;
  margin-bottom: auto;
  cursor: pointer;
}
</style>
