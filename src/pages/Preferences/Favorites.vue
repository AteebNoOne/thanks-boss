<template>
    <Profile />
    <Header title="Favoris" image="favorite" />
    <div class="mycontainer--bg mycontainer--ellipsis">
        <div class="d-flex">
            <div>
                <SubMenu />
            </div>
            <div>
                <div class="favorites-container">
                    <ExpandableDialogue :scope="scopeInformation" :title="titleInformation"
                        :description="descriptionInformation" :onSide="true">
                    </ExpandableDialogue>
                    <ExpandableDialogue :scope="scopeWarning" :title="titleWarning" :description="descriptionWarning"
                        :onSide="true">
                    </ExpandableDialogue>
                    <!-- <HorizontalProfileCard :target="'Candidates'"></HorizontalProfileCard> -->
                    <HorizontalProfileCard :target="'Favorites'"></HorizontalProfileCard>
                    <HorizontalProfileCard :target="'Favorites'"></HorizontalProfileCard>
                    <SeeMoreButtonTransparent></SeeMoreButtonTransparent>
                </div>

            </div>
        </div>
        <button @click="showWarningPopup">Show Warning Popup</button>
    <button @click="showErrorPopup">Show Error Popup</button>
    </div>
    <CustomDialogue v-if="showPopup" :scope="popupScope" :title="popupTitle" :description="popupDescription"
        :option="popupOption" :singleButtonText="singleButtonText" :pairBtn1="pairBtn1" :pairBtn2="pairBtn2"
        :checkBoxDescription="popupCheckBoxDescription" :onClose="handlePopupClose" @onAction="handlePopupAction" />
</template>
  
  
<script>
import Profile from '@/components/nav/Profile.vue';
import SubMenu from '@/components/nav/SubMenu.vue';
import { mapMutations } from 'vuex';
import ExpandableDialogue from '../../components/popups/ExpandableDialogue.vue'
import HorizontalProfileCard from '../../components/cards/HorizontalProfileCard.vue'
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import Header from "@/layout/Header.vue";
import SeeMoreButtonTransparent from "../../components/inputs/SeeMoreButtonTransparent"

export default {
    name: 'Favorite',
    components: {
        Profile,
        SubMenu,
        ExpandableDialogue,
        HorizontalProfileCard,
        CustomDialogue,
        Header,
        SeeMoreButtonTransparent
    },
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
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
    created() {
        this.setActiveBreadcrumb('Favoris');
    },
    data() {
        return {
            scopeInformation: "information",
            titleInformation: "7 crédits disponibles.",
            descriptionInformation: "<strong>Pour rappel :</strong> les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
            scopeWarning: "warning",
            titleWarning: "1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif) ",
            descriptionWarning: "<strong>Pour rappel :</strong><br> Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. <strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
            showPopup: false,
            popupScope: "",
            popupTitle: "",
            popupDescription: "",
            popupOption: "",
            popupCheckBoxDescription: "",
            singleButtonText: "",
            pairBtn1: "",
            pairBtn2: "",
        }
    }
}
</script>
  
  
<style scoped>
.mycontainer--bg {
    background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 0, 1246px 560px;
}

.favorites-container{
    width:979px;
}
.d-flex{
    margin-right:5%;
    margin-left:auto;
}
</style>
  