<template>
    <Profile />
    <div class="mycontainer--bg mycontainer--ellipsis">
        <div class="yellow-container">
            <h2 class="header-title">Poster un job</h2>
            <div class="header-image">
                <img src="@/assets/poster_un_job.png" alt="Poster un job" />
            </div>
        </div>

        <div class="d-flex">
            <div>
                <SubMenu />
            </div>
            <div>
                <!-- <div class="alert alert-info">
                    <div class="alert-handle">
                        <div>
                            <img src="@/assets/crédits.png" alt="alert">
                            <img src="@/assets/Info.png" alt="info" width="26px" height="26px" class="info-img">
                            <p>7 crédits disponibles. </p>
                        </div>
                        <img :class="{ 'alert-arrow': isImgInfo }" @click="toggleInfo" src="@/assets/Collapse_Arrow.png"
                            alt="arrow" style="cursor: pointer;">
                    </div>
                    <div class="hidden" :class="{ 'alert-content': isDivActive }" ref="contentInfo">
                        <p>Pour rappel : les crédits vous permettent de visualiser les profils en mode nominatif (vous avez
                            alors l’accès aux données personnelles des candidats : nom, données de contact). Pour augmenter
                            le nombre de crédits à votre disposition, modifiez les paramètres de votre formule : </p>
                        <div class="formulaire-bouton1">
                            <span class="formulaire-text86"><span>Formule souscrite </span></span>
                        </div>
                    </div>
                </div> -->


                <!-- <div class="alert alert-warning">
                    <div class="alert-handle">
                        <div>
                            <img src="@/assets/crédits.png" alt="alert">
                            <img src="@/assets/payment-corridor/Warning.png" alt="info" width="26px" height="26px"
                                class="info-img">
                            <p>1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif) </p>
                        </div>
                        <img :class="{ 'alert-arrow': isImgWarning }" @click="toggleWarning" src="@/assets/Collapse_Arrow.png"
                            alt="arrow" style="cursor: pointer;">
                    </div>
                    <div class="hidden" :class="{ 'alert-content': isDivActive }" ref="contentWarning">
                        <p>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule
                            : </p>
                        <div class="formulaire-bouton1">
                            <span class="formulaire-text86"><span>Formule souscrite </span></span>
                        </div>
                    </div>
                </div> -->
                <div>
                    <ExpandableDialogue :scope="scopeInformation" :title="titleInformation"
                        :description="descriptionInformation" :onSide="true">
                    </ExpandableDialogue>
                    <ExpandableDialogue :scope="scopeWarning" :title="titleWarning" :description="descriptionWarning"
                        :onSide="true">
                    </ExpandableDialogue>
                </div>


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
                                        <div class="formulaire-champ">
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
                                        <div class="formulaire-champ1">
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
                                        <div class="formulaire-champ2">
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
                                        <div class="formulaire-champ3">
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
                                        <div class="formulaire-champ4">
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
                                        placeholder="800 caractères" v-model="inputText" @input="autoExpand"></textarea>
                                </div>
                            </div>
                        </div>
                        <div class="formulaire-profilerecherche">
                            <span class="formulaire-text41 DesktopSubtitlegras mb-32">
                                <span>Profil recherché</span>
                            </span>
                            <div class="formulaire-desciptif mb-32">
                                <div class="formulaire-libell1">
                                    <span class="formulaire-text43 CommonBodyStrong">
                                        <span>Descriptif</span>
                                    </span>
                                </div>
                                <div class="formulaire-champgrandsaisielibre1">
                                    <span class="formulaire-text45 CommonBody">
                                        <span>
                                            <textarea class="formulaire-text36 CommonBody textarea auto-expand"
                                                placeholder="800 caractères" v-model="inputText1"
                                                @input="autoExpand"></textarea>
                                            <br />
                                            <span></span>
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <div class="formulaire-comptences mb-32">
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
                                <div class="formulaire-champ5" :options="options" @check="onCheck" @blur="dropClose">
                                    <div class="formulaire-frame155">
                                        <div class="custom-select">
                                            <div>
                                                <div style="color: #979797" class="dropdown" @click="showDropdown"
                                                    @blur="dropClose">
                                                    <div class="overselect"></div>
                                                    Sélectionnez
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="multiselect" v-if="show">
                                    <ul>
                                        <li v-for="(option, index) in options" :key="index">
                                            <span>
                                                <input type="checkbox" :id="index" :value="option.value" v-model="selected">
                                            </span>
                                            <label :for="index">{{ option.text }}</label>
                                        </li>
                                    </ul>
                                </div>
                                <span class="formulaire-text60 CommonBodyStrong">
                                    <span>Questions aux candidats</span>
                                </span>
                            </div>
                            <!-- <div> -->
                            <div v-for="(sel, index) in selected" class="sel-value my-555" :key="index">
                                <div class="chip">
                                    <span class="chip-text">{{ sel }}</span>
                                    <span class="close-icon"> x </span>
                                </div>
                                <div class="d-flex align-items-center">
                                    <span>Réponse obligatoire</span>
                                    <div for="{{ 'switch-10' + index }}" class="gui-switch11" @click="switchCheck">
                                        <input class="switchTen" type="checkbox" role="switch" @click="switchInput"
                                            id="{{ 'switch-10' + index }}">
                                    </div>
                                </div>
                            </div>
                            <!-- </div> -->


                            <div class="formulaire-ajoutquestion mt-32">
                                <div class="formulaire-ajouterunequestion" ref="addBtn" @click="addSelect">
                                    <span class="formulaire-text62">
                                        <span>+ Ajouter une question</span>
                                    </span>
                                </div>

                                <div class="formulaire-champgrandsaisielibre1" style="display: none;" ref="addInput">
                                    <span class="formulaire-text45 CommonBody">
                                        <span>
                                            <div class="custom-select add-input">
                                                <input @keypress="addAction" class="inner-input "
                                                    placeholder="Votre question" />
                                            </div>
                                        </span>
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
                            <div class="formulaire-bouton" @click="showPrevPopup">
                                <span class="formulaire-text84"><span>Aperçu</span></span>
                            </div>
                            <div class="formulaire-bouton1" @click="showSuccessPopup">
                                <span class="formulaire-text86"><span>Sauvegarder</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>



    <PrevDialogue v-if="showPrev" :title="prevTitle" :description="prevDescription" :onClose="handlePrevClose" />
</template>

<script>
import Profile from "@/components/nav/Profile.vue";
import SubMenu from "@/components/nav/SubMenu.vue";
import CustomDialogue from "@/components/popups/CustomDialogue.vue";
import PrevDialogue from "@/components/popups/PrevDialogue.vue";
import Chip from "@/components/inputs/Chip";
import ExpandableDialogue from '../../components/popups/ExpandableDialogue.vue'

import { mapMutations } from 'vuex';
export default {
    name: "PostJob",
    components: {
        Profile,
        SubMenu,
        CustomDialogue,
        Chip,
        PrevDialogue,
        ExpandableDialogue
    },
    data() {
        return {
            scopeInformation: "information",
            titleInformation: "7 crédits disponibles.",
            descriptionInformation: "<strong>Pour rappel :</strong> les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
            scopeWarning: "warning",
            titleWarning: "1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif) ",
            descriptionWarning: "<strong>Pour rappel :</strong><br> Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. <strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
            showPrev: false,
            prevTitle: "asdfds",
            prevDescription: "SFASFASDF",
            placePlaceholderPrimary: "Mots clés",
            placePlaceholderSecondary: "Mots clés",
            showPopup: false,
            popupScope: "",
            popupTitle: "",
            popupDescription: "",
            popupOption: "",
            pairBtn1: "",
            pairBtn2: "",
            inputText: "",
            inputText1: "",
            show: false,
            selected: [],
            options: [
                {
                    text: `Combien d'années d'expérience avez-vous dans cette fonction ?`,
                    value: `Combien d'années d'expérience avez-vous dans cette fonction ?`
                },
                {
                    text: `Pourquoi êtes-vous le candidat idéal ?`,
                    value: `Pourquoi êtes-vous le candidat idéal ?`
                },
                {
                    text: `Etes-vous prêt·e à apprendre des nouvelles technologies ?`,
                    value: `Etes-vous prêt·e à apprendre des nouvelles technologies ?`
                }
            ],
            isDivActive: false,
            isImgInfo: false,
            isImgWarning: false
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
        showPrevPopup() {
            this.showPrev = true;
            this.prevScope = "success";
            this.prevTitle = "Sauvegarde réussie !";
            this.prevDescription =
                "Les informations saisies ont bien été enregistrées.";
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
            this.showPopup = false;
        },
        handlePrevClose() {
            this.showPrev = false;
        },
        autoExpand(event) {
            event.target.style.height = 'auto';
            event.target.style.height = event.target.scrollHeight + 'px';
        },
        showDropdown() {
            this.show = !this.show;
        },
        dropClose() {
            this.show = false;
        },
        onCheck(val) {
            this.selected = val;
        },
        toggleInfo() {
            this.isImgInfo = !this.isImgInfo;
            this.$refs.contentInfo.classList.toggle('alert-content');
        },
        toggleAlert() {
            this.isImgActive = !this.isImgActive;
            this.$refs.content.classList.toggle('alert-content');
        },
        toggleWarning() {
            this.isImgWarning = !this.isImgWarning;
            this.$refs.contentWarning.classList.toggle('alert-content');
        },
        addSelect(event) {
            this.$refs.addBtn.style.display = "none";
            this.$refs.addInput.style.display = "block";
        },
        addAction(event) {
            if (event.keyCode == 13) {

                console.log(this.selected)
                console.log(event.target.value)
                this.selected.push(event.target.value);
                this.$refs.addBtn.style.display = "block";
                this.$refs.addInput.style.display = "none";
                event.target.value = '';
            }
        },
        switchCheck(event) {
            console.log(event.target.children.length)
            if (event.target.children.length) {
                event.target.children[0].classList.toggle('switchAct');
            }

        },
        switchInput(event) {
            event.target.classList.toggle('switchAct');
        }
    },
};
</script>

<style scoped>
.mt-32 {
    margin-top: 32px;
}

.my-555 {
    margin-top: 5px;
}

.mb-32 {
    margin-bottom: 32px;
}

li span {
    vertical-align: middle;
}

.dropdown {
    background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAANCAYAAABLjFUnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADxSURBVHgBpVPLEYIwEN2Ez9kSzIWBm3SgHdiBYwdQgVKBlEAHlkAL3hjgQErgxg3cdcwMoATBd9ndt5mX3RdgWZbtDcO4wJ9o2zZmlJRlecfiCCvRdV3iuu6ZU2Ga5hmDhHWQKBZRwhRTFMUOQ4qNDSwAbiQ8z5OUc0U6jvPARgQLgBcHSmgwmUKe5wmGE8wLvXzqc3x8yLbtAOb9k03ThGPyQ0wIUeO6B8ZY/U2FeOr7vl/PihHIhyn/kL/2fRpcBBrgC9/IZFVjHqNP4dR5rhOzLIumk++SfNK+tnYyAv5uW855Sj5NrbcIVVX99CE/AYD0afLCoWRoAAAAAElFTkSuQmCC) no-repeat;
    background-position: right 10px center;
    background-size: 21px;
}

.multiselect {
    position: absolute;
    top: 100%;
    width: 100%;
    background: white;
    box-shadow: 0px 0px 14px 4px #0000001F;
    z-index: 100;
    padding-left: 25px;
}

.add-input {
    background: #fff;
    position: relative;
}

.add-input::before {
    content: 'Ajouter';
    position: absolute;
    right: 0;
    bottom: 0;
    color: #979797;
}

.alert-arrow {
    transform: rotate(180deg);
    cursor: pointer;
}

.hidden {
    display: none;
    transition: 0.5s;
}

.alert {
    background: linear-gradient(0deg, #E5EAF9, #E5EAF9);
    border: 1px solid #5173D7;
    width: 984px;
    padding: 25px 27px 25px 27px;
    border-radius: 10px;
    margin-bottom: 55px;
}

.alert-info {
    background: linear-gradient(0deg, #E5EAF9, #E5EAF9);
    border: 1px solid #5173D7;
}

.alert-warning {
    background: linear-gradient(0deg, #FFF0E6, #FFF0E6);
    border: 1px solid #FF6600
}

.info-img {
    margin: 0 12px;
    width: 26px;
    height: 26px;
}

.alert-handle {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.alert-handle div {
    display: flex;
    flex-direction: row;
    align-items: center;
}

.alert-handle p {
    padding: 0;
    margin: 0;
}

.alert-content {
    padding-left: 105px;
    padding-top: 12px;
    display: block;
}

.alert-content div {
    width: 32%;
}

li input {
    width: 19.5px;
    height: 19.5px;
    appearance: none;
    -webkit-appearance: none;
    border: 1px solid #000;
    outline: none;
    background-color: #fff;
    position: relative;
}

li input:checked {
    background-color: #000;
}

li input:checked:after {
    content: "\2713";
    display: block;
    color: #fff;
    font-size: 17px;
    text-align: center;
    line-height: 19.5px;
    position: absolute;
    font-weight: bold;
    top: 0px;
    left: 2px;
    vertical-align: middle;
}

.sel-value {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.gui-switch11 {
    --thumb-size: 20px;
    --thumb: hsl(0 0% 100%);
    --thumb-highlight: hsl(0 0% 0% / 25%);

    --track-size: calc(var(--thumb-size) * 2.4);
    --track-padding: 2px;

    --thumb-color: var(--thumb);
    --thumb-color-highlight: var(--thumb-highlight);
    --track-color-inactive: var(--track-inactive);


    --isLTR: 1;

    display: flex;
    align-items: center;

    margin: 6px 10px 7px 10px;
    height: 22px;
    justify-content: space-between;

    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;


}

.switchTen {
    --thumb-position: 0%;
    --thumb-transition-duration: .25s;

    padding: var(--track-padding);
    background: white;
    inline-size: var(--track-size);
    block-size: var(--thumb-size);
    border-radius: var(--track-size);

    appearance: none;
    pointer-events: none;
    touch-action: pan-y;
    border: none;
    outline-offset: 5px;
    box-sizing: content-box;

    flex-shrink: 0;
    display: grid;
    align-items: center;
    grid: [track] 1fr / [track] 1fr;

    transition: background-color .25s ease;
    border: 1px solid #B8051C;
}

.switchTen::before {
    --highlight-size: 0;
    content: "";
    cursor: pointer;
    pointer-events: auto;
    grid-area: track;
    inline-size: var(--thumb-size);
    block-size: var(--thumb-size);
    background: #B8051C;
    border: 1px soldi black;
    border-radius: 50%;
    transform: translateX(var(--thumb-position));
}

.switchAct {
    --thumb-position: calc((var(--track-size) - 100%) * var(--isLTR));
    --thumb-transition-duration: .25s;

    padding: var(--track-padding);
    background: #B8051C;
    inline-size: var(--track-size);
    block-size: var(--thumb-size);
    border-radius: var(--track-size);

    appearance: none;
    pointer-events: none;
    touch-action: pan-y;
    border: none;
    outline-offset: 5px;
    box-sizing: content-box;

    flex-shrink: 0;
    display: grid;
    align-items: center;
    grid: [track] 1fr / [track] 1fr;

    transition: background-color .25s ease;
    border: 1px solid #B8051C;
}

.switchAct::before {
    --highlight-size: 0;
    content: "";
    cursor: pointer;
    pointer-events: auto;
    grid-area: track;
    inline-size: var(--thumb-size);
    block-size: var(--thumb-size);
    background: white;
    border: 1px soldi black;
    border-radius: 50%;
    transform: translateX(var(--thumb-position));
}

/* .switchTen:checked::before {
    background: white;
} */

/* .switchTen:not(:disabled):hover::before {
        --highlight-size: .5rem;
    } */

/* .switchTen:checked {
    background: #B8051C;
    --thumb-position: calc((var(--track-size) - 100%) * var(--isLTR));
} */

/* .switchTen:indeterminate {
    --thumb-position: calc(calc(calc(var(--track-size) / 2) - calc(var(--thumb-size) / 2)) * var(--isLTR));
} */

ul {
    padding: 0;
    margin: 0;
}

li {
    list-style-type: none;
    font-size: 18px;
    font-weight: 300;
    line-height: 25px;
}

li input {
    margin-right: 10px;
    padding: 5px;
}

input,
textarea,
select {
    border: none;
    outline: none;
}

textarea {
    resize: none;
    overflow: hidden;
    min-height: 50px;
}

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
    /* min-height: 100vh; */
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
    /* gap: 32px; */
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
    cursor: pointer;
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
