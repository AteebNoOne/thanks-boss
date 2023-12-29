<template>
  <div class="candidate-dialogue">
    <div class="candidate-container">
      <div class="candidate-close-button" @click="handlePopupClose">
        &#10006;
      </div>
      <div class="candidate-content-wrapper">
        <div style="margin-right: 2%">
          <div class="candidate-title">
            <div class="title-and-subtitle">
              <h2>Product designer</h2>
              <h1>Candidatures</h1>
            </div>
            <div class="candidate-logo">
              <img src="../../assets/candidate/logo.svg" alt="logo" />
            </div>
          </div>
          <div class="candidate-alert">
            <InfoExpandable></InfoExpandable>
          </div>
          <div class="candidate-buttons-container">
            <ToggleButton :mode="'dark'" :name="'Tout'"></ToggleButton>
            <ToggleButton :mode="'standard'" :name="'En cours'"></ToggleButton>
            <ToggleButton :mode="'success'" :name="'Accepté'"></ToggleButton>
            <ToggleButton :mode="'danger'" :name="'Refusé'"></ToggleButton>
          </div>
          <div class="candidate-profiles-container">
            <HorizontalProfileCard
              v-for="index in visibleProfileCards"
              :key="index"
              :target="'Candidates'"
            ></HorizontalProfileCard>
          </div>
        </div>
      </div>
      <div class="candidate-see-more" @click="loadMore">
        <SeeMoreButton></SeeMoreButton>
      </div>
    </div>
  </div>
</template>

<script>
import InfoExpandable from "./InfoExpandable";
import ToggleButton from "../inputs/ToggleButton";
import HorizontalProfileCard from "../cards//HorizontalProfileCard";
import SeeMoreButton from "../inputs/SeeMoreButton";
export default {
  name: "CandidateDialogue",
  components: {
    InfoExpandable,
    ToggleButton,
    HorizontalProfileCard,
    SeeMoreButton,
  },
  data() {
    return {
      visibleProfileCards: 5,
      totalProfileCards: 40,
    };
  },
  methods: {
    loadMore() {
      if (this.visibleProfileCards < this.totalProfileCards) {
        this.visibleProfileCards += 3;
      }
    },

    handlePopupClose() {
      console.log("Popup closed");
      this.showPopup = false;
      this.$emit("close"); // Emit an event to inform the parent component
    },
  },
};
</script>

<style scoped>
.candidate-dialogue {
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
.candidate-container {
  margin: auto;
  background-color: white;
  border: 1px solid #c4c4c4;
  box-shadow: 0px 5px 5px #c4c4c4;
  border-radius: 20px;
  width: 1050px;
  height: 1150px;
}

.candidate-close-button {
  display: flex;
  justify-content: right;
  margin-right: 2%;
  margin-top: 2%;
  font-size: 22px;
  width: 1, 058px;
  height: 76px;
}

.candidate-close-button:hover {
  cursor: pointer;
}

div.candidate-content-wrapper {
  height: 950px;
  overflow-x: hidden;
  overflow-y: auto;
  margin: auto;
  width: 1000px;
}
.candidate-title {
  display: flex;
  margin: auto;
  height: 138px;
}

.title-and-subtitle {
  display: block;
  width: 300px;
  height: 138px;
  margin-top: 3%;
}
.title-and-subtitle h2 {
  font-weight: 300;
  font-size: 30px;
}
.title-and-subtitle h1 {
  font-weight: 700;
  font-size: 48px;
}
.title-and-subtitle h1,
h2 {
  font-family: Outfit;
}
.candidate-title .candidate-logo {
  margin-left: auto;
  width: 300px;
  height: 138px;
}
.candidate-alert {
  margin-top: 2%;
  margin-bottom: 2%;
}
.candidate-buttons-container {
  display: flex;
  gap: 50px;
}

.candidate-profiles-container {
  display: block;
}

.candidate-see-more {
    margin-top:25px;
margin-left:24px;
  width: 960px;
}

div.candidate-content-wrapper::-webkit-scrollbar {
  width: 21px;
}

div.candidate-content-wrapper::-webkit-scrollbar-button:single-button {
  display: block;
  border-style: solid;
  height: 16px;
  width: 21px;
}

div.candidate-content-wrapper::-webkit-scrollbar-button:single-button:vertical:decrement {
  border-width: 0 10px 10px 10px;
  border-color: transparent transparent #d9d9d9 transparent;
}

/* Down */
div.candidate-content-wrapper::-webkit-scrollbar-button:single-button:vertical:increment {
  border-width: 10px 10px 0 10px;
  border-color: #d9d9d9 transparent transparent transparent;
}

div.candidate-content-wrapper::-webkit-scrollbar-thumb {
  background-color: #e5e5e5;
  border-radius: 8px;
  top:auto;
  bottom:auto;
  height:258px;
}

div.candidate-content-wrapper::-webkit-scrollbar-track {
  background-color: transparent;
}

div.candidate-content-wrapper::-webkit-scrollbar-corner {
  border-radius: 8px 8px 0 0;
}
</style>
