<template>
  <Profile />
  <div class="mycontainer--bg mycontainer--ellipsis">

    <Header title="Formule souscrite" image="my_account" />

    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="resiliermaformule-container">
          <div class="resiliermaformule-resiliermaformule">
            <span class="resiliermaformule-text DesktopTitel3">
              <span>Mettre fin à la formule souscrite</span>
            </span>
            <div class="resiliermaformule-intro">
              <span class="resiliermaformule-text02 CommonBody">
                <span>
                  Vous avez besoin d’arrêter. Sous certaines conditions, et conformément
                  aux CGV, vous pouvez demander de résilier votre formule actuelle. 
                </span>
              </span>
            </div>
            <div class="resiliermaformule-choixprcis">
              <span class="resiliermaformule-text04 DesktopSubtitlegras">
                <span>Plus précisément, que souhaitez-vous faire ?  </span>
              </span>
              <div class="resiliermaformule-rsilier-pack-promensuel">
                <div class="resiliermaformule-check1">
                  <label class="custom-checkbox">
                    <input type="checkbox" id="">
                    <span class="checkmark"></span>
                  </label>
                  <span class="resiliermaformule-text06 CommonBodyStrong">
                    <span>Résilier ma formule PackPro (abonnement mensuel)</span>
                  </span>
                </div>
                <span class="resiliermaformule-text08">
                  <span class="resiliermaformule-text09">
                    <span>
                      Cette action sera effective à l’issue du mois d’abonnement en
                      cours.
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="resiliermaformule-text13">A noter :</span>
                  <span>
                    à l’issue de la résiliation du Pack Pro, vous aurez toujours l’accès
                    à l’historique de votre activité sur Thanks-Boss. Vous profiterez de
                    la formule gratuite Starter (7 crédits/mois), et (si vous avez
                    souscrit à Custom) de vos crédits complémentaires.
                  </span>
                </span>
              </div>
              <div class="resiliermaformule-rsilier-pack-proannuel">
                <div class="resiliermaformule-cheque2">
                  <label class="custom-checkbox">
                    <input type="checkbox" id="myCheckbox">
                    <span class="checkmark"></span>
                  </label>
                  <span class="resiliermaformule-text15 CommonBodyStrong">
                    <span>Résilier ma formule PackPro (abonnement annuel)</span>
                  </span>
                </div>
                <span class="resiliermaformule-text17">
                  <span class="resiliermaformule-text18">
                    <span>
                      Cette action sera effective à l’issue du mois d’abonnement en
                      cours. La résiliation d’un abonnement annuel entraine les frais
                      s’élevant à [...] €.Pour en savoir plus, veuillez consulter les
                      conditions de résiliation définies dans le cadre de notre page
                      CGV.
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="resiliermaformule-text22">Attention :</span>
                  <span class="resiliermaformule-text23">
                    <span>
                      vos crédits restants seront utilisables jusqu’au [XX/XX/20XX].
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="resiliermaformule-text27">A noter :</span>
                  <span>
                    à l’issue de la résiliation du Pack Pro, vous aurez toujours l’accès
                    à l’historique de votre activité sur Thanks-Boss. Vous profiterez de
                    la formule gratuite Starter (7 crédits/mois) et (si vous avez
                    souscrit à Custom) de vos crédits complémentaires.
                  </span>
                </span>
              </div>
              <div class="resiliermaformule-fermermoncompte">
                <div class="resiliermaformule-check3">
                  <label class="custom-checkbox">
                    <input type="checkbox" id="myCheckbox">
                    <span class="checkmark"></span>
                  </label>
                  <span class="resiliermaformule-text29 CommonBodyStrong">
                    <span>Fermer mon compte entreprise </span>
                  </span>
                </div>
                <span class="resiliermaformule-text31">
                  <span class="resiliermaformule-text32">
                    <span>
                      Cette action sera effective à l’issue du mois d’abonnement en
                      cours.
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="resiliermaformule-text36">
                    Attention :
                    <span v-html="raw2jwe"></span>
                  </span>
                  <span class="resiliermaformule-text37">
                    <span>
                      la fermeture du compte implique la résiliation des toutes les
                      formules auxquelles vous avez souscrites, y compris l’annulation
                      des crédits non épuisés.  Par ailleurs, vous n’aurez plus l’accès
                      à l’historique de votre activité sur Thanks-Boss : liste de
                      favoris, jobs postés, candidatures reçues.
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="resiliermaformule-text41">Conseil :</span>
                  <span>
                    avant de quitter définitivement Thanks-Boss, veillez à télécharger
                    les profils, ainsi que les factures, que vous souhaitez sauvegarder
                    en local.
                  </span>
                </span>
              </div>
              <div class="resiliermaformule-lu-cvg">
                <label class="custom-checkbox">
                  <input type="checkbox" id="myCheckbox">
                  <span class="checkmark"></span>
                </label>
                <span class="resiliermaformule-text43 CommonBody">
                  <span>J’ai lu et accepte les Conditions générales de vente.</span>
                </span>
              </div>
              <div class="resiliermaformule-cta">
                <div class="resiliermaformule-annuler" @click="openCancelPopup">
                  <span class="resiliermaformule-text45"><span>Annuler</span></span>
                </div>
                <div class="resiliermaformule-valider" @click="openConfirmPopup">
                  <span class="resiliermaformule-text47"><span>Valider</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <CustomDialogue
  v-if="showPopup"
  :scope="scope"
  :title="popupTitle"
  :description="popupDescription"
  :option="option"
  :pairBtn1="pairBtn1"
  :pairBtn2="pairBtn2"
  :btnReverse="btnReverse"
  :onClose="handlePopupClose"
  @onAction="handlePopupAction" />
</template>


<script>
import { mapMutations } from 'vuex';
import Profile from '@/components/nav/Profile.vue';
import SubMenu from '@/components/nav/SubMenu.vue';
import CustomDialogue from '@/components/popups/CustomDialogue.vue';
import Header from "@/layout/Header.vue";

export default {
  name: 'Terminate',
  components: {
    Profile,
    SubMenu,
    CustomDialogue,
    Header,
  },
  data() {
    return {
      showPopup: false,
      scope: '',
      popupTitle: '',
      popupDescription: '',
      option: '',
    }
  },
  methods: {
    ...mapMutations(['setActiveBreadcrumb']),
    openCancelPopup() {
      this.showPopup = true,
        this.scope = 'warning';
      this.popupTitle = "Etes-vous sûr de vouloir résilier votre formule..."
      this.popupDescription = "...et annuler les crédits y inclus ?<br><div style='margin-top: 15px'>Attention, cette action est définitive.<div>"
      this.option = 'pair'
      this.pairBtn1 = "Non"
      this.pairBtn2 = "Oui"
    },
    openConfirmPopup() {
      this.showPopup = true;
      this.scope = 'warning';
      this.popupTitle = "Etes-vous sûr de vouloir fermer votre compte Thanks-Boss...";
      this.popupDescription = "...et résilier toutes les formules auxquelles vous avez souscrites ?<div style='margin-top: 15px'>Attention, cette action est définitive.<div>";
      this.option = 'pair';
      this.pairBtn1 = "Non";
      this.pairBtn2 = "Oui";
      this.confirmAction = 'terminateAccount'; // Add a flag or identifier
    },
    handlePopupAction() {
    if (this.confirmAction === 'terminateAccount') {
      this.$router.push('/terminateone'); 
    }
  },
    handlePopupClose() {
      // Handle popup close
      console.log("Popup closed");
      this.showPopup = false;
    },
  },
  created() {
    this.setActiveBreadcrumb('Formule souscrite');
  },
}

</script>


<style scoped>
.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 1140px;
}


.resiliermaformule-container {
  width: 100%;
  display: flex;
  overflow: auto;
  min-height: 100vh;
  align-items: center;
  flex-direction: column;
  margin-bottom: 110px;
}

.resiliermaformule-resiliermaformule {
  gap: 32px;
  width: 982px;
  height: auto;
  display: flex;
  padding: 35px 27px;
  box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.resiliermaformule-text {
  color: rgba(0, 0, 0, 1);
  width: 621px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.resiliermaformule-intro {
  gap: 10px;
  display: flex;
  padding: 0 0 0 25px;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.resiliermaformule-text02 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.resiliermaformule-choixprcis {
  gap: 32px;
  width: 928px;
  display: flex;
  padding: 27px;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 10px;
  flex-direction: column;
  justify-content: center;
  background-color: var(--dl-color-gray-light);
}

.resiliermaformule-text04 {
  color: rgba(0, 0, 0, 1);
  width: 874px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.resiliermaformule-rsilier-pack-promensuel {
  gap: 15px;
  display: flex;
  padding: 0 0 32px;
  align-self: stretch;
  align-items: flex-start;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  flex-direction: column;
}

.resiliermaformule-check1 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.resiliermaformule-checkbox {
  width: 26px;
  height: 26px;
}

.resiliermaformule-text06 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.resiliermaformule-text08 {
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

.resiliermaformule-text09 {
  font-weight: 300;
}

.resiliermaformule-text13 {
  font-weight: 600;
}

.resiliermaformule-rsilier-pack-proannuel {
  gap: 15px;
  display: flex;
  padding: 0 0 32px;
  align-self: stretch;
  align-items: flex-start;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  flex-direction: column;
}

.resiliermaformule-cheque2 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.resiliermaformule-checkbox1 {
  width: 26px;
  height: 26px;
}

.resiliermaformule-text15 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.resiliermaformule-text17 {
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

.resiliermaformule-text18 {
  font-weight: 300;
}

.resiliermaformule-text22 {
  font-weight: 600;
}

.resiliermaformule-text23 {
  font-weight: 300;
}

.resiliermaformule-text27 {
  font-weight: 600;
}

.resiliermaformule-fermermoncompte {
  gap: 15px;
  display: flex;
  padding: 0 0 32px;
  align-self: stretch;
  align-items: flex-start;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  flex-direction: column;
}

.resiliermaformule-check3 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.resiliermaformule-checkbox2 {
  width: 26px;
  height: 26px;
}

.resiliermaformule-text29 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.resiliermaformule-text31 {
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

.resiliermaformule-text32 {
  font-weight: 300;
}

.resiliermaformule-text36 {
  font-weight: 600;
}

.resiliermaformule-text37 {
  font-weight: 300;
}

.resiliermaformule-text41 {
  font-weight: 600;
}

.resiliermaformule-lu-cvg {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.resiliermaformule-checkbox3 {
  width: 26px;
  height: 26px;
}

.resiliermaformule-text43 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: right;
  line-height: 140.9999966621399%;
}

.resiliermaformule-cta {
  gap: 45px;
  width: 874px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.resiliermaformule-annuler {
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

.resiliermaformule-text45 {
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

.resiliermaformule-valider {
  gap: 10px;
  display: flex;
  padding: 8px 25px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.resiliermaformule-text47 {
  color: rgba(255, 255, 255, 1);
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
</style>
