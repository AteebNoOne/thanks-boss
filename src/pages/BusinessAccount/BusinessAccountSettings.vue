<template>
  <Profile />
  <Header title="Compte entreprise" image="my_account" />
  <div class="mycontainer--bg mycontainer--ellipsis">

    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="coordonnes-profil-container">
          <div class="coordonnes-profil-coordonnes-profil">
            <div class="coordonnes-profil-mescoordonnees">
              <span class="coordonnes-profil-text DesktopSubtitlegras">
                <span>Coordonnées</span>
              </span>
              <div class="coordonnes-profil-infosprincipales">
                <div class="coordonnes-profil-nomn-siret">
                  <div class="coordonnes-profil-champsaisielibell">
                    <span class="coordonnes-profil-text02 CommonBodyStrong">
                      <span>Nom d’entreprise *</span>
                    </span>
                  </div>
                  <div class="coordonnes-profil-champsaisielibell1">
                    <div class="coordonnes-profil-champgrand">
                      <input class="inner-input" placeholder="552 178 639 00132">
                    </div>
                    <span class="coordonnes-profil-text06 CommonBodyStrong">
                      <span>N° SIRET *</span>
                    </span>
                  </div>
                </div>
                <div class="coordonnes-profil-coordonnes">
                  <div class="coordonnes-profil-champsaisielibell2">
                    <div class="coordonnes-profil-champgrand1">
                      <input class="inner-input" placeholder="7 rue des Fleurs, 37000 Tours">
                    </div>
                    <span class="coordonnes-profil-text10 CommonBodyStrong">
                      <span>Adresse *</span>
                    </span>
                    <div class="coordonnes-profil-champgrand2">
                      <input class="inner-input" placeholder="">
                    </div>
                  </div>
                  <div class="coordonnes-profil-champslectionlibell">
                    <div class="coordonnes-profil-champ">
                      <div class="custom-select">
                        <select class="sélectionnez">
                          <option class="select-option">Sélectionnez</option>
                          <option class="custom-option" value="">1</option>
                          <option class="custom-option" value="">2</option>
                        </select>
                      </div>
                    </div>
                    <span class="coordonnes-profil-text15 CommonBodyStrong">
                      <span>Pays *</span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="coordonnes-profil-prsencesurinternet">
                <div class="coordonnes-profil-intertitre">
                  <span class="coordonnes-profil-text17 CommonBodyStrong">
                    <span>Présence sur internet</span>
                  </span>
                </div>
                <div class="coordonnes-profil-les-url">
                  <div class="coordonnes-profil-site-ln">
                    <div class="coordonnes-profil-champgrand3">
                      <div class="coordonnes-profil-saisie04">
                        <span class="coordonnes-profil-text19 CommonBodyStrong">
                          <span>Site internet *</span>
                        </span>
                      </div>
                      <input class="inner-input" placeholder="https://">
                    </div>
                    <div class="coordonnes-profil-champgrand4">
                      <div class="coordonnes-profil-saisie05">
                        <span class="coordonnes-profil-text23 CommonBodyStrong">
                          <span>LinkedIn</span>
                        </span>
                      </div>
                      <input class="inner-input" placeholder="https://linkedin.com/in/moi">
                    </div>
                  </div>
                  <div class="coordonnes-profil-autres">
                    <div class="coordonnes-profil-champgrand5">
                      <div class="coordonnes-profil-saisie06">
                        <span class="coordonnes-profil-text27 CommonBodyStrong">
                          <span>Autre</span>
                        </span>
                      </div>
                      <input class="inner-input" placeholder="https://">
                    </div>
                    <div class="coordonnes-profil-ajouter">
                      <button class="coordonnes-profil-button">
                        <span class="coordonnes-profil-text31">
                          <span>Ajouter un URL</span>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="coordonnes-profil-profileentreprise">
              <span class="coordonnes-profil-text33 DesktopSubtitlegras">
                <span>Profil entreprise</span>
              </span>
              <div class="coordonnes-profil-infosprincipales1">
                <div class="coordonnes-profil-secteur-fonde">
                  <div class="coordonnes-profil-secteur">
                    <div class="coordonnes-profil-champ1">
                      <div class="custom-select">
                        <select class="sélectionnez">
                          <option class="select-option">Sélectionnez</option>
                          <option class="custom-option" value="">1</option>
                          <option class="custom-option" value="">2</option>
                        </select>
                      </div>
                    </div>
                    <span class="coordonnes-profil-text37 CommonBodyStrong">
                      <span>Secteur *</span>
                    </span>
                  </div>
                  <div class="coordonnes-profil-fondeen">
                    <div class="coordonnes-profil-champ2">
                      <div class="custom-select">
                        <select class="sélectionnez">
                          <option class="select-option">Sélectionnez</option>
                          <option class="custom-option" value="">1</option>
                          <option class="custom-option" value="">2</option>
                        </select>
                      </div>
                    </div>
                    <span class="coordonnes-profil-text41 CommonBodyStrong">
                      <span>Fondée en *</span>
                    </span>
                  </div>
                </div>
                <div class="coordonnes-profil-taille">
                  <div class="coordonnes-profil-taille1">
                    <div class="coordonnes-profil-champ3">
                      <div class="custom-select">
                        <select class="sélectionnez">
                          <option class="select-option">Sélectionnez</option>
                          <option class="custom-option" value="">1</option>
                          <option class="custom-option" value="">2</option>
                        </select>
                      </div>
                    </div>
                    <span class="coordonnes-profil-text45 CommonBodyStrong">
                      <span>Taille *</span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="coordonnes-profil-aproposdenous">
                <div class="coordonnes-profil-libell">
                  <span class="coordonnes-profil-text47 CommonBodyStrong">
                    <span>A propos de nous *</span>
                  </span>
                  <div class="coordonnes-profil-info">
                    <img src="@/assets/Info.png" alt="InfoI2867" class="coordonnes-profil-info1" />
                  </div>
                </div>
                <div class="coordonnes-profil-champgrandsaisielibre">
                  <span class="coordonnes-profil-text49 CommonBody">
                    <span>
                      <input class="inner-input" placeholder="800 caractères">
                      <br />
                      <span></span>
                    </span>
                  </span>
                </div>
              </div>
              <div class="coordonnes-profil-pourquoinousrejoindre">
                <div class="coordonnes-profil-libell1">
                  <span class="coordonnes-profil-text54 CommonBodyStrong">
                    <span>Pourquoi nous rejoindre *</span>
                  </span>
                  <div class="coordonnes-profil-info2">
                    <img src="@/assets/Info.png" alt="InfoI2867" class="coordonnes-profil-info3" />
                  </div>
                </div>
                <div class="coordonnes-profil-champgrandsaisielibre1">
                  <span class="coordonnes-profil-text56 CommonBody">
                    <span>
                      <input class="inner-input" placeholder="800 caractères">
                      <br />
                      <span></span>
                    </span>
                  </span>
                </div>
              </div>
              <div class="coordonnes-profil-valeurs">
                <div class="coordonnes-profil-champextensible2">
                  <Chip :placeholder="placePlaceholder" :index="'recharche'" @chip-added="updatePlaceholder('location')"
                    @no-chips="resetPlaceholder('location')" />
                </div>
                <div class="coordonnes-profil-libell2">
                  <span class="coordonnes-profil-text63 CommonBodyStrong">
                    <span>Valeurs</span>
                  </span>
                </div>
              </div>
              <div class="coordonnes-profil-avantages">
                <div class="coordonnes-profil-champextensible21">
                  <Chip :placeholder="placePlaceholderA" :index="'recharcheA'" @chip-added="updatePlaceholderA('location')"
                    @no-chips="resetPlaceholderA('location')" />
                </div>
                <div class="coordonnes-profil-libell3">
                  <span class="coordonnes-profil-text67 CommonBodyStrong">
                    <span>Avantages</span>
                  </span>
                  <div class="coordonnes-profil-lightbulboutlinemoyen">
                    <div class="coordonnes-profil-group1">
                      <div class="coordonnes-profil-group2">
                        <div class="coordonnes-profil-group3">
                          <img src="@/assets/Lightbulb.png" alt="VectorI2853" class="" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="coordonnes-profil-processusderecrutement">
                <div class="coordonnes-profil-libell4">
                  <span class="coordonnes-profil-text69 CommonBodyStrong">
                    <span>
                      Processus de recrutement
                    </span>
                  </span>
                </div>
                <textarea class="coordonnes-profil-champgrandsaisielibre2 textarea" style="height: 99px" placeholder="      •	Etape 1 
      •	Etape 2
      •	..."></textarea>
              </div>
            </div>
            <div class="coordonnes-profil-sauvegarder">
              <div class="coordonnes-profil-bouton">
                <span class="coordonnes-profil-text78"><span>Sauvegarder</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <CustomDialogue v-if="showPopup" :scope="popupScope" :title="popupTitle" :description="popupDescription"
    :option="popupOption" :singleButtonText="singleButtonText" :pairBtn1="pairBtn1" :pairBtn2="pairBtn2"
    :checkBoxDescription="popupCheckBoxDescription" :onClose="handlePopupClose" @onAction="handlePopupAction" />
  <!-- <button @click="showInformationPopup">Show Information Popup</button>
      <button @click="showSuccessPopup">Show Information Popup</button> -->
</template>
  
  
<script>
import { mapMutations } from 'vuex';
import Profile from '@/components/nav/Profile.vue';
import SubMenu from '@/components/nav/SubMenu.vue';
import CustomDialogue from '@/components/popups/CustomDialogue.vue';
import Chip from "@/components/inputs/Chip";
import Header from "@/layout/Header.vue";

export default {
  name: 'BusinessAccountSettings',
  components: {
    Profile,
    SubMenu,
    CustomDialogue,
    Chip,
    Header
  },
  data() {
    return {
      placePlaceholderA: "Mots clés",
      placePlaceholder: "Mots clés",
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
        this.placePlaceholder = "Mots clés";
      }
    },
    updatePlaceholderA(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Ajouter";
      } else {
        this.placePlaceholderA = "Ajouter";
      }
    },
    resetPlaceholderA(val) {
      if (val === "keywords") {
        this.keywordPlaceholder = "Mots clés";
      } else {
        this.placePlaceholderA = "Mots clés";
      }
    },

    ...mapMutations(['setActiveBreadcrumb']),
    showInformationPopup() {
      this.showPopup = true;
      this.popupScope = "information";
      this.popupTitle = "A noter";
      this.popupDescription = "Les informations saisies dans ce champ seront intégrées au sein de vos offres d'emplois.";
    },
    showSuccessPopup() {
      this.showPopup = true;
      this.popupScope = "success";
      this.popupTitle = "Sauvegarde réussie !";
      this.popupDescription = "Les informations saisies ont bien été enregistrées.";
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
    // this.setActiveBreadcrumb('Compte entreprise');
  },
}

</script>
  
  
<style scoped>
.input-box-no-border {
  border: none;
}
.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");

}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 1304px;
}

.coordonnes-profil-container {
  width: 100%;
  display: flex;
  overflow: auto;
  min-height: 100vh;
  align-items: center;
  flex-direction: column;
  margin-bottom: 122px;
}

.coordonnes-profil-coordonnes-profil {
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

.coordonnes-profil-mescoordonnees {
  gap: 32px;
  display: flex;
  align-items: flex-start;
  border-radius: 10px;
  flex-direction: column;
}

.coordonnes-profil-text {
  color: rgba(0, 0, 0, 1);
  width: 248px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.coordonnes-profil-infosprincipales {
  gap: 25px;
  width: 927px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-nomn-siret {
  gap: 25px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-champsaisielibell {
  width: 451px;
  height: 82px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
}

.coordonnes-profil-text02 {
  left: 20px;
  color: rgba(0, 0, 0, 1);
  width: 358px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-champsaisielibell1 {
  width: 451px;
  height: 82px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
}

.coordonnes-profil-champgrand {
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

.coordonnes-profil-saisie {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text04 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-text06 {
  left: 20px;
  color: rgba(0, 0, 0, 1);
  width: 358px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-coordonnes {
  gap: 25px;
  width: 451px;
  display: flex;
  flex-grow: 1;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.coordonnes-profil-champsaisielibell2 {
  width: 451px;
  height: 82px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
}

.coordonnes-profil-champgrand1 {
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

.coordonnes-profil-saisie01 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text08 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-text10 {
  left: 20px;
  color: rgba(0, 0, 0, 1);
  width: 358px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-champgrand2 {
  gap: 10px;
  left: -477px;
  width: 451px;
  bottom: 0px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 0;
  padding-left: 12px 20px;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.coordonnes-profil-saisie02 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text12 {
  color: #ffffff;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-champslectionlibell {
  width: 451px;
  height: 83px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
}

.coordonnes-profil-champ {
  gap: 10px;
  top: 33.4754638671875px;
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

.coordonnes-profil-frame15 {
  gap: 150px;
  display: flex;
  align-self: stretch;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.coordonnes-profil-saisie03 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text13 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-polygon1 {
  width: 21px;
  height: 16px;
}

.coordonnes-profil-text15 {
  top: 0.18179090321063995px;
  left: 19.5029296875px;
  color: rgba(0, 0, 0, 1);
  width: 338px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-prsencesurinternet {
  gap: 11px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-intertitre {
  gap: 10px;
  display: flex;
  padding: 0 0 0 20px;
  align-items: flex-start;
}

.coordonnes-profil-text17 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-les-url {
  gap: 25px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-site-ln {
  gap: 25px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-champgrand3 {
  gap: 10px;
  width: 451px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-radius: 5px;

  background-color: rgba(255, 255, 255, 1);
}

.coordonnes-profil-saisie04 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text19 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-text21 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-champgrand4 {
  gap: 10px;
  width: 451px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-radius: 5px;
  background-color: rgba(255, 255, 255, 1);
}

.coordonnes-profil-saisie05 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text23 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-text25 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-autres {
  gap: 25px;
  height: 123px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.coordonnes-profil-champgrand5 {
  gap: 10px;
  width: 451px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-radius: 5px;
  background-color: rgba(255, 255, 255, 1);
}

.coordonnes-profil-saisie06 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text27 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-text29 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-ajouter {
  gap: 10px;
  height: 41px;
  display: flex;
  align-self: stretch;
  align-items: flex-end;
  flex-shrink: 0;
  flex-direction: column;
}

.coordonnes-profil-button {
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

.coordonnes-profil-text31 {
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

.coordonnes-profil-profileentreprise {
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

.coordonnes-profil-text33 {
  color: rgba(0, 0, 0, 1);
  width: 248px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.coordonnes-profil-infosprincipales1 {
  gap: 25px;
  width: 927px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-secteur-fonde {
  gap: 25px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-secteur {
  width: 450.5px;
  height: 83px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-champ1 {
  gap: 10px;
  top: 33.4754638671875px;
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

.coordonnes-profil-frame151 {
  gap: 150px;
  display: flex;
  align-self: stretch;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.coordonnes-profil-saisie07 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text35 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-polygon11 {
  width: 21px;
  height: 16px;
}

.coordonnes-profil-text37 {
  top: 0.18179090321063995px;
  left: 19.5029296875px;
  color: rgba(0, 0, 0, 1);
  width: 338px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-fondeen {
  width: 450.5px;
  height: 83px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-champ2 {
  gap: 10px;
  top: 33.4754638671875px;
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

.coordonnes-profil-frame152 {
  gap: 150px;
  display: flex;
  align-self: stretch;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.coordonnes-profil-saisie08 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text39 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-polygon12 {
  width: 21px;
  height: 16px;
}

.coordonnes-profil-text41 {
  top: 0.18179090321063995px;
  left: 19.5029296875px;
  color: rgba(0, 0, 0, 1);
  width: 338px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-taille {
  gap: 25px;
  width: 451.5px;
  display: flex;
  flex-grow: 1;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.coordonnes-profil-taille1 {
  width: 450.5px;
  height: 83px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-champ3 {
  gap: 10px;
  top: 33.4754638671875px;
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

.coordonnes-profil-frame153 {
  gap: 150px;
  display: flex;
  align-self: stretch;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.coordonnes-profil-saisie09 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.coordonnes-profil-text43 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-polygon13 {
  width: 21px;
  height: 16px;
}

.coordonnes-profil-text45 {
  top: 0.18179090321063995px;
  left: 19.5029296875px;
  color: rgba(0, 0, 0, 1);
  width: 338px;
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-aproposdenous {
  gap: 11px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-libell {
  gap: 10px;
  display: flex;
  padding: 0 0 0 20px;
  align-items: flex-start;
}

.coordonnes-profil-text47 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-info {
  width: 26px;
  height: 26px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-info1 {
  top: 0px;
  left: 26px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.coordonnes-profil-champgrandsaisielibre {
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

.coordonnes-profil-text49 {
  color: var(--dl-color-gray-dark);
  width: 886px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-pourquoinousrejoindre {
  gap: 11px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-libell1 {
  gap: 10px;
  display: flex;
  padding: 0 0 0 20px;
  align-items: flex-start;
}

.coordonnes-profil-text54 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-info2 {
  width: 26px;
  height: 26px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-info3 {
  top: 0px;
  left: 26px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.coordonnes-profil-champgrandsaisielibre1 {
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

.coordonnes-profil-text56 {
  color: var(--dl-color-gray-dark);
  width: 886px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-valeurs {
  gap: 8px;
  width: 927px;
  height: 82px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-champextensible2 {
  gap: 10px;
  top: 33px;
  left: 0px;
  width: 927px;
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

.coordonnes-profil-motscls1 {
  gap: 8px;
  display: flex;
  align-items: center;
}

.coordonnes-profil-text61 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.coordonnes-profil-libell2 {
  gap: 8px;
  top: 0px;
  left: 19.5px;
  width: 61px;
  display: flex;
  position: absolute;
  align-items: flex-start;
}

.coordonnes-profil-text63 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-avantages {
  gap: 8px;
  width: 927px;
  height: 82px;
  display: flex;
  position: relative;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.coordonnes-profil-champextensible21 {
  gap: 10px;
  top: 33px;
  left: 0px;
  width: 927px;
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

.coordonnes-profil-motscls11 {
  gap: 8px;
  display: flex;
  align-items: center;
}

.coordonnes-profil-text65 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.coordonnes-profil-libell3 {
  gap: 8px;
  top: 0px;
  left: 19.5px;
  width: 121px;
  display: flex;
  position: absolute;
  align-items: flex-start;
}

.coordonnes-profil-text67 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-lightbulboutlinemoyen {
  width: 26px;
  height: 26px;
  display: flex;
  overflow: hidden;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 20px;
  background-color: var(--dl-color-gray-light);
}

.coordonnes-profil-group {
  top: 0px;
  left: 0px;
  width: 26px;
  height: 26px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.coordonnes-profil-vector {
  top: 0px;
  left: 0px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.coordonnes-profil-group1 {
  top: 2.166663885116577px;
  left: 5.416482448577881px;
  width: 15.166666030883789px;
  height: 21.66666603088379px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.coordonnes-profil-group2 {
  top: 0px;
  left: 0px;
  width: 15.166666030883789px;
  height: 21.66666603088379px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.coordonnes-profil-group3 {
  top: 0px;
  left: 0px;
  width: 15.166666030883789px;
  height: 21.66666603088379px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.coordonnes-profil-vector1 {
  top: 0px;
  left: 0px;
  width: 15px;
  height: 22px;
  position: absolute;
}

.coordonnes-profil-processusderecrutement {
  gap: 11px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.coordonnes-profil-libell4 {
  gap: 10px;
  display: flex;
  padding: 0 0 0 20px;
  align-items: flex-start;
}

.coordonnes-profil-text69 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-champgrandsaisielibre2 {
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

.coordonnes-profil-text71 {
  color: var(--dl-color-gray-dark);
  width: 886px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.coordonnes-profil-sauvegarder {
  gap: 10px;
  width: 926px;
  display: flex;
  align-items: flex-end;
  flex-shrink: 0;
  flex-direction: column;
}

.coordonnes-profil-bouton {
  gap: 10px;
  display: flex;
  padding: 7px 25px 8px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.coordonnes-profil-text78 {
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
  