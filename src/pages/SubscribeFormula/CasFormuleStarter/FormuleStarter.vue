<template>
  <Profile />
  <Header title="Formule souscrite" image="my_account" />
  <div class="mycontainer--bg mycontainer--ellipsis">
    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="formule-container">
          <div class="formule-formule">
            <div class="formule-starter">
              <span class="formule-text DesktopTitel3"><span>Starter</span></span>
              <div class="formule-rsum">
                <div class="formule-caractristiques">
                  <div class="formule-caractristiques1">
                    <span class="formule-text02 MobileSubtitlegras">
                      <span>
                        Caractéristiques générales
                        <span v-html="rawvn26"></span>
                      </span>
                    </span>
                  </div>
                  <div class="formule-nombrecrditsparmois">
                    <span class="formule-text04 CommonBodyStrong">
                      <span>Nombre de crédits :</span>
                    </span>
                    <span class="formule-text06 CommonBody">
                      <span>
                        7 / mois
                      </span>
                    </span>
                  </div>
                  <div class="formule-duredesouscription">
                    <span class="formule-text08 CommonBodyStrong">
                      <span>Durée de souscription :</span>
                    </span>
                    <span class="formule-text10 CommonBody"><span>illimité</span></span>
                  </div>
                  <div class="formule-cout">
                    <span class="formule-text12 CommonBodyStrong">
                      <span>Coût :</span>
                    </span>
                    <span class="formule-text14 CommonBody">
                      <span>offre gratuite 0 €</span>
                    </span>
                  </div>
                </div>
                <div class="formule-etatdevotreformule">
                  <div class="formule-etatdevotreformule1">
                    <span class="formule-text16 MobileSubtitlegras">
                      <span>Etat de votre formule</span>
                    </span>
                  </div>
                  <div class="formule-nombredecrditsrestants">
                    <span class="formule-text18 CommonBodyStrong">
                      <span>
                        Nombre de crédits restants :
                        <span v-html="raw8c99"></span>
                      </span>
                    </span>
                    <span class="formule-text20 CommonBody">5</span>
                  </div>
                  <div class="formule-rinitialis">
                    <span class="formule-text21">
                      <span class="formule-text22">
                        Réinitialisés
                      </span>
                      <span class="formule-text23">(à 7 crédits)</span>
                      <span>:</span>
                    </span>
                    <span class="formule-text25 CommonBody">
                      <span>JJ/MM/AAAA</span>
                    </span>
                  </div>
                  <div class="formule-prochainpayement">
                    <span class="formule-text27 CommonBodyStrong">
                      <span>Prochain payement :</span>
                    </span>
                    <span class="formule-text29 CommonBody">-</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="formule-utilisationcrdits">
              <span class="formule-text30 CommonBodyGrandGras">
                <span>Utilisation des crédits</span>
              </span>
              <div class="formule-frame58">
                <div class="formule-info">
                  <img src="@/assets/Info.png" alt="InfoI4149" class="formule-info1" />
                </div>
                <div class="formule-saisie">
                  <span class="formule-text32">
                    <span class="formule-text33">
                      Les crédits vous permettent de visualiser les profils en mode
                      nominatif
                    </span>
                    <span class="formule-text34">
                      <span>
                        (vous avez alors l’accès aux données personnelles des candidats
                        : nom, données de contact). Une consultation “nominative” d’un
                        profil identifié lors d’une recherche = 5 crédits ; Celle d’un
                        profil ayant postulé à votre annonce = 2 crédits.
                        <span v-html="raw8c45"></span>
                      </span>
                      <br />
                      <span></span>
                    </span>
                    <span class="formule-text38">
                      A noter :
                      <span v-html="rawxxm9"></span>
                    </span>
                    <span class="formule-text39">
                      <span>
                        les crédits non-utilisés ne sont pas reportés d’un mois à
                        l’autre (à l’exception de la formule Custom qui prévoit une
                        gestion souple des crédits).
                      </span>
                      <br />
                      <span></span>
                    </span>
                    <span class="formule-text43">
                      Pour augmenter le nombre de crédits à votre disposition :
                    </span>
                    <span>
                      upgradez à la formule Pack Pro, sinon ajouter le nombre de crédits
                      voulu via la formule Custom.
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div class="formule-grerlaformule">
              <div class="formule-bouton">
                <span class="formule-text45"><a href="/FormuleStarterManage" class="u-colour-white u-no-underline">Gérer
                    la formule</a></span>
              </div>
            </div>
            <div class="formule-inclus">
              <div class="formule-dtails">
                <div class="formule-listedesavantages">
                  <div class="formule-forfaitjobs">
                    <span class="formule-text47 DesktopSubtitlegras">
                      <span>Forfait jobs illimité</span>
                    </span>
                    <span class="formule-text49 CommonBody">
                      <span>
                        Vous êtes libres de publier un nombre d’annonces illimité. Votre
                        accès aux données candidatures reste toutefois limité au nombre
                        de crédits disponibles dans votre formule.
                      </span>
                    </span>
                  </div>
                  <div class="formule-matching">
                    <span class="formule-text51 DesktopSubtitlegras">
                      <span>Matching optimisé</span>
                    </span>
                    <span class="formule-text53 CommonBody">
                      <span>
                        Notre intelligence artificielle vous apporte un soutien
                        qualitatif, pour assurer un matching rapide &amp; personnalisé.
                      </span>
                    </span>
                  </div>
                </div>
                <div class="formule-listedesavantages1">
                  <div class="formule-sourcinganonyme">
                    <span class="formule-text55 DesktopSubtitlegras">
                      <span>Sourcing “anonyme” illimité</span>
                    </span>
                    <span class="formule-text57 CommonBody">
                      <span>
                        Vous pouvez consulter les détails de chaque profil (compétences,
                        expériences, parcours de formation) en illimité.L’accès aux
                        données personnelles des candidats (nom, données de contacts)
                        est quant à lui soumis à la gestion de crédits.
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="formule-inclusdansvotreformule">
                <img src="@/assets/Check.png" alt="iconecheck4149" class="formule-iconecheck" />
                <span class="formule-text59 DesktopSubtitlegras">
                  <span>Inclus dans votre formule</span>
                </span>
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
  name: 'FormuleStarter',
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
  background-position: 0px 362px, 1246px 1140px;
}

.formule-container {
  width: 100%;
  display: flex;
  overflow: auto;
  min-height: 100vh;
  align-items: center;
  flex-direction: column;
  margin-bottom: 110px;
}

.formule-formule {
  gap: 32px;
  width: 982px;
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

.formule-starter {
  gap: 32px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
}

.formule-text {
  color: rgba(0, 0, 0, 1);
  width: 248px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-rsum {
  gap: 25px;
  width: 928px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-caractristiques {
  gap: 10px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.formule-caractristiques1 {
  gap: 10px;
  width: 451px;
  display: flex;
  padding: 0 0 10px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
}

.formule-text02 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombrecrditsparmois {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text04 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text06 {
  color: rgba(0, 0, 0, 1);
  width: 84px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-duredesouscription {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text08 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text10 {
  color: rgba(0, 0, 0, 1);
  width: 140px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-cout {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text12 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text14 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-etatdevotreformule {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-etatdevotreformule1 {
  gap: 10px;
  width: 451px;
  display: flex;
  padding: 0 0 10px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
}

.formule-text16 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombredecrditsrestants {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text18 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text20 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-rinitialis {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text21 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  font-size: 18px;
  font-style: SemiBold;
  text-align: left;
  font-family: Outfit;
  font-weight: 600;
  line-height: 140.9999966621399%;
  font-stretch: normal;
  text-decoration: none;
}

.formule-text22 {
  font-weight: 600;
}

.formule-text23 {
  font-weight: 300;
}

.formule-text25 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-prochainpayement {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text27 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text29 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-utilisationcrdits {
  gap: 12px;
  width: 928px;
  display: flex;
  padding: 25px 27px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(80, 114, 214, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 10px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.formule-text30 {
  color: var(--dl-color-gray_feedback-information);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-frame58 {
  gap: 12px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-info {
  width: 26px;
  height: 26px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-info1 {
  top: 0px;
  left: 0px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.formule-saisie {
  gap: 25px;
  width: 836px;
  display: flex;
  flex-grow: 1;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-text32 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  font-size: 18px;
  align-self: stretch;
  font-style: SemiBold;
  text-align: left;
  font-family: Outfit;
  font-weight: 600;
  line-height: 140.9999966621399%;
  font-stretch: normal;
  text-decoration: none;
}

.formule-text33 {
  font-weight: 600;
}

.formule-text34 {
  font-weight: 300;
}

.formule-text38 {
  font-weight: 600;
}

.formule-text39 {
  font-weight: 400;
}

.formule-text43 {
  font-weight: 600;
}

.formule-grerlaformule {
  gap: 10px;
  width: 928px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.formule-bouton {
  gap: 10px;
  display: flex;
  padding: 7px 25px 8px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.formule-text45 {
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

.formule-inclus {
  width: 928px;
  height: 478px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-dtails {
  gap: 25px;
  top: 77px;
  left: 0px;
  width: 928px;
  display: flex;
  padding: 27px;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 1);
}

.formule-listedesavantages {
  gap: 30px;
  width: 424.5px;
  display: flex;
  flex-grow: 1;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-forfaitjobs {
  gap: 33px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
}

.formule-text47 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text49 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-matching {
  gap: 33px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
}

.formule-text51 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text53 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-listedesavantages1 {
  gap: 30px;
  width: 424.5px;
  display: flex;
  flex-grow: 1;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-sourcinganonyme {
  gap: 33px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
}

.formule-text55 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text57 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-inclusdansvotreformule {
  gap: 20px;
  top: -3px;
  left: 85px;
  width: 397px;
  display: flex;
  position: absolute;
  align-items: center;
}

.formule-iconecheck {
  width: 45px;
  height: 45px;
}

.formule-text59 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}
</style>
