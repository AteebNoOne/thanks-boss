<template>
    <Profile />
    <Header title="Alertes" image="alerts" />
    <div class="mycontainer--bg mycontainer--ellipsis" >

        <div class="d-flex">
            <div>
                <SubMenu />
            </div>
            <div>
                <div class="alert-container">
                    <button @click="openCreateAlertDialogue()">Ajouter une alerte</button>

                    <AlertCard></AlertCard>
                    <AlertCard></AlertCard>
                </div>
            </div>
        </div>
        <CustomDialogue v-if="showPopup" :scope="popupScope" :title.sync="popupTitle" :description="popupDescription"
            :option="popupOption" :singleButtonText="popupSingleButtonText" :pairBtn1="popupBtn1" :pairBtn2="popupBtn2"
            :checkBoxDescription="popupCheckboxDescription" :customDesign="customDesignObject" :onClose="handlePopupClose"
            @onAction="handlePopupAction" />
        <!-- <button @click="showSuccessPopup">Show Information Popup</button> -->
    </div>
</template>
<script setup>
import CustomDialogue from "@/components/popups/CustomDialogue.vue";

</script>
  
<script>
import Profile from '@/components/nav/Profile.vue';
import SubMenu from '@/components/nav/SubMenu.vue';
import { mapMutations } from 'vuex';
import AlertCard from "../../components/cards/AlertCard.vue";
import Header from "@/layout/Header.vue";

export default {
    name: 'Alerts',
    components: {
        Profile,
        SubMenu,
        AlertCard,
        Header,
        CustomDialogue,
    },
    data() {
        return {
            showPopup: false,
            createAlertPopupPopped: true,
            popupScope: "",
            popupTitlepopupScope: "",
            popupOptionpopupScope: "",
            popupSingleButtonTextpopupScope: "",
            popupDescriptionpopupScope: "",
            popupCheckboxDescriptionpopupScope: "",
            customDesignObject: {},
            // 
            popupTitle: "",
            popupDescription: "",
            popupOption: "",
        }
    },
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
        openCreateAlertDialogue() {
            this.showPopup = true;
            this.createAlertPopupPopped = true;
            this.popupScope = "create_alert";
            this.popupTitle = "Alerte 1";
            this.popupOption = "single";
            this.popupSingleButtonText = "Je valide";
            this.popupDescription = "";
            this.popupCheckboxDescription = "";
            this.customDesignObject = {
                "max-width": "780px",
                "max-height": "1113px",
            };
        },
        showSuccessPopup() {
            this.showPopup = true;
            this.popupScope = "success";
            this.popupTitle = " Votre alerte a été modifiée avec succès.";
            this.popupDescription = "Les informations saisies ont bien été enregistrées.";
        },
        handlePopupClose() {
            if (!this.informationPopupPopped) {
                this.showPopup = false;
            }
        },
    },
    created() {
        this.setActiveBreadcrumb('Alertes');
    },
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

.alert-container {
    width: 926px;
    margin-bottom: 197px;
}

button {
    border-radius: 50px;
    border: 1px solid black;
    padding: 5px 20px;
    text-align: center;
    display: inline-block;
    vertical-align: middle;
    background-color: white;
    color: black;
    width: fit-content;
    height: 41px;
    max-width: 469px;
    margin-top: 2%;
    margin-bottom: 2%;
    font-size: 18px;
    font-weight: 300;
    font-family: Outfit;
    position: relative;
}
</style>
  