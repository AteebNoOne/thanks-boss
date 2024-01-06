<template>
  <div class="favorites-card-container">
    <div class="favorites-flex-container">
      <div class="d-flex align-items-center justify-content-center">
        <img v-if="!nominative" src="@/assets/preferences/favorites/profile.png" />
        <img v-else src="@/assets/preferences/favorites/photo_grey.png" alt="Profils" style="width: 168px; height: 168px">
      </div>
      <div class="info-container">
        <div class="name-container">
          <div>
            <button class="non-nominative" v-if="!nominative" @click="checkCreditsAndShowPopup">Activer le mode
              “nominatif”</button>
            <label class="nominative" v-else>{{ fullName }}</label>
          </div>
          <div v-if="target === 'Favorites'" class="save-icon">
            <img src="../../assets/preferences/favorites/save.svg" alt="Save Logo" />
          </div>
          <div v-if="target === 'Candidates'" class="candidate-visibility-select">
            <DropDown :options="dropdownOptions"></DropDown>
          </div>
        </div>
        <div class="other-info-container">
          <div class="profession">
            <label>{{ profession }}</label>
          </div>

          <div class="location">
            <img src="@/assets/preferences/favorites/locationPin.svg" /><span>{{ location }}</span>
          </div>
          <div class="about">
            <div class="contact">
              <img src="@/assets/preferences/favorites/contact.svg" />
              <span>{{ contact }}</span>
            </div>
            <div class="experience">
              <img src="@/assets/preferences/favorites/experience.svg" />
              <span>{{ experience }}</span>
            </div>
          </div>
          <div class="profile-date-and-buttons">
            <div class="date">
              <p>Publié : {{ date }}</p>
            </div>
            <div v-if="target === 'Candidates'" class="profile-buttons">
              <CustomButton :ButtonText="'Détail profil'"></CustomButton>
              <CustomButton :ButtonText="'Candidature'"></CustomButton>
            </div>
          </div>
        </div>
      </div>
    </div>
    <CustomDialogue v-if="showPopup" :scope="popupScope" :title="popupTitle" :description="popupDescription"
      :option="popupOption" :singleButtonText="singleButtonText" :pairBtn1="pairBtn1" :pairBtn2="pairBtn2"
      :checkBoxDescription="popupCheckBoxDescription" :onClose="handlePopupClose" @onAction="handlePopupAction" />
  </div>
</template>

<script>
import DropDown from "../inputs/DropDown"
import CustomButton from "../inputs/CustomButton"
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import popupPayloadMixin from '../../components/mixins/popupPayloadMixin.js';

export default {
  name: "HorizontalProfileCard",
  mixins: [popupPayloadMixin],
  components: {
    DropDown,
    CustomButton,
    CustomDialogue
  },
  props: {
    profilePic: {
      type: String,
      default: "@/assets/preferences/favorites/photo_grey.png",
    },
    profession: {
      type: String,
      default: "Profession",
    },
    location: {
      type: String,
      default: "Ville (00) / mode",
    },
    contact: {
      type: String,
      default: "Contrat / 00-00K €",
    },
    experience: {
      type: String,
      default: "Expérience",
    },
    date: {
      type: String,
      default: "JJ/MM/AAAA",
    },
    data: {
      type: Object,
    },
    target: {
      type: String
    },

  },
  data() {
    return {
      fullName: "Nom Prenom",
      nominative: false,
      dropdownOptions: {
        name: ["Reçu", "En cours", "Accepté", "Refusé"],
        color: ["", "blue", "green", "red"],
      },
    }
  },
  methods: {
  },
  computed: {
  }
};
</script>

<style scoped>
.profile-buttons {
  display: flex;
  gap: 20px;
}

.profile-date-and-buttons {
  display: flex;
  justify-content: space-between;
}

.favorites-card-container {
  background-color: white;
  display: block;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.1);
  margin-top: 24px;
  margin-bottom: 24px;

}

.favorites-flex-container {
  display: flex;
  padding: 20px;
  justify-content: left;
  height: 270px;
  margin-left: -5%;
}

.profile-image {
  margin-top: auto;
  margin-bottom: auto;
  width: 200px;
  height: 200px;
  border-radius: 50%;
}

.info-container {
  text-align: left;
  margin-left: 20px;
}

.name-container {
  display: flex;
  gap: 100px;
  align-items: center;
}

.non-nominative {
  background-color: white;
  color: #ff6600;
  font-size: 18px;
  font-weight: 600;
  padding-left: 30px;
  text-align: left;
  box-shadow: 0 5px 10px 10px rgba(0, 0, 0, 0.1);
  margin-right: 300px;
  width: 100%;
  font-family: Outfit;
  border-top-right-radius: 25px;
  border-bottom-right-radius: 25px;
  border: none;
  height: 38px;
}

.nominative {
  font-size: 30px;
  font-weight: 500;
  padding-left: 20px;
  margin-right: 300px;
  width: 100%;
  font-family: Outfit;
}

.other-info-container {
  padding-left: 10px;
  margin-top: 14px;
}


.profession label {
  margin-left: 1%;
  font-size: 24px;
  font-weight: 300;
  font-family: Outfit;
}

.other-info-container img {
  width: 21px;
}

.location,
.about {
  display: flex;
  gap: 5px;
  margin-top: 4px;
}

.about {
  gap: 25px;
  margin-top: 14px;
}

.date {
  margin-top: 16px;
  display: flex;
  gap: 20px
}

.about div {
  display: flex;
  gap: 5px;
}

span {
  margin-top: auto;
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
}

p {
  font-size: 14px;
  font-weight: 300;
  font-family: Outfit;
}

.save-icon img:hover {
  cursor: pointer;
}
</style>
../mixins/popupPayloadMixin.js