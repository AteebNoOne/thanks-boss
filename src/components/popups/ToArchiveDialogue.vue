<template>
  <div class="archive-dialogue-container">
    <div class="archive-dialogue-body">
      <label>{{ inputValue }}</label>
      <div class="archive-dialogue-input-container">
        <InputBox
          :value="inputValue"
          :label="'Intitulé du poste'"
          @update:value="handleInputUpdate"
        ></InputBox>
        <InputBox
          :label="'Référence'"
          :value="'Product-designer-06-10-2023-Lille'"
        ></InputBox>
      </div>
      <div class="archive-dialogue-date-expiry">
        <div>
          <PlusButton
            :label="'Durée de publication'"
            :value="'mois'"
          ></PlusButton>
        </div>
        <div class="archive-dialogue-expiry">
          <label>Expire le : </label>
          <span>JJ/MM/AAAA</span>
        </div>
      </div>
      <div class="archive-dialogue-line"></div>
      <div class="archive-dialogue-bottom-content">
        <div class="archive-dialogue-underline">
          <span><u>Résilier la formule annonce</u></span>
        </div>

        <div class="archive-dialogue-buttons-container">
          <CustomButton :ButtonName="'annuler'" :ButtonText="'Annuler'"  @click="onAction('cancel')"></CustomButton>
          <CustomButton
          :ButtonName="'valider'"
            :ButtonText="'Valider'"
            :ButtonType="'dark'"
            @click="onAction('submit')"
          ></CustomButton>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import InputBox from "../inputs/InputBox";
import PlusButton from "../inputs/PlusButton";
import CustomButton from "../inputs/CustomButton";
export default {
  name: "ToArchiveDialogue",
  components: {
    InputBox,
    PlusButton,
    CustomButton,
  },
  data() {
    return {
      inputValue: "Product designer F/H",
    };
  },
  methods: {
    handleInputUpdate(value) {
      this.inputValue = value;
    },
    onAction(action) {
      const payload = {
        action,
      };
      this.$emit("onAction", payload);
    },
  },
};
</script>
<style scoped>
.archive-dialogue-container {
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

.archive-dialogue-body {
  width: 780px;
  height: 315px;
  background-color: white;
  border-radius: 10px;
  padding: 25px;
  border: 1px solid #c4c4c4;
}

.archive-dialogue-body label {
  display: block;
  font-size: 30px;
  font-weight: 500;
  font-family: Outfit;
}

.archive-dialogue-input-container {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
.archive-dialogue-date-expiry {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.archive-dialogue-expiry {
  display: flex;
}

.archive-dialogue-expiry label {
  font-size: 18px;
  font-weight: 600;
  font-family: Outfit;
  margin-top: auto;
  margin-bottom: auto;
}

.archive-dialogue-expiry span {
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
  margin-top: auto;
  margin-bottom: auto;
}

.archive-dialogue-line {
  width: 100%;
  border-bottom: 1px solid black;
  margin-bottom: 10px;
}
.archive-dialogue-bottom-content {
  display: flex;
  justify-content: space-between;
}
.archive-dialogue-underline {
  margin-top: auto;
}
.archive-dialogue-underline:hover {
  cursor: pointer;
}
.archive-dialogue-buttons-container {
  display: flex;
  justify-content: space-between;
  width: 230px;
  height: 41px;
}
</style>
