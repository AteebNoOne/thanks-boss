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
            <div class="formule-rsumdoubleformule">
              <span class="formule-text DesktopTitel3"><span>Résumé</span></span>
              <div class="formule-crditsdispo">
                <div class="formule-crditsdispos">
                  <span class="formule-text002 MobileSubtitlegras">
                    <span>Crédits disponibles</span>
                  </span>
                </div>
                <div class="formule-nombretotal">
                  <span class="formule-text004 CommonBodyStrong">
                    <span>Nombre total de crédits restants :</span>
                  </span>
                  <span class="formule-text006 CommonBody"><span>34</span></span>
                </div>
                <div class="formule-crdits-pack-pro">
                  <span class="formule-text008 CommonBodyStrong">
                    <span>Crédits Pack Pro :</span>
                  </span>
                  <span class="formule-text010 CommonBody"><span>24</span></span>
                </div>
                <div class="formule-rinitialis">
                  <span class="formule-text012 CommonCaption">
                    <span>Réinitialisés (à 62 crédits) :</span>
                  </span>
                  <span class="formule-text014 CommonCaption">
                    <span>JJ/MM/AAAA</span>
                  </span>
                </div>
                <div class="formule-crdits-custom">
                  <span class="formule-text016 CommonBodyStrong">
                    <span>Crédits Custom :</span>
                  </span>
                  <span class="formule-text018 CommonBody"><span>10</span></span>
                </div>
              </div>
            </div>
            <div class="formule-utilisationcrdits">
              <span class="formule-text020 CommonBodyGrandGras">
                <span>Utilisation des crédits</span>
              </span>
              <div class="formule-frame58">
                <div class="formule-info">
                  <img src="@/assets/Info.png" alt="InfoI4149" class="formule-info1" />
                </div>
                <div class="formule-saisie">
                  <span class="formule-text022">
                    <span class="formule-text023">
                      Les crédits vous permettent de visualiser les profils en mode
                      nominatif
                    </span>
                    <span class="formule-text024">
                      <span>
                        (vous avez alors l’accès aux données personnelles des candidats
                        : nom, données de contact). Une consultation “nominative” d’un
                        profil identifié lors d’une recherche = 5 crédits ; Celle d’un
                        profil ayant postulé à votre annonce = 2 crédits.
                        <span v-html="raw1dyb"></span>
                      </span>
                      <br />
                      <span></span>
                    </span>
                    <span class="formule-text028">
                      A noter :
                      <span v-html="rawes8z"></span>
                    </span>
                    <span class="formule-text029">
                      <span>
                        les crédits non-utilisés ne sont pas reportés d’un mois à
                        l’autre (à l’exception de la formule Custom qui prévoit une
                        gestion souple des crédits).
                      </span>
                      <br />
                      <span></span>
                    </span>
                    <span class="formule-text033">
                      Pour augmenter le nombre de crédits à votre disposition :
                      <span v-html="rawyfyk"></span>
                    </span>
                    <span>paramétrer votre formule Custom.</span>
                  </span>
                </div>
              </div>
            </div>
            <div class="formule-pack-pro">
              <span class="formule-text035 DesktopTitel3"><span>Pack Pro</span></span>
              <div class="formule-rsum">
                <div class="formule-caractristiques">
                  <div class="formule-caractristiques1">
                    <span class="formule-text037 MobileSubtitlegras">
                      <span>
                        Caractéristiques générales
                        <span v-html="rawhbvf"></span>
                      </span>
                    </span>
                  </div>
                  <div class="formule-nombrecrdits">
                    <span class="formule-text039 CommonBodyStrong">
                      <span>Nombre de crédits :</span>
                    </span>
                    <span class="formule-text041 CommonBody">
                      <span>62 / mois</span>
                    </span>
                  </div>
                  <div class="formule-duredesouscription">
                    <span class="formule-text043 CommonBodyStrong">
                      <span>Durée de souscription :</span>
                    </span>
                    <span class="formule-text045 CommonBody"><span>1 an</span></span>
                  </div>
                  <div class="formule-cout">
                    <span class="formule-text047 CommonBodyStrong">
                      <span>
                        Coût :
                        <span v-html="rawoq7t"></span>
                      </span>
                    </span>
                    <span class="formule-text049 CommonBody">
                      <span>89,99 € TTC / mois</span>
                    </span>
                  </div>
                  <span class="formule-text051 CommonCaption">
                    <span class="formule-text052">
                      (coût du crédit réduit de 20% + 10% grâce à l’engagement annuel
                    </span>
                    <span class="formule-text053"><span v-html="raw187d"></span></span>
                    <span>=&gt; 1.45€ le crédit)</span>
                  </span>
                </div>
                <div class="formule-etatdevotreformule">
                  <div class="formule-etatdevotreformule1">
                    <span class="formule-text055 MobileSubtitlegras">
                      <span>Etat de votre formule</span>
                    </span>
                  </div>
                  <div class="formule-nombredecrditsrestants">
                    <span class="formule-text057 CommonBodyStrong">
                      <span>
                        Nombre de crédits restants :
                        <span v-html="raw4lm4"></span>
                      </span>
                    </span>
                    <span class="formule-text059 CommonBody"><span>24</span></span>
                  </div>
                  <div class="formule-rinitialis1">
                    <span class="formule-text061">
                      <span class="formule-text062">
                        Réinitialisés
                        <span v-html="raw289n"></span>
                      </span>
                      <span class="formule-text063">(à 62 crédits)</span>
                      <span>:</span>
                    </span>
                    <span class="formule-text065 CommonBody">
                      <span>JJ/MM/AAAA</span>
                    </span>
                  </div>
                  <div class="formule-prochainpayement">
                    <span class="formule-text067 CommonBodyStrong">
                      <span>Prochain payement :</span>
                    </span>
                    <span class="formule-text069 CommonBody">
                      <span>JJ/MM/AAAA</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="formule-custom">
              <span class="formule-text071 DesktopTitel3"><span>Custom</span></span>
              <div class="formule-rsum1">
                <div class="formule-caractristiques2">
                  <div class="formule-caractristiques3">
                    <span class="formule-text073 MobileSubtitlegras">
                      <span>
                        Caractéristiques générales
                        <span v-html="rawtu29"></span>
                      </span>
                    </span>
                  </div>
                  <div class="formule-nombrecrdits1">
                    <span class="formule-text075 CommonBodyStrong">
                      <span>Nombre de crédits :</span>
                    </span>
                    <span class="formule-text077 CommonBody"><span>libre</span></span>
                  </div>
                  <div class="formule-duredesouscription1">
                    <span class="formule-text079 CommonBodyStrong">
                      <span>Durée de souscription :</span>
                    </span>
                    <span class="formule-text081 CommonBody">
                      <span>illimitée</span>
                    </span>
                  </div>
                  <div class="formule-cout1">
                    <span class="formule-text083 CommonBodyStrong">
                      <span>
                        Coût :
                        <span v-html="raw839l"></span>
                      </span>
                    </span>
                    <span class="formule-text085 CommonBody">
                      <span>1 crédit = 2 €</span>
                    </span>
                  </div>
                </div>
                <div class="formule-etatdevotreformule2">
                  <div class="formule-etatdevotreformule3">
                    <span class="formule-text087 MobileSubtitlegras">
                      <span>Etat de votre formule</span>
                    </span>
                  </div>
                  <div class="formule-nombredecrditsrestants1">
                    <span class="formule-text089 CommonBodyStrong">
                      <span>
                        Nombre de crédits restants :
                        <span v-html="rawvisf"></span>
                      </span>
                    </span>
                    <span class="formule-text091 CommonBody"><span>10</span></span>
                  </div>
                  <div class="formule-prochainpayement1">
                    <span class="formule-text093 CommonBodyStrong">
                      <span>Prochain payement :</span>
                    </span>
                    <span class="formule-text095 CommonBody">
                      <span>règlement unique (réalisé)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="formule-grervotreformule">
              <div class="formule-bouton">
                <span class="formule-text097"><a href="/FormuleDoubleManage" class="u-colour-white u-no-underline">Gérer
                    votre formule</a></span>
              </div>
            </div>
            <div class="formule-inclus">
              <div class="formule-dtails">
                <div class="formule-listedesavantages">
                  <div class="formule-forfaitjobs">
                    <span class="formule-text099 DesktopSubtitlegras">
                      <span>Forfait jobs illimité</span>
                    </span>
                    <span class="formule-text101 CommonBody">
                      <span>
                        Vous êtes libres de publier un nombre d’annonces illimité. Votre
                        accès aux données candidatures reste toutefois limité au nombre
                        de crédits disponibles dans votre formule.
                      </span>
                    </span>
                  </div>
                  <div class="formule-matching">
                    <span class="formule-text103 DesktopSubtitlegras">
                      <span>Matching optimisé</span>
                    </span>
                    <span class="formule-text105 CommonBody">
                      <span>
                        Notre intelligence artificielle vous apporte un soutien
                        qualitatif, pour assurer un matching rapide &amp; personnalisé.
                      </span>
                    </span>
                  </div>
                </div>
                <div class="formule-listedesavantages1">
                  <div class="formule-sourcinganonyme">
                    <span class="formule-text107 DesktopSubtitlegras">
                      <span>Sourcing “anonyme” illimité</span>
                    </span>
                    <span class="formule-text109 CommonBody">
                      <span>
                        Vous pouvez consulter les détails de chaque profil (compétences,
                        expériences, parcours de formation) en illimité.L’accès aux
                        données personnelles des candidats (nom, données de contacts)
                        est quant à lui soumis à la gestion de crédits.
                      </span>
                    </span>
                  </div>
                  <div class="formule-visibilitzropub">
                    <span class="formule-text111 DesktopSubtitlegras">
                      <span>Visibilité augmentée &amp; zéro pub</span>
                    </span>
                    <span class="formule-text113 CommonBody">
                      <span>
                        Pour la formule Pack Pro, mais aussi Custom (à partir de 62
                        crédits souscrits), vous profitez d’une visibilité augmentée et
                        du “zéro publicité”.
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div class="formule-inclusdansvotreformule">
                <img src="@/assets/Check.png" alt="iconecheck4149" class="formule-iconecheck" />
                <span class="formule-text115 DesktopSubtitlegras">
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
  name: 'FormuleDouble',
  components: {
    Profile,
    SubMenu,
    Header,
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

.formule-rsumdoubleformule {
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

.formule-crditsdispo {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-crditsdispos {
  gap: 10px;
  display: flex;
  padding: 0 0 10px;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
}

.formule-text002 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombretotal {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text004 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text006 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-crdits-pack-pro {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text008 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text010 {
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

.formule-text012 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text014 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-crdits-custom {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text016 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text018 {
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

.formule-text020 {
  color: var(--dl-color-feedback-information);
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

.formule-text022 {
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

.formule-text023 {
  font-weight: 600;
}

.formule-text024 {
  font-weight: 300;
}

.formule-text028 {
  font-weight: 600;
}

.formule-text029 {
  font-weight: 400;
}

.formule-text033 {
  font-weight: 600;
  text-decoration: NONE;
}

.formule-pack-pro {
  gap: 32px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
}

.formule-text035 {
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

.formule-text037 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombrecrdits {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text039 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text041 {
  color: rgba(0, 0, 0, 1);
  width: 102px;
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

.formule-text043 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text045 {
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

.formule-text047 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text049 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text051 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text052 {
  font-weight: 300;
}

.formule-text053 {
  font-weight: 400;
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

.formule-text055 {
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

.formule-text057 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text059 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-rinitialis1 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text061 {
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

.formule-text062 {
  font-weight: 600;
}

.formule-text063 {
  font-weight: 300;
}

.formule-text065 {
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

.formule-text067 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text069 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-custom {
  gap: 32px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
}

.formule-text071 {
  color: rgba(0, 0, 0, 1);
  width: 248px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-rsum1 {
  gap: 25px;
  width: 928px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-caractristiques2 {
  gap: 10px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.formule-caractristiques3 {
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

.formule-text073 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombrecrdits1 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text075 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text077 {
  color: rgba(0, 0, 0, 1);
  width: 51px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-duredesouscription1 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text079 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text081 {
  color: rgba(0, 0, 0, 1);
  width: 140px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-cout1 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text083 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text085 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-etatdevotreformule2 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formule-etatdevotreformule3 {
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

.formule-text087 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}

.formule-nombredecrditsrestants1 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text089 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text091 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-prochainpayement1 {
  gap: 10px;
  width: 451px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
}

.formule-text093 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-text095 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-grervotreformule {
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

.formule-text097 {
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
  height: 528px;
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

.formule-text099 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text101 {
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

.formule-text103 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text105 {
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

.formule-text107 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text109 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-visibilitzropub {
  gap: 33px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-direction: column;
  justify-content: center;
}

.formule-text111 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.formule-text113 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formule-inclusdansvotreformule {
  gap: 20px;
  top: 0px;
  left: 27px;
  width: 397px;
  display: flex;
  position: absolute;
  align-items: center;
}

.formule-iconecheck {
  width: 45px;
  height: 45px;
}

.formule-text115 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: normal;
}</style>
