<template>
  <Profile />
  <div class="mycontainer--bg mycontainer--ellipsis">

    <Header title="Formule souscrite" image="my_account" />

    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="gererlaformule-container">
          <div class="gererlaformule-gererlaformule">
            <span class="gererlaformule-text DesktopTitel3">
              <span>Gérer la formule</span>
            </span>
            <div class="gererlaformule-actionsdisponibles">
              <span class="gererlaformule-text02 DesktopSubtitlefin">
                <span>Actions disponibles :</span>
              </span>
            </div>
            <div class="gererlaformule-paramtrerlaformule">
              <span class="gererlaformule-text04 DesktopSubtitlegras">
                <span>Paramétrer la formule Custom</span>
              </span>
              <span class="gererlaformule-text06 CommonBody">
                <span>
                  A chaque moment, vous pouvez ajuster les paramètres de votre formule.
                  N’hésitez pas à augmenter le nombre de crédits selon vos besoins.
                </span>
              </span>
              <div class="gererlaformule-cta">
                <div class="gererlaformule-bouton">
                  <span class="gererlaformule-text08">
                    <span>Modifier la formule</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="gererlaformule-paramtrerlaformule1">
              <span class="gererlaformule-text10 DesktopSubtitlegras">
                <span>Basculer vers le forfait Pack Pro annuel</span>
              </span>
              <span class="gererlaformule-text12">
                <span class="gererlaformule-text13">
                  Vous êtes abonné au Pack Pro mensuel.
                </span>
                <span class="gererlaformule-text14">
                  <span class="u-colour-purple">
                    Vous souhaitez passer au forfait annuel, afin de bénéficier de 10% de réduction</span>.
                  <br />
                  <span></span>
                </span>
                <span class="gererlaformule-text18">A noter :</span>
                <span>
                  si dans les prochains pas vous validez l’option “abonnement annuel”, cette action sera effective à
                  l’issu du mois d’abonnement en cours.
                </span>
              </span>
              <div class="gererlaformule-cta1">
                <div class="gererlaformule-bouton1">
                  <span class="gererlaformule-text20">
                    <span>Passer au forfait annuel</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="gererlaformule-consulterlhistoriquedefacturation">
              <span class="gererlaformule-text22 DesktopSubtitlegras">
                <span>Consulter l’historique de facturation</span>
              </span>
              <span class="gererlaformule-text24 CommonBody">
                <span>
                  Vous pouvez consulter et imprimer les factures enregistrées sur votre
                  compte.
                </span>
              </span>
              <div class="gererlaformule-cta2">
                <div class="gererlaformule-bouton2">
                  <span class="gererlaformule-text26">
                    <span>Historique de facturation</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="gererlaformule-rsilier">
              <span class="gererlaformule-text28 DesktopSubtitlegras">
                <span>Mettre fin à la formule souscrite</span>
              </span>
              <span class="gererlaformule-text30">
                <span class="gererlaformule-text31">
                  Vous avez besoin d’arrêter. Sous certaines conditions, et conformément
                  aux
                  <span v-html="raw47jl"></span>
                </span>
                <span class="gererlaformule-text32">CGV</span>
                <span>
                  , vous pouvez demander de résilier votre formule actuelle.
                  <span v-html="rawb6wi"></span>
                </span>
              </span>
              <div class="gererlaformule-cta3">
                <div class="gererlaformule-bouton3">
                  <span class="gererlaformule-text34">
                    <span>Annuler la formule</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { mapMutations } from 'vuex';
import Profile from '@/components/nav/Profile.vue';
import SubMenu from '@/components/nav/SubMenu.vue';
import Header from "@/layout/Header.vue";

export default {
  name: 'FormuleDoubleManage',
  components: {
    Profile,
    SubMenu,
    Header
  },
  methods: {
    ...mapMutations(['setActiveBreadcrumb']),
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
  background-position: 0px 282px, 1246px 1296px;
}

.gererlaformule-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
  margin-bottom: 110px;
}

.gererlaformule-gererlaformule {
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

.gererlaformule-text {
  color: rgba(0, 0, 0, 1);
  width: 621px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.gererlaformule-actionsdisponibles {
  gap: 10px;
  display: flex;
  padding: 0 0 0 25px;
  align-items: flex-start;
}

.gererlaformule-text02 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.gererlaformule-paramtrerlaformule {
  gap: 15px;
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

.gererlaformule-text04 {
  color: rgba(0, 0, 0, 1);
  width: 874px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.gererlaformule-text06 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.gererlaformule-cta {
  gap: 10px;
  width: 874px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.gererlaformule-bouton {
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

.gererlaformule-text08 {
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

.gererlaformule-paramtrerlaformule1 {
  gap: 15px;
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

.gererlaformule-text10 {
  color: rgba(0, 0, 0, 1);
  width: 874px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.gererlaformule-text12 {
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

.gererlaformule-text13 {
  color: rgba(0, 0, 0, 1);
}

.gererlaformule-text14 {
  color: var(--dl-color-feedback-information);
  font-weight: 300;
}

.gererlaformule-text18 {
  font-weight: 600;
}

.gererlaformule-cta1 {
  gap: 10px;
  width: 874px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.gererlaformule-bouton1 {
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

.gererlaformule-text20 {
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

.gererlaformule-consulterlhistoriquedefacturation {
  gap: 15px;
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

.gererlaformule-text22 {
  color: rgba(0, 0, 0, 1);
  width: 874px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.gererlaformule-text24 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.gererlaformule-cta2 {
  gap: 10px;
  width: 874px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.gererlaformule-bouton2 {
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

.gererlaformule-text26 {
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

.gererlaformule-rsilier {
  gap: 15px;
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

.gererlaformule-text28 {
  color: rgba(0, 0, 0, 1);
  width: 874px;
  height: auto;
  text-align: left;
  line-height: normal;
}

.gererlaformule-text30 {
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

.gererlaformule-text31 {
  text-decoration: NONE;
}

.gererlaformule-text32 {
  text-decoration: UNDERLINE;
}

.gererlaformule-cta3 {
  gap: 10px;
  width: 874px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.gererlaformule-bouton3 {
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

.gererlaformule-text34 {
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
}</style>
