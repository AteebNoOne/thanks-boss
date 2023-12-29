<template>
    <Profile />
    <Header title="Poster un job" image="post_a_job" />
    <div class="mycontainer--bg mycontainer--ellipsis">


        <div class="d-flex">
            <div>
                <SubMenu />
            </div>
            <div>
                <div class="formulaire-container">
                    <div class="formulaire-formulaire">
                        <div class="formulaire-posteapourvoir">
                            <span class="formulaire-text DesktopSubtitlegras">
                                <span>Poste à pourvoir</span>
                            </span>
                            <div class="formulaire-infosprincipales">
                                <div class="formulaire-colonne1">
                                    <div class="formulaire-rrrence">
                                        <div class="formulaire-champgrand">
                                            <input class="inner-input" placeholder="Référence de l’offre" />
                                        </div>
                                        <span class="formulaire-text04 CommonBodyStrong">
                                            <span>Référence</span>
                                        </span>
                                    </div>
                                    <div class="formulaire-intitul">
                                        <div class="formulaire-champgrand1">
                                            <input class="inner-input" placeholder="Intitulé du poste" />
                                        </div>
                                        <span class="formulaire-text08 CommonBodyStrong">
                                            <span> Intitulé </span>
                                        </span>
                                    </div>
                                    <div class="formulaire-contrat">
                                        <div class="formulaire-champ select--padding">
                                            <div class="formulaire-frame15">
                                                <div class="custom-select">
                                                    <select class="sélectionnez">
                                                        <option class="select-option">Sélectionnez</option>
                                                        <option class="custom-option" value="">1</option>
                                                        <option class="custom-option" value="">2</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulaire-text12 CommonBodyStrong">
                                            <span>Contrat</span>
                                        </span>
                                    </div>
                                    <div class="formulaire-exprience">
                                        <div class="formulaire-champ1 select--padding">
                                            <div class="formulaire-frame151">
                                                <div class="custom-select">
                                                    <select class="sélectionnez">
                                                        <option class="select-option">Sélectionnez</option>
                                                        <option class="custom-option" value="">1</option>
                                                        <option class="custom-option" value="">2</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulaire-text16 CommonBodyStrong">
                                            <span>Expérience</span>
                                        </span>
                                    </div>
                                </div>
                                <div class="formulaire-colonne2">
                                    <div class="formulaire-salaire">
                                        <div class="formulaire-champ2 select--padding">
                                            <div class="formulaire-frame152">
                                                <div class="custom-select">
                                                    <select class="sélectionnez">
                                                        <option class="select-option">Sélectionnez</option>
                                                        <option class="custom-option" value="">1</option>
                                                        <option class="custom-option" value="">2</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulaire-text20 CommonBodyStrong">
                                            <span>Salaire</span>
                                        </span>
                                    </div>
                                    <div class="formulaire-localisation">
                                        <div class="formulaire-champgrand2">
                                            <input class="inner-input" placeholder="Ville, commune, département" />
                                        </div>
                                        <span class="formulaire-text24 CommonBodyStrong">
                                            <span>Localisation</span>
                                        </span>
                                    </div>
                                    <div class="formulaire-typedelieu">
                                        <div class="formulaire-champ3 select--padding">
                                            <div class="formulaire-frame153">
                                                <div class="custom-select">
                                                    <select class="sélectionnez">
                                                        <option class="select-option">Sélectionnez</option>
                                                        <option class="custom-option" value="">1</option>
                                                        <option class="custom-option" value="">2</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulaire-text28 CommonBodyStrong">
                                            <span>Type de lieu</span>
                                        </span>
                                    </div>
                                    <div class="formulaire-secteur">
                                        <div class="formulaire-champ4 select--padding">
                                            <div class="formulaire-frame154">
                                                <div class="custom-select">
                                                    <select class="sélectionnez">
                                                        <option class="select-option">Sélectionnez</option>
                                                        <option class="custom-option" value="">1</option>
                                                        <option class="custom-option" value="">2</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulaire-text32 CommonBodyStrong">
                                            <span>Secteur</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="formulaire-descriptif">
                                <div class="formulaire-libell">
                                    <span class="formulaire-text34 CommonBodyStrong">
                                        <span>Descriptifa</span>
                                    </span>
                                </div>
                                <div class="formulaire-champgrandsaisielibre">
                                    <textarea class="formulaire-text36 CommonBody textarea auto-expand"
                                        placeholder="800 caractères"></textarea>
                                </div>
                            </div>
                        </div>
                        <div class="formulaire-profilerecherche">
                            <span class="formulaire-text41 DesktopSubtitlegras">
                                <span>Profil recherché</span>
                            </span>
                            <div class="formulaire-desciptif">
                                <div class="formulaire-libell1">
                                    <span class="formulaire-text43 CommonBodyStrong">
                                        <span>Descriptif</span>
                                    </span>
                                </div>
                                <div class="formulaire-champgrandsaisielibre1">
                                    <span class="formulaire-text45 CommonBody">
                                        <span>
                                            <input class="inner-input" placeholder="800 caractères" />
                                            <br />
                                            <span></span>
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <div class="formulaire-comptences">
                                <div class="formulaire-comptencespricipales">
                                    <div class="formulaire-champextensible2">
                                        <div class="coordonnes-profil-champextensible2">
                                            <Chip :placeholder="placePlaceholderPrimary" :index="'recharche'"
                                                @chip-added="updatePlaceholderPrimary('location')"
                                                @no-chips="resetPlaceholderPrimary('location')" />
                                        </div>
                                    </div>
                                    <div class="formulaire-libell2">
                                        <span class="formulaire-text52 CommonBodyStrong">
                                            <span>Compétences principales</span>
                                        </span>
                                    </div>
                                </div>
                                <div class="formulaire-comptencessecondaires">
                                    <div class="formulaire-champextensible21">
                                        <div class="coordonnes-profil-champextensible2">
                                            <Chip :placeholder="placePlaceholderSecondary" :index="'recharche'"
                                                @chip-added="updatePlaceholderSecondary('location')"
                                                @no-chips="resetPlaceholderSecondary('location')" />
                                        </div>
                                    </div>
                                    <div class="formulaire-libell3">
                                        <span class="formulaire-text56 CommonBodyStrong">
                                            <span>Compétences secondaires</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div class="formulaire-questionsauxcandidats">
                                <div class="formulaire-champ5">
                                    <div class="formulaire-frame155">
                                        <div class="formulaire-saisie8">
                                            <span class="formulaire-text58 CommonBody">
                                                <span>Sélectionnez</span>
                                            </span>
                                        </div>
                                        <img src="/external/polygon1i2932-c89s.svg" alt="Polygon1I2932"
                                            class="formulaire-polygon15" />
                                    </div>
                                </div>
                                <span class="formulaire-text60 CommonBodyStrong">
                                    <span>Questions aux candidats</span>
                                </span>
                            </div>
                            <div class="formulaire-ajoutquestion">
                                <div class="formulaire-ajouterunequestion">
                                    <span class="formulaire-text62">
                                        <span>+ Ajouter une question</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div class="formulaire-profileentreprise">
                            <span class="formulaire-text64 DesktopSubtitlegras">
                                <span>Profil entreprise</span>
                            </span>
                            <span class="formulaire-text66">
                                <span class="formulaire-text67">
                                    Certaines informations renseignées au niveau de votre
                                </span>
                                <span class="formulaire-text68">“Compte entreprise”</span>
                                <span class="formulaire-text69">
                                    <span>
                                        seront automatiquement intégrées au sein de la présente
                                        annonce. Il s’agit des paramètres suivants :
                                        <span v-html="raw1zek"></span>
                                    </span>
                                    <br />
                                    <span>A propos de nous</span>
                                    <br />
                                    <span>Pourquoi nous rejoindre</span>
                                    <br />
                                    <span>Valeurs</span>
                                    <br />
                                    <span>Avantages</span>
                                    <br />
                                    <span></span>
                                </span>
                                <span class="formulaire-text81">
                                    Si vous souhaitez mettre à jour ces paramètres avant de
                                    publier votre annonce, rendez-vous sur votre page
                                </span>
                                <span class="formulaire-text82">Compte entreprise</span>
                                <span>(rubrique “Profil entreprise”).</span>
                            </span>
                        </div>
                        <div class="formulaire-sauvegarder-aperu">
                            <div class="formulaire-bouton">
                                <span class="formulaire-text84"><span>Aperçu</span></span>
                            </div>
                            <div class="formulaire-bouton1">
                                <span class="formulaire-text86"><span>Sauvegarder</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
    <CustomDialogue v-if="showPopup" :scope="popupScope" :title="popupTitle" :description="popupDescription"
        :option="popupOption" :pairBtn1="pairBtn1" :pairBtn2="pairBtn2" :checkBoxDescription="popupCheckBoxDescription"
        :onClose="handlePopupClose" @onAction="handlePopupAction" />
    <!-- <button @click="showSuccessPopup">Show Information Popup</button> -->
</template>

<script>
import Profile from "@/components/nav/Profile.vue";
import SubMenu from "@/components/nav/SubMenu.vue";
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import Chip from "@/components/inputs/Chip";
import { mapMutations } from 'vuex';
import Header from "@/layout/Header.vue";

export default {
    name: "PostJob",
    components: {
        Profile,
        SubMenu,
        CustomDialogue,
        Chip,
        Header,
    },
    data() {
        return {
            placePlaceholderPrimary: "Mots clés",
            placePlaceholderSecondary: "Mots clés",
            showPopup: false,
            popupScope: "",
            popupTitle: "",
            popupDescription: "",
            popupOption: "",
            pairBtn1: "",
            pairBtn2: "",
        };
    },
    created() {
        this.setActiveBreadcrumb('Poster un job');
    },
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
        updatePlaceholderPrimary(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Ajouter";
            } else {
                this.placePlaceholderPrimary = "Ajouter";
            }
        },
        resetPlaceholderPrimary(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Mots clés";
            } else {
                this.placePlaceholderPrimary = "Mots clés";
            }
        },
        updatePlaceholderSecondary(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Ajouter";
            } else {
                this.placePlaceholderA = "Ajouter";
            }
        },
        resetPlaceholderSecondary(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Mots clés";
            } else {
                this.placePlaceholderSecondary = "Mots clés";
            }
        },

        showSuccessPopup() {
            this.showPopup = true;
            this.popupScope = "success";
            this.popupTitle = "Sauvegarde réussie !";
            this.popupDescription =
                "Les informations saisies ont bien été enregistrées.";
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
.input-box-no-border {
    border: none;
}

.mycontainer--bg {
    background-image: url("@/assets/visuel_TB_grand.png"),
        url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 362px, 1246px 1042px;
}

.formulaire-container {
    width: 100%;
    display: flex;
    overflow: auto;
    min-height: 100vh;
    align-items: center;
    flex-direction: column;
    margin-bottom: 110px;
}

.formulaire-formulaire {
    gap: 50px;
    width: 984px;
    height: auto;
    display: flex;
    padding: 35px 27px;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 10px;
    flex-direction: column;
    background-color: var(--dl-color-gray-light);
}

.formulaire-posteapourvoir {
    gap: 32px;
    display: flex;
    align-items: flex-start;
    border-radius: 10px;
    flex-direction: column;
}

.formulaire-text {
    color: rgba(0, 0, 0, 1);
    width: 248px;
    height: auto;
    text-align: left;
    line-height: normal;
}

.formulaire-infosprincipales {
    gap: 26px;
    display: flex;
    align-items: flex-start;
}

.formulaire-colonne1 {
    gap: 25px;
    width: 451px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    flex-direction: column;
}

.formulaire-rrrence {
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champgrand {
    gap: 10px;
    top: 32.317840576171875px;
    left: 0px;
    width: 451px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text02 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text04 {
    left: 20px;
    color: rgba(0, 0, 0, 1);
    width: 358px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-intitul {
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champgrand1 {
    gap: 10px;
    top: 32.317840576171875px;
    left: 0px;
    width: 451px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie1 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text06 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text08 {
    left: 20px;
    color: rgba(0, 0, 0, 1);
    width: 358px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-contrat {
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 451px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame15 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie2 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text10 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon1 {
    width: 21px;
    height: 16px;
}

.formulaire-text12 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-exprience {
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ1 {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 451px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame151 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie3 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text14 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon11 {
    width: 21px;
    height: 16px;
}

.formulaire-text16 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-colonne2 {
    gap: 25px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-salaire {
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ2 {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 451px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame152 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie4 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text18 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon12 {
    width: 21px;
    height: 16px;
}

.formulaire-text20 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-localisation {
    width: 450px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champgrand2 {
    gap: 10px;
    top: 32.317840576171875px;
    left: 0px;
    width: 450px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie5 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text22 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text24 {
    left: 20px;
    color: rgba(0, 0, 0, 1);
    width: 358px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-typedelieu {
    width: 450px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ3 {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 450px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame153 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie6 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text26 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon13 {
    width: 21px;
    height: 16px;
}

.formulaire-text28 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-secteur {
    width: 450px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ4 {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 450px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame154 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie7 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text30 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon14 {
    width: 21px;
    height: 16px;
}

.formulaire-text32 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-descriptif {
    gap: 11px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-libell {
    gap: 10px;
    display: flex;
    padding: 0 0 0 20px;
    align-items: flex-start;
}

.formulaire-text34 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-champgrandsaisielibre {
    gap: 10px;
    width: 926px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-text36 {
    color: black;
    width: 886px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-profilerecherche {
    gap: 32px;
    display: flex;
    padding: 35px 0 0;
    align-items: flex-start;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px 0 0;
    border-radius: 10px;
    flex-direction: column;
}

.formulaire-text41 {
    color: rgba(0, 0, 0, 1);
    width: 248px;
    height: auto;
    text-align: left;
    line-height: normal;
}

.formulaire-desciptif {
    gap: 11px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-libell1 {
    gap: 10px;
    display: flex;
    padding: 0 0 0 20px;
    align-items: flex-start;
}

.formulaire-text43 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-champgrandsaisielibre1 {
    gap: 10px;
    width: 926px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-text45 {
    color: var(--dl-color-gray-dark);
    width: 886px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-comptences {
    gap: 25px;
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-comptencespricipales {
    gap: 8px;
    width: 451px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champextensible2 {
    gap: 10px;
    top: 33px;
    left: 0px;
    width: 451px;
    height: 49px;
    display: flex;
    padding: 10px 15px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    justify-content: center;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-motscls1 {
    gap: 8px;
    display: flex;
    align-items: center;
}

.formulaire-text50 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.formulaire-libell2 {
    gap: 8px;
    top: 0px;
    left: 19.5px;
    width: 204px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.formulaire-text52 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-comptencessecondaires {
    gap: 8px;
    width: 450px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champextensible21 {
    gap: 10px;
    top: 33px;
    left: 0px;
    width: 450px;
    height: 49px;
    display: flex;
    padding: 10px 15px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    justify-content: center;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-motscls11 {
    gap: 8px;
    display: flex;
    align-items: center;
}

.formulaire-text54 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.formulaire-libell3 {
    gap: 8px;
    top: 0px;
    left: 19.5px;
    width: 212px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.formulaire-text56 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-questionsauxcandidats {
    width: 926px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-champ5 {
    gap: 10px;
    top: 32.4754638671875px;
    left: 0px;
    width: 926px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame155 {
    gap: 150px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-saisie8 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text58 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-polygon15 {
    width: 21px;
    height: 16px;
}

.formulaire-text60 {
    top: 0.17960065603256226px;
    left: 19.5029296875px;
    color: rgba(0, 0, 0, 1);
    width: 338px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-ajoutquestion {
    gap: 10px;
    width: 926px;
    height: 41px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    flex-direction: column;
}

.formulaire-ajouterunequestion {
    gap: 10px;
    display: flex;
    padding: 8px 25px;
    overflow: hidden;
    align-items: center;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 1.5px;
    border-radius: 50px;
    justify-content: center;
}

.formulaire-text62 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    font-size: 18px;
    font-style: Light;
    text-align: left;
    font-family: Outfit;
    font-weight: 300;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-profileentreprise {
    gap: 32px;
    display: flex;
    padding: 35px 0 0;
    align-self: stretch;
    align-items: flex-start;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px 0 0;
    border-radius: 10px;
    flex-direction: column;
}

.formulaire-text64 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: normal;
}

.formulaire-text66 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    font-size: 18px;
    align-self: stretch;
    font-style: Light;
    text-align: left;
    font-family: Outfit;
    font-weight: 300;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-text67 {
    text-decoration: NONE;
}

.formulaire-text68 {
    text-decoration: UNDERLINE;
}

.formulaire-text69 {
    font-weight: 300;
}

.formulaire-text81 {
    text-decoration: NONE;
}

.formulaire-text82 {
    text-decoration: UNDERLINE;
}

.formulaire-sauvegarder-aperu {
    gap: 40px;
    width: 926px;
    display: flex;
    padding: 35px 0 0;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px 0 0;
    justify-content: flex-end;
}

.formulaire-bouton {
    gap: 10px;
    display: flex;
    padding: 8px 25px;
    overflow: hidden;
    align-items: center;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 1.5px;
    border-radius: 50px;
    justify-content: center;
}

.formulaire-text84 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    font-size: 24px;
    font-style: Regular;
    text-align: left;
    font-family: Outfit;
    font-weight: 400;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-bouton1 {
    gap: 10px;
    display: flex;
    padding: 7px 25px 8px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
}

.formulaire-text86 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    font-size: 24px;
    font-style: Regular;
    text-align: left;
    font-family: Outfit;
    font-weight: 400;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}
</style>
