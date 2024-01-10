<template>
  <CustomDialogue
    v-if="show"
    :scope="popupScope"
    :title.sync="popupTitle"
    :description="popupDescription"
    :option="popupOption"
    :singleButtonText="popupSingleButtonText" 
    :onClose="handleErrorClose"
    @onAction="handlePopupAction"
  />
</template>

<script>
import CustomDialogue from "../../components/popups/CustomDialogue.vue";
import { mapGetters } from "vuex";
export default {
  data() {
    return {
      singleButtonText: "",
    };
  },
  name: "ErrorPopup",
  components: {
    CustomDialogue,
  },
  props:{
    show:{
        type:Boolean,
        required:true
    },
    handleErrorClose:{
        type:Function,
        required:true
    }
  },

  methods: {
    handlePopupAction(payload) {
      if (this.popupSingleButtonText  === "Formule souscrite") {
        this.$router.push(this.subscriptionLink); // Ensure this.subscriptionLink is a valid route
      }
      this.showPopup = false; // Close the popup after handling the action

    },
  },
  computed: {
    ...mapGetters(["subscriptionLink"]),
  },
  created() {
    this.popupScope = "error";
    this.popupTitle = "Nombre de crédits insuffisant";
    this.popupDescription =
      "<strong>Vous ne pouvez plus consulter les profils en mode nominatif.</br>Pour rappel :  </br></strong>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule.</strong>";
    this.popupOption = "single";
    this.popupSingleButtonText = "Formule souscrite";
  }
};
</script>
