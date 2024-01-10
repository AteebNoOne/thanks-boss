<template>
  <div class="toggle-button">
    <span>{{ name }}</span>
    <div
      @click="toggleOption"
      class="toggle-btn"
      :style="toggle ? getToggleStyles() : getOuterStyle()"
    >
      <div v-if="!toggle" class="circle" :style="getCircleStyle()"></div>
      <div v-else class="circle-toggle" :style="getCircleToggleStyle()"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ToggleButton",
  props: {
    mode: {
      type: String,
      default: "light",
    },
    name: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      toggle: false,
    };
  },
  methods: {
    toggleOption() {
      this.toggle = !this.toggle;
    },
    //left background
    getOuterStyle() {
      if (this.mode === "dark") {
        return {
          border: "1px solid black",
          backgroundColor: "white",
        };
      } else if (this.mode === "light") {
        return {
          border: "1px solid #979797",
          backgroundColor: "white",
        };
      } else if (this.mode === "standard") {
        return {
          border: "1px solid #5173D7",
          backgroundColor: "white",
        };
      } else if (this.mode === "success") {
        return {
          border: "1px solid #35C778",
          backgroundColor: "white",
        };
      } else if (this.mode === "danger") {
        return {
          border: "1px solid #B8051C",
          backgroundColor: "white",
        };
      }
    },
    // selected background
    getToggleStyles() {
      if (this.mode === "dark") {
        return {
          border: "1px solid black",
          backgroundColor: "black",
        };
      } else if (this.mode === "light") {
        return {
          border: "1px solid #979797",
          backgroundColor: "#979797",
        };
      } else if (this.mode === "standard") {
        return {
          border: "1px solid #5173D7",
          backgroundColor: "#5173D7",
        };
      } else if (this.mode === "success") {
        return {
          border: "1px solid #35C778",
          backgroundColor: "#35C778",
        };
      } else if (this.mode === "danger") {
        return {
          border: "1px solid #B8051C",
          backgroundColor: "#B8051C",
        };
      }
    },
    //left side circle
    getCircleStyle() {
      if (this.mode === "dark") {
        return {
          border: "1px solid white",
          backgroundColor: "black",
        };
      } else if (this.mode === "light") {
        return {
          border: "1px solid #979797",
          backgroundColor: "white",
        };
      } else if (this.mode === "standard") {
        return {
          border: "1px solid #5173D7",
          backgroundColor: "white",
        };
      } else if (this.mode === "success") {
        return {
          border: "1px solid #35C778",
          backgroundColor: "white",
        };
      } else if (this.mode === "danger") {
        return {
          border: "1px solid #B8051C",
          backgroundColor: "white",
        };
      }
    },
    //seclected circle
    getCircleToggleStyle() {
      if (this.mode === "dark") {
        return {
          border: "1px solid black",
          backgroundColor: "white",
        };
      } else if (this.mode === "light") {
        return {
          border: "1px solid #979797",
          backgroundColor: "white",
        };
      } else if (this.mode === "standard") {
        return {
          border: "1px solid #5173D7",
          backgroundColor: "white",
        };
      } else if (this.mode === "success") {
        return {
          border: "1px solid #35C778",
          backgroundColor: "white",
        };
      } else if (this.mode === "danger") {
        return {
          border: "1px solid #B8051C",
          backgroundColor: "white",
        };
      }
    },
  },
};
</script>

<style scoped>
.toggle-btn {
  display: flex;
  width: 52px;
  height: 25px;
  border-radius: 20px;
  user-select: none;
  cursor: pointer;
}

.circle {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  margin-top: auto;
  margin-bottom: auto;
  margin-left: 5%;
}

.circle-toggle {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  margin-top: auto;
  margin-bottom: auto;
  margin-left: 60%;
}
.toggle-button {
  display: flex;
  gap: 10px;
}
span {
  font-size: 16px;
  font-weight: 300;
  font-family: Outfit;
}
</style>
