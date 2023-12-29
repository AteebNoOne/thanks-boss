<template>
  <div class="input-box input-box-no-border">
    <!-- Render existing chips -->
    <div v-for="(chip, index) in chips" :key="index" class="chip">
      <span class="chip-text">{{ chip }}</span>
      <span @click.stop="removeChip(index)" class="close-icon"> x </span>
    </div>

    <!-- Input field for new chips -->
    <input
      v-model="currentText"
      @keyup.enter="addChip"
      @paste.stop.prevent="handlePaste"
      class="inner-input"
      :placeholder="placeholder"
    />
  </div>
</template>

<script>
export default {
  name: "Chip",
  props: {
    placeholder: {
      type: String,
      required: true,
    },
    index: {
      type: String,
    },
  },
  data() {
    return {
      chips: [], // Array to hold the chips
      currentText: "", // The current text in the input field
    };
  },
  methods: {
    addChip() {
      this.$emit("chip-added");
      const newChip = this.currentText.trim().toLowerCase();
      if (this.$props.index === "recharche") {
        this.$store.dispatch("addChip");
      }
      if (
        newChip &&
        !this.chips.some((chip) => chip.toLowerCase() === newChip)
      ) {
        this.chips.push(this.currentText.trim());
      }
      this.currentText = "";
    },
    handlePaste(event) {
      const pastedData = event.clipboardData.getData("text");
      const items = pastedData.split(/[\n,]+/).map((item) => item.trim());
      items.forEach((item) => {
        const newItem = item.toLowerCase();
        if (
          newItem &&
          !this.chips.some((chip) => chip.toLowerCase() === newItem)
        ) {
          this.chips.push(item);
          if (this.$props.index === "recharche") {
            this.$store.dispatch("addChip");
          }
        }
      });
      this.$emit("chip-added");
    },
    removeChip(index) {
      this.chips.splice(index, 1);
      if (this.$props.index === "recharche") {
        this.$store.dispatch("removeChip");
      }
      if (this.chips.length === 0) {
        this.$emit("no-chips"); // Emit an event when there are no chips
      }
    },
  },
};
</script>

<style>
.input-box {
  display: flex;
  align-items: center;
  padding: 5px;
  border-radius: 5px;
  max-width: 600px;
  flex-wrap: wrap;
  background-color: white; /* Added background color */
  border: 1px solid #c4c4c4;
  padding: 12px 15px 12px 15px;
}

.chip {
  margin-right: 5px;
  border: 1px solid #e5e5e5;
  background-color: white; /* Added background color for chip */
  color: white; /* Text color for chip */
  border-radius: 50px; /* Adjusted border-radius */
  display: flex;
  align-items: center;
  padding-left: 5px;
  padding-right: 5px;
}

.chip-text {
  margin-right: 5px;
  color: black;
  font-size: 16px;
  font-family: Outfit;
  margin-left: 5px;
}

.inner-input {
  border: none;
  outline: none;
  flex-grow: 1;
}

.close-icon {
  cursor: pointer;
  background-color: white; /* Updated background color */
  color: black; /* Text color for close icon */
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}
</style>
