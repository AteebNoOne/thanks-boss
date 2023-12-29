<template>
  <div>
    <button @click="showInformationPopup">Show Information Popup</button>
    <button @click="showWarningPopup">Show Warning Popup</button>
    <button @click="showErrorPopup">Show Error Popup</button>

    <CustomDialogue
      v-if="showPopup"
      :scope="popupScope"
      :title="popupTitle"
      :description="popupDescription"
      :option="popupOption"
      :singleButtonText="singleButtonText"
      :pairBtn1="pairBtn1"
      :pairBtn2="pairBtn2"
      :checkBoxDescription="popupCheckBoxDescription"
      :onClose="handlePopupClose"
      @onAction="handlePopupAction"
    />

  </div>
</template>

<script>
import CustomDialogue from "@/components/popups/CustomDialogue.vue";


export default {
  name: "PopupTest",
  components: {
    CustomDialogue,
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
    };
  },
  methods: {
    showInformationPopup() {
      this.showPopup = true;
      this.popupScope = "information";
      this.popupTitle = "Votre abonnement « One-shot » expire dans 5 jours.";
      this.popupDescription =
        "Si vous avez publié une annonce et souhaitez la maintenir au-delà de votre période d’essai, n’hésitez pas à souscrire à une de nos formules «forfait» ou «custom». </br>L’un comme l’autre vous permettra de profiter des services de Thanks-Boss à plus long terme !";
      this.popupOption = "single";
      this.popupCheckBoxDescription = "";
      this.singleButtonText = "Prolonger l’expérience Thanks-Boss";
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
    handlePopupAction(action) {
      console.log("Popup action:", action);
      this.showPopup = false;
    },
    handlePopupClose() {
      // Handle popup close
      console.log("Popup closed");
      this.showPopup = false;
    },
  },
};
</script>

<style scoped>
.popup {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9999; /* Set a high z-index value to ensure the popup appears on top */
}

/* Add any other styling for buttons or other elements in your component */
button {
  margin: 10px;
}
</style>
