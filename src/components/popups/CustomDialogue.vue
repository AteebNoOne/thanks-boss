<template>
  <div class="popup">
    <div class="popup-content" :style="getCustomStyles()">
      <button v-if="onClose" class="close-btn" :class="{
        'close-btn-2': scope === 'create_alert' || scope === 'apply_filter',
      }" @click="onClose">
        &#10006;
      </button>

      <h2 :class="{ title: true, AlertTitle: hasFilterInput }" :style="{ color: hasFilterInput ? 'black' : getColor() }">
        {{ internalTitle }}
      </h2>

      <div v-if="hasAlertInput" class="alertInputContainer">
        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Nom de l’alerte</label>
              <input :value="internalTitle" @input="updateTitle" :placeholder="internalTitle" />
            </div>
          </div>

          <div class="flex-item">
            <div class="block-item">
              <label>E-mail</label>
              <input placeholder="monadresse@domaine.com" />
            </div>
          </div>
        </div>

        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Qui?</label>
              <Chip :placeholder="keywordPlaceholder" @chip-added="updatePlaceholder('keywords')"
                @no-chips="resetPlaceholder('keywords')" />
            </div>
          </div>

          <div class="flex-item">
            <div class="block-item">
              <label>Où?</label>
              <Chip :placeholder="skillsPlaceholder" @chip-added="updatePlaceholder('location')"
                @no-chips="resetPlaceholder('location')" />
            </div>
          </div>
        </div>
      </div>

      <div v-if="hasFilterInput" class="filterInputContainer">
        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Profession</label>
              <input placeholder="Métier, fonction recherchée" />
            </div>
          </div>

          <div class="flex-item">
            <div class="block-item">
              <label>Compétences</label>
              <Chip :placeholder="skillsPlaceholder" @chip-added="updatePlaceholder('skills')"
                @no-chips="resetPlaceholder('skills')" class="chip-alert-skills" />
            </div>
          </div>
        </div>

        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Télétravail</label>
              <div class="custom-select">
                <select class="sélectionnez">
                  <option class="select-option">Sélectionnez</option>
                  <option class="custom-option" value="">1</option>
                  <option class="custom-option" value="">2</option>
                </select>
              </div>
            </div>
          </div>

          <div class="flex-item">
            <div class="block-item">
              <label>Contrat</label>
              <div class="custom-select">
                <select class="sélectionnez">
                  <option class="select-option">Sélectionnez</option>
                  <option class="custom-option" value="">1</option>
                  <option class="custom-option" value="">2</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Secteur d’activité</label>
              <div class="custom-select">
                <!-- Show select dropdown only if there are no chips -->
                <select v-if="!chips.length" class="sélectionnez" v-model="selectedValue" @change="addChipFromSelect">
                  <option class="select-option" value="">Sélectionnez</option>
                  <option class="custom-option" value="1">1</option>
                  <option class="custom-option" value="2">2</option>
                </select>

                <!-- Show Chip component only if there are chips -->
                <Chip v-else :placeholder="activityAreaPlaceholder" @chip-added="updatePlaceholder('activityArea')"
                  @no-chips="resetPlaceholder('activityArea')" class="chip-alert-activityArea" :chips="chips" />
              </div>




            </div>
          </div>

          <div class="flex-item">
            <div class="block-item">
              <label>Expérience</label>
              <div class="custom-select">
                <select class="sélectionnez">
                  <option class="select-option">Sélectionnez</option>
                  <option class="custom-option" value="">1</option>
                  <option class="custom-option" value="">2</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Salaire</label>
              <div class="custom-select">
                <input type="range" id="teletravailSlider" min="1" max="10" v-model="teletravailValue" class="slider">
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="scope === 'create_alert' || scope === 'apply_filter'" class="reviewContainer">
        <div class="flex-container">
          <div class="flex-item">
            <div class="block-item">
              <label>Valeurs</label>
              <Chip :placeholder="reviewPlaceholder" @chip-added="updatePlaceholder('review')"
                @no-chips="resetPlaceholder('review')" />
            </div>
          </div>
        </div>
        <div class="spanContainer">
          <span>Les “valeurs” ? Ce critère vous interpelle-t-il ? </span>
          <img @click="onAction('Information')" class="info-sign" src="@/assets/popups/Info.png" alt="Information Icon" />
        </div>
      </div>

      <div class="popup-content-container">
        <div v-if="scope === 'warning'">
          <img class="warning-sign" src="@/assets/popups/Warning.png" alt="Warning Icon" />
        </div>

        <div v-if="scope === 'information'">
          <img class="info-sign" src="@/assets/popups/Info.png" alt="Information Icon" />
        </div>

        <div v-if="scope === 'error'">
          <img class="error-sign" src="@/assets/popups/Error.png" alt="Error Icon" />
        </div>

        <div class="description-container">
          <div v-html="description"></div>
        </div>
      </div>

      <div v-if="checkBoxDescription" class="checkbox-container">
        <input type="checkbox" v-model="checkBoxChecked" />
        <span>{{ checkBoxDescription }}</span>
      </div>

      <div v-if="option === 'pair' && !btnReverse" class="button-container">
        <button class="opt1-btn" @click="onAction('opt1')">
          {{ pairBtn1 }}
        </button>
        <button class="opt2-btn" @click="onAction('opt2')">
          {{ pairBtn2 }}
        </button>
      </div>

      <div v-if="option === 'pair' && btnReverse" class="button-container">
        <button class="opt2-btn" @click="onAction('opt1')">
          {{ pairBtn1 }}
        </button>
        <button class="opt1-btn" @click="onAction('opt2')">
          {{ pairBtn2 }}
        </button>
      </div>

      <div v-if="option === 'single'" class="button-container">
        <button @click="onAction('clicked')">{{ singleButtonText }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import Chip from "@/components/inputs/Chip.vue";
export default {
  name: "CustomDialogue",
  components: {
    Chip,
  },
  props: {
    onClose: {
      type: Function,
      default: null,
    },
    scope: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    option: {
      type: String,
      default: "pair",
      validator: (value) => ["pair", "single", "none"].includes(value),
    },
    singleButtonText: {
      type: String,
      default: "Example Button",
    },
    pairBtn1: {
      type: String,
      default: "Example Pair Button 1",
    },
    pairBtn2: {
      type: String,
      default: "Example Pair Button 2",
    },
    checkBoxDescription: {
      type: String,
    },
    btnReverse: {
      type: Boolean,
      default: false,
    },
    customDesign: {
      type: Object,
    },
  },
  data() {
    return {
      selectedValue: '',
      chips: [],
      activityAreaPlaceholder: 'Add a value',
      teletravailValue: 5, // Initial value of the slider
      checkBoxChecked: false,
      internalTitle: this.title,
      keywordPlaceholder: "Mots clés",
      placePlaceholder: "Ville ou code postal",
      reviewPlaceholder: "Ce qui vous tient à cœur",
      skillsPlaceholder: "Qualifications, outils...",
      activityAreaPlaceholder: "",
      hasAlertInput: this.scope === "create_alert",
      hasFilterInput: this.scope === "apply_filter",

    };
  },
  created() {
    if (this.scope === "apply_filter") {
      this.hasFilterInput = true;
    }
    if (this.scope === "create_alert") {
      this.hasFilterInput = true;
      this.hasAlertInput = true;
    }
  },

  methods: {
    addChipFromSelect() {
      if (this.selectedValue) {
        this.chips.push(this.selectedValue);
        this.selectedValue = ''; // Clear the selected value
      }
    },
    updatePlaceholder(area) {
      // Additional logic when a chip is added
    },
    resetPlaceholder(area) {
      if (area === 'activityArea') {
        this.activityAreaPlaceholder = 'Add a value';
      }
      // ... other methods
    },
    getColor() {
      switch (this.scope) {
        case "create_alert":
          return "#979797";
        case "apply_filter":
          return "#979797";
        case "warning":
          return "#FF6600";
        case "error":
          return "#B8051C";
        case "information":
          return "#5173D7";
        case "success":
          return "#35C778";
        default:
          return "black";
      }
    },
    onAction(action) {
      const payload = {
        action,
      };
      if (this.checkBoxDescription) {
        payload.checkBoxChecked = this.checkBoxChecked;
      }
      this.$emit("onAction", payload);
    },
    updateTitle(event) {
      this.internalTitle = event.target.value;
      this.$emit("update:title", this.internalTitle);
    },
    updatePlaceholder(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Ajouter";
      } else if (val === "location") {
        this.placePlaceholder = "Ajouter";
      } else if (val === "review") {
        this.reviewPlaceholder = "Ajouter";
      } else if (val === "skills") {
        this.skillsPlaceholder = "Ajouter";
      } else if (val === "activityArea") {
        this.activityAreaPlaceholder = "Ajouter";
      }
    },
    resetPlaceholder(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Mots clés";
      } else if (val === "location") {
        this.placePlaceholder = "Ville ou code postal";
      } else if (val === "review") {
        this.reviewPlaceholder = "Ce qui vous tient à cœur";
      } else if (val === "skills") {
        this.skillsPlaceholder = "Qualifications, outils...";
      } else if (val === "activityArea") {
        this.activityAreaPlaceholder = "Ajouter";
      }
    },
    getCustomStyles() {
      const styles = {
        border:
          (this.customDesign && this.hasAlertInput) || this.hasFilterInput
            ? "none"
            : `1px solid ${this.getColor()}`,
        boxShadow:
          this.customDesign && (this.hasAlertInput || this.hasFilterInput)
            ? "0px 0px 14px 4px rgba(0, 0, 0, 0.20)"
            : "none",

        padding:
          (this.customDesign && this.hasAlertInput) || this.hasFilterInput
            ? "0px"
            : "20px",

        marginTop:
          this.customDesign && this.hasFilterInput && this.hasAlertInput
            ? "150px"
            : this.customDesign && this.hasFilterInput
              ? "530px"
              : "0px",

        ...(this.customDesign && this.customDesign["max-width"]
          ? { "max-width": this.customDesign["max-width"] }
          : { "max-width": "490px" }),

        ...(this.customDesign && this.customDesign["max-height"]
          ? { "max-height": this.customDesign["max-height"] }
          : {}),
      };
      return styles;
    },
  },
};
</script>

<style scoped>
.chip-alert-skills {
  padding: 9.5px 15px;
  /* Add more styles as needed */
}

.chip-alert-activityArea {
  padding: 11px 15px;
}

.slider {
  width: 98%;
}

.title {
  font-size: 24px;
  font-family: Outfit;
  font-weight: 500;
}

.AlertTitle {
  font-size: 30px;
  font-family: Outfit;
  font-weight: 500;
  padding-left: 50px;
  padding-bottom: 30px;
  padding-top: 30px;
}

.popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  background: rgba(0, 0, 0, 0.5);
  box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.2);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
}

.popup-content {
  width: 100%;
  background: white;
  border-radius: 20px;
}

.popup-content-container {
  display: flex;
}

.info-sign,
.warning-sign,
.error-sign {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin-right: 10px;
}

.description-container {
  flex-grow: 1;
}

.button-container {
  display: flex;
  margin-top: 20px;
  justify-content: center;
}

.button-container button {
  border-radius: 50px;
  border: 1px solid black;
  padding: 5px 20px;
  text-align: center;
  display: inline-block;

  background-color: black;
  color: white;
  width: fit-content;
  height: 41px;
  max-width: 469px;
  margin-top: 2%;
  margin-bottom: 2%;
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
}

.button-container .opt1-btn {
  background-color: white;
  color: black;
  margin-right: 5%;
}

.button-container .opt2-btn {
  background-color: black;
  color: white;
  margin-right: 5%;
}

.checkbox-container {
  display: flex;
  align-items: center;
  /* Align items vertically in the center */
  margin-top: 20px;
  line-height: 1;
  /* Adjusted line-height to center the checkbox */
}

.checkbox-container input[type="checkbox"] {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  margin-right: 8px;
  cursor: pointer;
  border: 2px solid black;
  background-color: white;
  position: relative;
  vertical-align: middle;
  /* Align the checkbox in the middle */
  flex-grow: 0;
  margin-right: 5%;
}

.checkbox-container input[type="checkbox"]:checked {
  background-color: black;
  border: 2px solid black;
}

.checkbox-container input[type="checkbox"]::before {
  content: "\2713";
  color: white;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: none;
}

.checkbox-container input[type="checkbox"]:checked::before {
  display: block;
}

.checkbox-container span {
  font-size: 18px;
}

.close-btn {
  top: 0;
  margin-left: 95%;
  cursor: pointer;
  font-size: 1.5em;
  background: none;
  border: none;
  padding: 0;
  color: #333;
  /* Adjust the color as needed */
}

.close-btn-2 {
  margin-top: 2%;
}

.flex-container {
  display: flex;
  width: 100%;
  margin: 0 8%;
  gap: 16px;
}

.flex-item {
  width: 100%;
  max-width: 300px;
}

.block-item {
  display: flex;
  flex-direction: column;
}

label {
  font-family: Outfit;
  font-size: 18px;
  font-weight: 600;
}

input {
  border: 1px solid #c4c4c4;
  border-radius: 5px;
  padding: 12px 15px 12px 15px;
}

.custom-select {
  position: relative;
  display: inline-block;
}

.custom-select {
  position: relative;
  display: inline-block;
}

.custom-select select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  border: 1px solid #c4c4c4;
  border-radius: 5px;
  padding: 12px 165px 12px 15px;
  color: #c4c4c4;
}

.custom-select select option {
  color: black;
}

.custom-select .custom-arrow {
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
.custom-select .custom-arrow {
  font-size: 42px;
  color: #666;
}

/* Hover effect for the arrow */
.custom-select:hover .custom-arrow {
  color: #333;
  transition: color 0.3s ease;
}

.alertInputContainer {
  background-color: #e5e5e5;
}

.reviewContainer {
  background-color: #fbde2f;
}

.reviewContainer .flex-container,
.reviewContainer .spanContainer {
  margin-left: auto;
  margin-right: auto;
  justify-content: center;
}

.reviewContainer .flex-container .flex-item {
  margin-bottom: 2%;
}


.filterInputContainer,
.alertInputContainer,
.reviewContainer {
  padding: 20px;
}

.spanContainer {
  display: flex;
  width: 100%;
  margin: 0 5%;
  gap: 15px;
}

.spanContainer span {
  font-family: Outfit;
  font-weight: 300;
  font-size: 18px;
}
</style>
