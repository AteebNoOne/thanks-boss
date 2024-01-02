<template>
  <Profile />
  <Header title="Profils" image="research" />
  <div class="mycontainer--bg mycontainer--ellipsis">

    
    <div class="flex-container">
      <div class="flex-item-1">
        <div class="block-item">
          <label>Qui?</label>
          <Chip :placeholder="keywordPlaceholder" :index="'recharche'" @chip-added="updatePlaceholder('keywords')"
            @no-chips="resetPlaceholder('keywords')" />
        </div>
      </div>

      <div class="flex-item-2">
        <div class="block-item">
          <label>Où?</label>
          <Chip :placeholder="placePlaceholder" :index="'recharche'" @chip-added="updatePlaceholder('location')"
            @no-chips="resetPlaceholder('location')" />
        </div>
      </div>

      <div class="flex-item-3" @click="searchSuccess">
        <img src="@/assets/recharche/search.svg" />
      </div>

      <div class="flex-item-4">
        <button @click="openSelectFilterDialogue">
          Tous les filtres <span>{{ $store.state.chipCount }}</span>
        </button>
      </div>
    </div>
    <div class="alert-container">
      <div class="line"></div>
      <div class="alert-details">
        <span>Je souhaite recevoir des nouveaux profils correspondants à mes critères
          de recherche par mail
        </span>
        <button @click="openCreateAlertDialogue()">Créer une alerte</button>
      </div>
      <div class="line"></div>
    </div>
    <!-- Expandable popups -->
    <!-- <div style="margin-bottom: 54px;">
      <ExpandableDialogue :scope="scopeInformation" :title="titleInformation" :description="descriptionInformation"
        :onSide="true">
      </ExpandableDialogue>
      <ExpandableDialogue :scope="scopeWarning" :title="titleWarning" :description="descriptionWarning" :onSide="true">
      </ExpandableDialogue>
    </div> -->

    <div>

    </div>
    <div class="results">
      <Carteprofil :profileId="1" @onAction="handleDetailsAction"/>
      <Carteprofil :profileId="2" isNominativeMode="true" @onAction="handleDetailsAction"/>
      <Carteprofil :profileId="3" isNominativeMode="true" @onAction="handleDetailsAction"/>
      <Carteprofil v-for="index in displayedCards" :profileId="1" :key="index" @onAction="handleDetailsAction" />
    </div>
    <div class="see-more" @click="loadMore">
      <SeeMoreButton></SeeMoreButton>

    </div>

    <div v-if="loading" class="loading-bg">
      <div class="loading-circle"></div>
    </div>
  </div>
  <ExpandableDialogue v-if="searchAlert" :scope="searchAlertObject.scope" :title="searchAlertObject.title"
    :description="searchAlertObject.desc" @onAction="handlePopupAction" @outsideClick="handleOutsideClick" :onSide="true" />

  <div class="custom-dialogue-container">
    <CustomDialogue v-if="showPopup" :scope="popupScope" :title.sync="popupTitle" :description="popupDescription"
      :option="popupOption" :singleButtonText="popupSingleButtonText" :pairBtn1="popupBtn1" :pairBtn2="popupBtn2"
      :checkBoxDescription="popupCheckboxDescription" :customDesign="customDesignObject" :onClose="handlePopupClose"
      @onAction="handlePopupAction" />

    <CustomDialogue v-if="showInfoPopup" :scope="popupInfoScope" :title.sync="popupInfoTitle"
      :description="popupInfoDescription" :option="popupInfoOption" :onClose="handlePopupClose"
      @onAction="handlePopupAction" />

    <DetailedProfileDialogue v-if="showProfileDetails" :id="id" :onClose="handlePopupClose"></DetailedProfileDialogue>  
  </div>
  <button @click="showErrorPopup">Show Error Popup</button>
</template>

<script setup>
import Chip from "@/components/inputs/Chip";
import SeeMoreButton from "@/components/inputs/SeeMoreButton"
import Carteprofil from "@/components/cards/ProfileCard.vue";
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import ExpandableDialogue from "@/components/popups/ExpandableDialogue.vue";
import DetailedProfileDialogue from "../../components/popups/DetailedProfileDialogue.vue"

</script>

<script>
import Header from "@/layout/Header.vue";
import Profile from '@/components/nav/Profile.vue';
import { mapMutations } from 'vuex';
export default {
  name: "Recharche",
  components: {
    Header,
    Carteprofil,
    Profile,
    CustomDialogue,
    ExpandableDialogue,
    SeeMoreButton,
    DetailedProfileDialogue
  },
  data() {
    return {

      keywordPlaceholder: "Mots clés",
      placePlaceholder: "Ville ou code postal",
      location: "",
      filterCount: 0,
      displayedCards: 3,
      cardsToAdd: 3,
      loading: false,
      showPopup: false,
      popupScope: "",
      popupTitle: "",
      popupDescription: "",
      popupOption: "",
      singleButtonText: "",
      popupSingleButtonText: "",
      popupBtn1: "",
      popupBtn2: "",
      popupCheckboxDescription: "",
      confirmationPopupPopped: false,
      favoritesPopupPopped: false,
      filterPopupPopped: false,
      createAlertPopupPopped: false,
      informationPopupPopped: false,
      successPopupPopped: false,
      showInfoPopup: false,
      searchAlert: false,
      searchAlertClosed: true,
      searchAlertObject: {
      },
      customDesignObject: {},
      popupInfoScope: "",
      popupInfoTitle: "",
      popupInfoDescription: "",
      popupInfoOption: "",
      // Expandable cards toggle
      scopeInformation: "information",
      titleInformation: "7 crédits disponibles.",
      descriptionInformation: "<strong>Pour rappel :</strong> les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
      scopeWarning: "warning",
      titleWarning: "1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif) ",
      descriptionWarning: "<strong>Pour rappel :</strong><br> Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. <strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
      id:null,
      showProfileDetails:false,
    };
  },
  created() {
    this.setActiveBreadcrumb('Profils');
  },
  methods: {
    ...mapMutations(['setActiveBreadcrumb']),
    searchSuccess() {
      this.searchAlertObject = {
        scope: "information",
        title: "7 crédits disponibles. ",
        desc: "<strong>Pour rappel : </strong>les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule : </strong>",
      }
      this.searchAlert = true;
    },
    searchWarning() {
      this.searchAlertObject = {
        scope: "warning",
        title: "1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif)",
        desc: "<strong>Pour rappel : </strong>les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule : </strong>",
      }
      this.searchAlert = true;
    },
    showErrorPopup() {
      this.showPopup = true;
      this.popupScope = "error";
      this.popupTitle = "Nombre de crédits insuffisant";
      this.popupDescription =
        "<strong>Vous ne pouvez plus consulter les profils en mode nominatif.</br>Pour rappel :  </br></strong>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule.</strong>";
      this.popupOption = "single";
      this.popupCheckBoxDescription = "";
      this.popupSingleButtonText = "Formule souscrite";
    },
    clearLocation() {
      this.location = "";
    },
    updatePlaceholder(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Ajouter";
      } else {
        this.placePlaceholder = "Ajouter";
      }
    },
    resetPlaceholder(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Mots clés";
      } else {
        this.placePlaceholder = "Ville ou code postal";
      }
    },
    handleDetailsAction(payload) {
      this.id = payload.profileId;
      if(this.id === 1){
        if (!this.confirmationPopupPopped) {
        this.confirmationPopup();
      }
      }
      else{
        this.showProfileDetails = !this.showProfileDetails;
      }

    },
    confirmationPopup() {
      this.showPopup = true;
      this.popupScope = "warning";
      this.popupTitle = "Confirmation dépense de crédits";
      this.popupDescription =
        "En ouvrant le présent profil en mode “nominatif”, <strong>vous dépensez 5 crédits.</strong> Etes vous sûre de poursuivre cette action ?";
      this.popupOption = "pair";
      this.popupBtn1 = "Non";
      this.popupBtn2 = "Oui";
      this.popupCheckboxDescription = "Ne plus afficher ce message.";
      this.customDesignObject = {};
      this.confirmationPopupPopped = true;
      this.favoritesPopupPopped = false;
    },
    favoritesPopup() {
      this.showPopup = true;
      this.popupTitle = "Avant de quitter cette page";
      this.popupDescription =
        "Vous êtes en train de consulter un profil. Souhaitez-vous le sauvegarder dans vos favoris, pour pouvoir y revenir plus tard ?";
      this.favoritesPopupPopped = true;
      this.confirmationPopupPopped = false;
      this.popupCheckboxDescription = "";
    },
    openCreateAlertDialogue() {
      this.showPopup = true;
      this.createAlertPopupPopped = true;
      this.popupScope = "create_alert";
      this.popupTitle = "Alerte 1";
      this.popupOption = "single";
      this.popupSingleButtonText = "Je crée mon alerte";
      this.popupDescription = "";
      this.popupCheckboxDescription = "";
      this.customDesignObject = {
        "max-width": "780px",
        "max-height": "1400px",
      };
    },
    openSelectFilterDialogue() {
      this.showPopup = true;
      this.filterPopupPopped = true;
      this.popupScope = "apply_filter";
      this.popupTitle = "Tous les filtres";
      this.popupOption = "pair";
      this.popupBtn1 = "Annuler";
      this.popupBtn2 = "Valider";
      this.popupDescription = "";
      this.popupCheckboxDescription = "";
      this.customDesignObject = {
        "max-width": "780px",
        "max-height": "1113px",
      };
    },
    openInformationDialogue() {
      this.showInfoPopup = true;
      this.popupInfoScope = "information";
      this.popupInfoTitle =
        "Les “valeurs” ? Ce critère vous interpelle-t-il ? ";
      this.popupInfoOption = "none";
      this.popupInfoDescription =
        "Les valeurs consitituent un facteur crucial de rencontre entre le candidat et l’entreprise. En termes de critère de recherche, elles peuvent cependant paraître un peu vastes et floues... </br>Pas d’inquiètude, Thanks-Boss est capable de traiter des requêtes très spécifiques et complexes !";
      this.informationPopupPopped = true;
    },
    openSuccessPopup() {
      this.showInfoPopup = true;
      this.popupInfoScope = "success";
      this.popupInfoTitle = "Votre alerte a été créée avec succès.";
      this.popupInfoOption = "none";
      this.popupInfoDescription =
        "Vous allez recevoir par mail les nouveaux profils correspondant à vos critères.";
      this.successPopupPopped = true;
    },
    loadMore() {
      this.loading = true;
      setTimeout(() => {
        this.displayedCards += this.cardsToAdd;
        this.loading = false;
      }, 1000);
    },
    handlePopupAction(payload) {
      if (payload.action === "Information") {
        this.showInfoPopup = true;
        this.openInformationDialogue();
      }
      if (payload.action !== "Information") {
        this.showPopup = false;
      }
      if (this.confirmationPopupPopped && !this.favoritesPopupPopped) {
        this.favoritesPopup();
        this.showProfileDetails = true;
      }
      if (this.createAlertPopupPopped && payload.action === "clicked") {
        this.showInfoPopup = true;
        this.openSuccessPopup();
      }

      else if (this.searchAlert && payload.action === "clicked") {
        this.searchWarning();

      }
    },
    handlePopupClose() {
      if(this.showProfileDetails){
        this.showProfileDetails = !this.showProfileDetails;
        return;
      }
      if (!this.informationPopupPopped) {
        this.showPopup = false;
      }
      if (this.informationPopupPopped || this.successPopupPopped) {
        this.informationPopupPopped = false;
        this.successPopupPopped = false;
        this.showInfoPopup = false;
      }
      if (this.confirmationPopupPopped && !this.favoritesPopupPopped) {
        this.favoritesPopup();
        this.showProfileDetails = true;
      }
    },
    handleOutsideClick() {
      if (this.searchAlert && !this.searchAlertClosed) {
        this.closeSearchAlert();
      }
      else if (this.searchAlert && this.searchAlertClosed) {
        this.searchAlertClosed = false;
      }
    }
    ,
    closeSearchAlert() {
      this.searchAlert = false;
      this.searchAlertClosed = true;
    }

  },
};
</script>

<style scoped>
.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 194px, 1246px 1096px;
}

.see-more {
  margin-bottom: 5%;
  width:95%;
  margin-left:auto;
  margin-right:auto;
}



.results {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin: 0 auto;
  max-width: 1440px;
  margin-bottom: 5%;
}

.close-icon {
  margin-left: 5px;
  cursor: pointer;
  background-color: #b0b0b0;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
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

.flex-container {
  display: flex;
  width: 90%;
  margin: 0 5%;
  gap: 16px;
  margin-bottom: 5%;
}

.flex-item-1 {
  width: 100%;
  max-width: 500px;
}

.flex-item-2 {
  width: 100%;
  max-width: 300px;
}

.flex-item-3 {
  cursor: pointer;
  margin-top: auto;
}

.flex-item-4 {
  margin-top: auto;
  max-height: 49px;
  max-width: 200px;
}

.flex-item-4 button {
  color: white;
  padding: 5px 20px;
  background-color: black;
  border: 1px solid black;
  border-radius: 50px;
  font-size: 24px;
  font-weight: 400;
  font-family: Outfit;
  width: fit-content;
  white-space: nowrap;
}

.flex-item-4 button span {
  border: 1px solid black;
  color: #fbde2f;
  font-weight: 700;
}

.block-item {
  display: flex;
  flex-direction: column;
}

.line {
  height: 1px;
  background-color: #c4c4c4;
  width: 90%;
  margin-left: 5%;
  margin-right: 5%;
}

.alert-container {
  margin-bottom: 56px;
}

.alert-details {
  display: flex;
  margin-top: 15px;
  margin-bottom: 15px;
  margin-left: 5%;
  margin-right: 5%;
}

.alert-details span {
  flex: 2;
  font-size: 18px;
  font-weight: 300;
  font-family: Outfit;
  margin-top: 10px;
}

.alert-details button {
  width: fit-content;
  padding: 5px 25px;
  background-color: white;
  color: black;
  font-family: Outfit;
  font-size: 24px;
  border-radius: 25px;
  border: 1.5px solid black;
}

.keyword-container {
  display: flex;
  align-items: center;
  max-width: 100%;
}

.input-container {
  display: flex;
  align-items: center;
  max-width: 100%;
}

.keywords {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.keyword {
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 3px;
  padding: 5px 10px;
  margin: 5px;
  display: flex;
  align-items: center;
}

.keyword .clear-icon {
  cursor: pointer;
  margin-left: 5px;
}

.loading-circle {
  width: 50px;
  height: 50px;
  border: 4px solid black;
  border-top: 4px solid #fbde2f;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  position: fixed;
  top: 50%;
  left: 50%;
  margin-top: -25px;
  /* Half of the height */
  margin-left: -25px;
  /* Half of the width */

}

.loading-bg {
  width: 100vw;
  height: 100vh;
  background-color: #b0b0b09c;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.custom-dialogue-container {}
</style>
