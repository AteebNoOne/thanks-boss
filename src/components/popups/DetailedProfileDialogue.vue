<template>
  <div class="detailed-profile-container">
    <div class="detailed-profile-body">
      <div class="detailed-profile-close-container">
        <div class="detailed-profile-close-button">
          <img src="@/assets/popups/close.svg" @click="onClose" />
        </div>
      </div>
      <div class="detailed-profile-body-wrapper">
        <DetailedProfileCard :data="profileData"></DetailedProfileCard>
        <div class="detailed-info-container mycontainer--bg">
          <div class="detailed-info">
            <PersonalContactCard :data="profileData.contactDetails"></PersonalContactCard>
            <PersonalMyProfileCard :data="contactData"></PersonalMyProfileCard>
            <PersonalExperienceCard
              :cardTitle="'Expérience professionnelle'"
              :data="experienceData"
            ></PersonalExperienceCard>
            <PersonalExperienceCard
              :cardTitle="'Formation'"
              :data="formationData"
            ></PersonalExperienceCard>
            <div class="detailed-profile-languages">
              <span>Langues</span>
              <LanguageCard
                v-for="(language, index) in languagesData"
                :key="index"
                :data="language"
              ></LanguageCard>
            </div>
            <div class="detailed-profile-buttons-container">
              <CustomButton
                :ButtonName="'download'"
                :ButtonText="'Télécharger profil'"
                :Text="buttonTextConfig"
                :ButtonType="'dark'"
              ></CustomButton>
              <img src="../../assets/detailedprofile/save_fill.svg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DetailedProfileCard from "../cards/DetailedProfileCard";
import PersonalContactCard from "../cards/PersonalContactCard";
import PersonalMyProfileCard from "../cards/PersonalMyProfileCard";
import PersonalExperienceCard from "../cards/PersonalExperienceCard";
import LanguageCard from "../cards/LanguageCard";
import CustomButton from "../inputs/CustomButton";
import profileData from "./profileDetails.json";
import experienceData from "./experience.json";
import formationData from "./formation.json";
import languagesData from "./language.json";
export default {
  name: "DetailedProfileDialogue",
  components: {
    DetailedProfileCard,
    PersonalContactCard,
    PersonalMyProfileCard,
    PersonalExperienceCard,
    LanguageCard,
    CustomButton,
  },
  props: {
    id: {
      type: Number,
      required: true,
    },
    onClose: {
      type: Function,
    },
  },
  data() {
    return {
      contactData: {
        email: "camille.legendre@thanks-boss.com",
        linkedIn: "https://linkedin.com/camille-legendre",
      },
      profileData: profileData.find((profile) => profile.id === this.id),
      experienceData: experienceData,
      formationData: formationData,
      languagesData: languagesData,
      buttonTextConfig: { size: 24, weight: 500 },
    };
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
  height: auto;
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
  padding-top: 80px;
  padding-bottom: 80px;
  display: flex;
  justify-content: center;
  background-color: #f5f5f5;
  height: auto;
  border-radius: 20px;
}

.detailed-info {
  display: grid;
  grid-gap: 50px;
  margin-top: auto;
  margin-bottom: auto;
  padding: 50px 90px 50px 90px;
  width: 872px;
  height: auto;
  background-color: white;
  box-shadow: 0px 0px 14px 4px #0000001f;
}

.detailed-profile-languages {
  display: grid;
  grid-gap: 15px;
  width: 697px;
  height: auto;
}

span {
  font-size: 30px;
  font-weight: 500;
  font-family: Outfit;
}

.detailed-profile-buttons-container {
  display: flex;
  width: 308px;
  height: 49px;
  gap: 10px;
  margin-left: auto;
  margin-right: auto;
}

.detailed-profile-buttons-container img {
  display: flex;
  width: 25.67px;
  height: 33px;
  margin-top: auto;
  margin-bottom: auto;
}

.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"),
    url("@/assets/Ellipse_0.png");
  background-position: 0px 0, 1147px 1277px;
}
</style>
