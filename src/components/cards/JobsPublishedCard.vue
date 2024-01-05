<template>
  <div class="jobs_published-card-container">
    <div class="picture-container">
      <div class="picture-container-border">
        <div class="picture-container-avatar"></div>
      </div>
    </div>
    <div class="jobs_published-card">
      <div class="jobs_published-title">
        <label>Intitulé du poste</label>
        <div class="jobs_published-button-container">
          <DropDown :options="dropdownOptions" @setSelected="handleSelectedOption"></DropDown>
        </div>
      </div>
      <div class="all_blocks">
        <label>Référence de l'Offre</label>
        <div class="jobs_published_location">
          <img src="@/assets/preferences/favorites/locationPin.svg" />
          <span>Ville (00) / mode</span>
        </div>
        <div class="jobs_published_location">
          <img src="@/assets/preferences/favorites/contact.svg" />
          <span>{{ contact }}</span>
          <img src="@/assets/preferences/favorites/experience.svg" style="margin-left: 21px" />
          <span>{{ experience }}</span>
        </div>
        <div class="jobs_published_date_and_button">
          <div class="jobs_published_date">
            <p>Publié : {{ date }}</p>
            <p>Expire : {{ date }}</p>
          </div>
          <div>
            <CustomButton :ButtonName="'candidature'" :ButtonText="'Candidature'" @click="showCandidate"></CustomButton>
          </div>
        </div>
        <div class="line"></div>
        <div class="below-text">
          <!-- show job detail -->
          <span @click="checkCreditsAndShowPopup"><u>Détail annonce</u></span>
          <span><u><a href="/FormuleDoubleManage" class="u-colour-black u-no-underline">Paramétrer la
                formule</a></u></span>
        </div>
      </div>
    </div>
    <CustomDialogue v-if="showPopup" :scope="popupScope" :title="popupTitle" :description="popupDescription"
      :option="popupOption" :singleButtonText="singleButtonText" :pairBtn1="pairBtn1" :pairBtn2="pairBtn2"
      :checkBoxDescription="popupCheckBoxDescription" :onClose="handlePopupClose" @onAction="handlePopupAction" />
  </div>


  <CandidateDialogue v-if="seeCandidate" @close="seeCandidate = false"></CandidateDialogue>
  <ToArchiveDialogue v-if="archive" @onAction="handlePopupAction"></ToArchiveDialogue>
  <ShowJob v-if="showPrev" :title="prevTitle" :description="prevDescription" :onClose="handlePrevClose" />
</template>

<script>
import CandidateDialogue from "../popups/CandidateDialogue"
import ToArchiveDialogue from "../popups/ToArchiveDialogue"
import CustomButton from "../inputs/CustomButton"
import DropDown from "../inputs/DropDown"
import ShowJob from "@/components/popups/ShowJob.vue";
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import { mapGetters } from "vuex";

export default {
  name: "JobsPublishedCard",
  components: {
    CandidateDialogue,
    ToArchiveDialogue,
    CustomButton,
    DropDown,
    ShowJob,
    CustomDialogue
  },
  props: {
    showPopup: false,
    popupScope: "",
    popupTitle: "",
    popupDescription: "",
    popupOption: "",
    popupCheckBoxDescription: "",
    singleButtonText: "",
    pairBtn1: "",
    pairBtn2: "",
    jobsPublishedCardCount: 3, // Initial count of displayed cards
    picture: {
      type: String,
      default:
        "https://buffer.com/library/content/images/size/w1200/2023/10/free-images.jpg",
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
  },
  data() {
    return {
      showPopup: false,
      popupScope: "",
      popupTitle: "",
      popupDescription: "",
      popupOption: "",
      popupCheckBoxDescription: "",
      singleButtonText: "",
      pairBtn1: "",
      pairBtn2: "",
      jobsPublishedCardCount: 3, // Initial count of displayed cards
      fullName: "Nom Prenom",
      nominative: false,
      options: false,
      seeCandidate: false,
      archive: false,
      dropdownOptions: {
        name: ["Publié", "Archivé"],
        color: ["blue", ""],
      },
      prevTitle: "",
      prevDescription: "",
      showPrev: false, // Add this line
    };

  },
  methods: {
    showPrevPopup() {
      this.showPrev = true;
    },
    handlePrevClose() {
      this.showPrev = false;
    },
    showOptions() {
      this.options = !this.options;
    },
    showCandidate() {
      this.seeCandidate = !this.seeCandidate;
    },
    toggleArchivePopup() {
      this.archive = !this.archive;
    },
    handlePopupAction(payload) {
      this.toggleArchivePopup();
    },
    handleSelectedOption(payload) {
      if (payload === "Archivé") {
        this.toggleArchivePopup();
      }
    },
    checkCreditsAndShowPopup() {
      if (this.getUserCredits < 5) {
        this.showErrorPopup(); // Assuming you have this method defined

      } else {
        this.showPrevPopup();
      }
    },
    handlePopupAction() {
      if (this.singleButtonText === "Formule souscrite") {
        this.$router.push(this.subscriptionLink); // Ensure this.subscriptionLink is a valid route
      } else {
        // Handle other actions
      }
      this.showPopup = false; // Close the popup after handling the action
    },
    handlePopupClose() {
      // Handle popup close
      console.log("Popup closed");
      this.showPopup = false;
    },
    showWarningPopup() {
      this.showPopup = true;
      this.popupScope = "warning";
      this.popupTitle = "Confirmation dépense de crédits";
      this.popupDescription =
        "En ouvrant le présent profil en mode “nominatif”, <strong>vous dépensez 5 crédits.</strong> Etes vous sûre de poursuivre cette action ?";
      this.popupOption = "pair";
      this.popupCheckBoxDescription = "Ne plus afficher ce message.";
      (this.pairBtn1 = "Oui"), (this.pairBtn2 = "Non");
    },
    showErrorPopup() {
      this.showPopup = true;
      this.popupScope = "error";
      this.popupTitle = "Nombre de crédits insuffisant";
      this.popupDescription =
        "<strong>Vous ne pouvez plus consulter les profils en mode nominatif.</br>Pour rappel :  </br></strong>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule.</strong>";
      this.popupOption = "single";
      this.popupCheckBoxDescription = "";
      this.singleButtonText = "Formule souscrite";
    },

  },
  computed: {
    ...mapGetters(['getUserCredits']),
    ...mapGetters(['subscriptionLink'])
  }
};
</script>

<style scoped>
.jobs_published-card-container {
  display: flex;
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  width: 100%;
  height: auto;
  padding: 20px;
  margin-top: 2%;
  margin-bottom: 2%;
  max-width: 979px;
  max-height: 500px;
  background-color: white;
}

.jobs_published-card {
  display: block;
  width: 674px;
  height: 320px;
  margin-left: 18px;
}

.picture-container {
  margin: auto;
}

.picture-container-border {
  border: 1px solid #c4c4c4;
  border-radius: 10px;
  width: 220px;
  height: 220px;
  padding: 15px;
}

.picture-container-avatar {
  background-color: #e5e5e5;
  width: 186.92px;
  height: 186.92px;
}

.jobs_published-title {
  display: flex;
  justify-content: space-between;
}

.jobs_published-title label {
  font-size: 30px;
  font-weight: 500;
  font-family: Outfit;
}

.jobs_published-button-container {
  display: flex;
  justify-content: space-between;
  cursor: pointer;
}

.jobs_published-button-container button {
  border: 1px solid #5173d7;
  width: 64px;
  height: 31px;
  padding: 5px, 10px, 5px, 10px;
  color: #5173d7;
  background-color: white;
  margin: auto;
}

.jobs_published-button-container button:hover {
  cursor: context-menu;
}

.jobs_published_options {
  display: block;
  margin-left: 500px;
  width: 169px;
  height: 41px;
  padding: 5px, 20px, 5px, 20px;
}

.jobs_published_options button {
  margin-left: 65px;
  margin-top: 5px;
}

.jobs_published_options:hover {
  background-color: #e5e5e5;
  cursor: pointer;
}

.jobs_published-button-container img {
  width: 45px;
  height: 44px;
  margin: auto;
}

.all_blocks label {
  justify-content: left;
  font-size: 24px;
  font-weight: 300;
  font-family: Outfit;
}

.jobs_published_location {
  display: flex;
  justify-content: left;
  width: 325px;
  height: 25px;
  margin-bottom: 20px;
}

.jobs_published_location img,
.jobs_published_location span {
  margin-top: auto;
  margin-bottom: auto;
}

.jobs_published_location span,
.jobs_published_location2 span {
  margin-left: 2%;
}

.jobs_published_about {
  display: flex;
  gap: 20px;
}

.jobs_published_date_and_button {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.jobs_published_date {
  display: flex;
  gap: 20px;
  font-size: 14px;
  font-weight: 300;
  font-family: Outfit;
}

.jobs_published_button button {
  border: 1px solid black;
  background-color: white;
  border-radius: 50px;
  padding-left: 25px;
  padding-right: 25px;
  width: fit-content;
  height: 41px;
  height: 100%;
}

.line {
  width: 100%;
  height: 1px;
  background-color: #000;
  margin-bottom: 20px;
}

.below-text {
  display: flex;
  justify-content: right;
}

.below-text span {
  margin-left: 10px;
}
</style>
