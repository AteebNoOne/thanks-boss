<template>
  <div v-if="!selectOptions" class="input-box input-box-no-border">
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
  <div class="ifSelect" v-if="selectOptions">
    <div
    class="chip-custom-select"
    @change="addChipFromSelect"
  >
    <div v-for="(chip, index) in chips" :key="index" class="chip">
      <span class="chip-text">{{ chip }}</span>
      <span @click.stop="removeChip(index)" class="close-icon"> x </span>
    </div>
    <span v-if="optionSelected" class="adjour">Ajouter</span>
    <select class="sélectionnez">
      <option
        v-if="!optionSelected"
        class="select-option"
        value=""
        disabled
        selected
      >
        {{ placeholder }}
      </option>
      <option
        v-for="(option, index) in selectOptions"
        :key="index"
        :value="option"
      >
        {{ option }}
      </option>
    </select>
  </div>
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
    selectOptions: {
      type: Array,
    },
  },
  data() {
    return {
      chips: [], // Array to hold the chips
      currentText: "", // The current text in the input field
    };
  },
  computed: {
    optionSelected() {
      return this.chips.length > 0;
    },
  },
  methods: {
    addChip() {
      const newChip = this.currentText.trim().toLowerCase();
      if (
        newChip &&
        !this.chips.some((chip) => chip.toLowerCase() === newChip)
      ) {
        this.chips.push(newChip);
        this.currentText = "";
      }
    },
    addChipFromSelect(event) {
      const selectedOption = event.target.value;
      if (
        selectedOption &&
        !this.chips.some(
          (chip) => chip.toLowerCase() === selectedOption.toLowerCase()
        )
      ) {
        this.chips.push(selectedOption);
      }
      // Reset the selected option to the default value
      event.target.value = "";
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
        }
      });
    },
    removeChip(index) {
      this.chips.splice(index, 1);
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

.chip-custom-select .chip {
  max-width: 100%;
  box-sizing: border-box;
  height: fit-content;
  margin-bottom: 10px;
  z-index: 1000;
}

.chip-custom-select {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  border: 1px solid #c4c4c4;
  max-width: 300px; /* Set the maximum width of the container */
  min-height: 52px;
  max-height: auto;
  border-radius: 5px;
  padding-left: 12px;
  padding-right: 12px;
  padding-top: 15px;
}

.chip-custom-select select {
  position: absolute;
  margin-left: -12px;
  margin-top: -15px;
  display: flex;
  z-index: 999;
  width: 300px;
  height: 52px;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  color: #c4c4c4;
}

.chip-custom-select select:focus {
  outline: transparent;
}


.chip-custom-select select option {
  color: black;
}

.chip-custom-select .custom-arrow {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  pointer-events: none;
  width: 30px;
  /* Adjust the width of the arrow */
  text-align: center;
}

/* Additional styling for the arrow */
.chip-custom-select .custom-arrow {
  font-size: 42px;
  color: #666;
}

/* Hover effect for the arrow */
.chip-custom-select:hover .custom-arrow {
  color: #333;
  transition: color 0.3s ease;
}

.adjour {

  font-size: 16px;
  font-weight: 300;
  color: #979797;
  font-family: Outfit;
}



</style>
