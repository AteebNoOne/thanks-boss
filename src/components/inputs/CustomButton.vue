<template>
  <button :style="getStyles()">{{ ButtonText }}</button>
</template>

<script>
export default {
  name: "CustomButton",
  props: {
    ButtonName: {
      type: String,
      required: true,
    },
    ButtonText: {
      type: String,
      required: true,
    },
    Text: {
      type: Object,
    },
    ButtonType: {
      type: String,
    },
    Size:{
      type:String
    }
  },
  methods: {
    getStyles() {
      let styles = {};

      if (this.ButtonType === "dark") {
        styles.backgroundColor = "black";
        styles.color = "white";
      }

      if (this.Text) {
        if (this.Text.size) {
          styles.fontSize = this.Text.size + "px";
        }
        if (this.Text.weight) {
          styles.fontWeight = this.Text.weight;
        }
      }
      
      if (this.Size) {
        if (this.Size.height) {
          styles.height = this.Size.height;
        }
      }

      return styles;
    },
  },
};
</script>

<style scoped>
button {
  border: 1px solid black;
  background-color: white;
  border-radius: 50px;
  padding-left: 25px;
  padding-right: 25px;
  width: fit-content;
  height: 44px;
  font-size: 18px;
}
</style>
