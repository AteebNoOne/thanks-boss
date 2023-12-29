<template>
  <div class="detailed-profile-container">
    <div class="detailed-profile-body">
      <div class="detailed-profile-close-container">
        <div class="detailed-profile-close-button">
          <img src="@/assets/popups/close.svg" />
        </div>
      </div>
      <div class="detailed-profile-body-wrapper">
        <DetailedProfileCard></DetailedProfileCard>
        <div class="detailed-info-container mycontainer--bg">
          <div class="detailed-info"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DetailedProfileCard from "../cards/DetailedProfileCard";
export default {
  name: "DetailedProfileDialogue",
  components: {
    DetailedProfileCard,
  },
};
</script>

<style scoped>
.detailed-profile-container {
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
.detailed-profile-body {
  width: 1320px;
  height: 1000px;
  background-color: white;
  border-radius: 20px;
  box-shadow: 0px 0px 14px 4px #0000001f;
}
.detailed-profile-close-container {
  display: flex;
  justify-content: right;
  width: 1320px;
  height: 94px;
}
.detailed-profile-close-button {
  margin-top: auto;
  margin-bottom: auto;
  margin-right: 10px;
}
.detailed-profile-close-button img:hover {
  cursor: pointer;
}

div.detailed-profile-body-wrapper {
  height: 900px;
  overflow-x: hidden;
  overflow-y: auto;
  margin: auto;
  width: 1320px;
}
div.detailed-profile-body-wrapper::-webkit-scrollbar {
  width: 21px;
}

div.detailed-profile-body-wrapper::-webkit-scrollbar-button:single-button {
  display: block;
  border-style: solid;
  height: 16px;
  width: 21px;
}

div.detailed-profile-body-wrapper::-webkit-scrollbar-button:single-button:vertical:decrement {
  border-width: 0 10px 10px 10px;
  border-color: transparent transparent #d9d9d9 transparent;
}

/* Down */
div.detailed-profile-body-wrapper::-webkit-scrollbar-button:single-button:vertical:increment {
  border-width: 10px 10px 0 10px;
  border-color: #d9d9d9 transparent transparent transparent;
}

div.detailed-profile-body-wrapper::-webkit-scrollbar-thumb {
  background-color: #e5e5e5;
  border-radius: 8px;
  top: auto;
  bottom: auto;
  height: 258px;
}

div.detailed-profile-body-wrapper::-webkit-scrollbar-track {
  background-color: transparent;
}

div.detailed-profile-body-wrapper::-webkit-scrollbar-corner {
  border-radius: 8px 8px 0 0;
}

.detailed-info-container {
  display: flex;
  justify-content: center;
  background-color: #f5f5f5;
  height: 2815px;
}

.detailed-info {
  margin-top: auto;
  margin-bottom: auto;
  width: 872px;
  height: 2645px;
  background-color: white;
  box-shadow: 0px 0px 14px 4px #0000001f;
}

.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"),
    url("@/assets/Ellipse_0.png");
  background-position: 0px 0, 1147px 1277px;
}
</style>
