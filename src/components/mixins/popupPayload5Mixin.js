// popupPayload5Mixin.js
import { mapGetters } from "vuex";
export default {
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
    showWarningPopup() {
      if (localStorage.getItem("disablePopups") !== "true") {
        this.showPopup = true;
        this.popupScope = "warning";
        this.popupTitle = "Confirmation dépense de crédits";
        this.popupDescription =
          "En ouvrant le présent profil en mode “nominatif”, <strong>vous dépensez 5 crédits.</strong> Etes vous sûre de poursuivre cette action ?";
        this.popupOption = "pair";
        this.popupCheckBoxDescription = "Ne plus afficher ce message.";
        (this.pairBtn1 = "Oui"), (this.pairBtn2 = "Non");
      }
    },
    showErrorPopup() {
      if (localStorage.getItem("disablePopups") !== "true") {
        this.showPopup = true;
        this.popupScope = "error";
        this.popupTitle = "Nombre de crédits insuffisant";
        this.popupDescription =
          "<strong>Vous ne pouvez plus consulter les profils en mode nominatif.</br>Pour rappel :  </br></strong>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule.</strong>";
        this.popupOption = "single";
        this.popupCheckBoxDescription = "";
        this.singleButtonText = "Formule souscrite";
      }
    },
    checkCreditsAndShowPopup() {
      if (this.getUserCredits < 5) {
        this.showErrorPopup(); // Assuming you have this method defined
      } else if (this.getUserCredits > 5) {
        this.showWarningPopup();
        this.$store.commit("decrementUserCredits", 5);
        console.log("this.getUserCredits", this.getUserCredits);
      }
    },
    handleCheckboxStateChange({ checked, description }) {
      console.log(
        `Checkbox is ${
          checked ? "checked" : "not checked"
        } - Description: ${description}`
      );
    },
    handlePopupAction(payload) {
      if (this.singleButtonText === "Formule souscrite") {
        this.$router.push(this.subscriptionLink); // Ensure this.subscriptionLink is a valid route
      } else if (payload.action === "opt1") {
        console.log("this.getUserCredits", this.getUserCredits);
        localStorage.setItem("disablePopups", "true");

        this.$store.commit("decrementUserCredits", 5);
      } else if (payload.action === "opt2") {
        this.handlePopupClose();
      }
      this.showPopup = false; // Close the popup after handling the action
    },
    handlePopupClose() {
      console.log("Popup closed");
      this.showPopup = false;
    },
  },
  computed: {
    ...mapGetters(["getUserCredits"]),
    ...mapGetters(["subscriptionLink"]),
  },
};
