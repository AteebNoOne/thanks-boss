<template>
  <CustomDialogue
    v-if="show"
    :scope="popupScope"
    :title.sync="popupTitle"
    :description="popupDescription"
    :option="popupOption"
    :pairBtn1="popupBtn1"
    :pairBtn2="popupBtn2"
    :checkBoxDescription="popupCheckboxDescription"
    :onClose="handleConfirmationClose"
    @onAction="handleConfirmationAction"
  />
</template>

<script>
import CustomDialogue from "../../components/popups/CustomDialogue.vue";
export default {
  name: "ConfirmationPopup",
  components: {
    CustomDialogue,
  },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    handleConfirmationClose: {
      type: Function,
      required: true,
    },
    handleConfirmationAction:{
        type:Function,
        required:true
    }
  },
  created() {
    this.popupScope = "warning";
    this.popupTitle = "Confirmation dépense de crédits";
    this.popupDescription =
      "En ouvrant le présent profil en mode “nominatif”, <strong>vous dépensez 5 crédits.</strong> Etes vous sûre de poursuivre cette action ?";
    this.popupOption = "pair";
    this.popupBtn1 = "Non";
    this.popupBtn2 = "Oui";
    this.popupCheckboxDescription = "Ne plus afficher ce message.";
  },
};
</script>
