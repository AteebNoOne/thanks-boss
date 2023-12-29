<template>
  <Profile />
  <Header title="Formule souscrite" image="my_account" />
  <div class="mycontainer--bg mycontainer--ellipsis">

    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="confirmationfermeturedecompte-container">
          <div class="confirmationfermeturedecompte-confirmationfermeturedecompte">
            <div class="confirmationfermeturedecompte-aurevoir">
              <img alt="Vector4759" src="@/assets/au_revoir.png" class="" />
            </div>
            <span class="confirmationfermeturedecompte-text DesktopTitel3">
              <span>
                Fermeture de compte : confirmation
              </span>
            </span>
            <div class="confirmationfermeturedecompte-confirmation">
              <span class="confirmationfermeturedecompte-text02 CommonBodyGrandGras">
                <span>Votre demande a bien été enregistrée.</span>
              </span>
              <div class="confirmationfermeturedecompte-saisie">
                <span class="confirmationfermeturedecompte-text04">
                  <span class="confirmationfermeturedecompte-text05">
                    <span>
                      La suppression de votre compte Thanks-Boss sera effective à
                      l’issue du mois d’abonnement en cours.  
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <span class="confirmationfermeturedecompte-text09">
                    Pour rappel :
                    <span v-html="rawih82"></span>
                  </span>
                  <span>
                    à partir de cette date, vous n’aurez plus l’accès à l’historique de
                    votre activité sur la plateforme.  
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="questionnairedpart-container">
          <div class="questionnairedpart-questionnairedpart">
            <span class="questionnairedpart-text DesktopSubtitlegras">
              <span>Nous sommes tristes d’apprendre que vous nous quittez. </span>
            </span>
            <div class="questionnairedpart-questionrponses">
              <div class="questionnairedpart-question">
                <span class="questionnairedpart-text02">
                  <span class="questionnairedpart-text03">
                    <span>Quelle est la principale raison de votre départ ?</span>
                    <br />
                    <span></span>
                  </span>
                  <span>(2 réponses maximum)</span>
                </span>
              </div>
              <div class="questionnairedpart-rponse1">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text08 CommonBody">
                  <span>
                    Mon entreprise n’a plus besoin de plateforme de recrutement en ligne
                    pour le moment (l’activité de recrutement en baisse…). 
                  </span>
                </span>
              </div>
              <div class="questionnairedpart-rponse2">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text10 CommonBody">
                  <span>
                    Mon entreprise ne trouve pas de profils correspondants à ses
                    besoins. 
                  </span>
                </span>
              </div>
              <div class="questionnairedpart-rponse3">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text12 CommonBody">
                  <span>
                    Les critères de recherche, mots clé proposés… sont peu pertinents. 
                  </span>
                </span>
              </div>
              <div class="questionnairedpart-rponse4">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text14 CommonBody">
                  <span>
                    La fonctionnalité « Poster un job » ne répond pas tout à fait à nos
                    besoins. 
                  </span>
                </span>
              </div>
              <div class="questionnairedpart-rponse5">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text16 CommonBody">
                  <span>Peu de candidatures à mes offres </span>
                </span>
              </div>
              <div class="questionnairedpart-rponse6">
                <label class="custom-checkbox">
                  <input type="checkbox" id="">
                  <span class="checkmark"></span>
                </label>
                <span class="questionnairedpart-text18 CommonBody">
                  <span>Autre </span>
                </span>
              </div>
              <div class="questionnairedpart-libresaisie">
                <div class="questionnairedpart-libell">
                  <span class="questionnairedpart-text20 CommonBodyStrong">
                    <span>Pouvez-vous en dire un peu plus  ? </span>
                  </span>
                </div>
                <textarea class="questionnairedpart-champgrandsaisielibre" placeholder="800 caractères"></textarea>

              </div>
              <div class="questionnairedpart-cta">
                <div class="questionnairedpart-annuler">
                  <span class="questionnairedpart-text27"><span>Annuler</span></span>
                </div>
                <div class="questionnairedpart-soumettre">
                  <span class="questionnairedpart-text29"><span>Soumettre</span></span>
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
  name: 'TerminateOne',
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

/* Upper card */
.confirmationfermeturedecompte-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
}

.confirmationfermeturedecompte-confirmationfermeturedecompte {
  gap: 20px;
  width: 980px;
  height: auto;
  display: flex;
  padding: 58px 110px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 20px;
  flex-direction: column;
  background-color: var(--dl-color-gray-light);
}

.confirmationfermeturedecompte-aurevoir {
  width: 224px;
  height: 132.7899932861328px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-leaf-iv {
  top: 26.771575927734375px;
  left: 15.782794952392578px;
  width: 31.92596435546875px;
  height: 52.89456558227539px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector {
  top: 0px;
  left: 0px;
  width: 32px;
  height: 53px;
  position: absolute;
}

.confirmationfermeturedecompte-leaf-iii {
  top: 13.451944351196289px;
  left: 44.45069122314453px;
  width: 38.441383361816406px;
  height: 83.25628662109375px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector01 {
  top: 0px;
  left: 0px;
  width: 38px;
  height: 83px;
  position: absolute;
}

.confirmationfermeturedecompte-leaf-ii {
  top: 61.95989227294922px;
  left: 0px;
  width: 60.50930404663086px;
  height: 41.249568939208984px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector02 {
  top: 0px;
  left: 0px;
  width: 61px;
  height: 41px;
  position: absolute;
}

.confirmationfermeturedecompte-vector03 {
  top: 42.42352294921875px;
  left: 40.3255615234375px;
  width: 68px;
  height: 90px;
  position: absolute;
}

.confirmationfermeturedecompte-group {
  top: 92.27705383300781px;
  left: 62.635616302490234px;
  width: 60.28972244262695px;
  height: 40.44850540161133px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector04 {
  top: 0px;
  left: 0px;
  width: 60px;
  height: 40px;
  position: absolute;
}

.confirmationfermeturedecompte-vector05 {
  top: 5.847342491149902px;
  left: 2.7872281074523926px;
  width: 54px;
  height: 15px;
  position: absolute;
}

.confirmationfermeturedecompte-vector06 {
  top: 23.023569107055664px;
  left: 17.489551544189453px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-vector07 {
  top: 23.0636043548584px;
  left: 27.571674346923828px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-vector08 {
  top: 23.0636043548584px;
  left: 57.677433013916016px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-vector09 {
  top: 23.0645809173584px;
  left: 7.509958267211914px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-vector10 {
  top: 23.0636043548584px;
  left: 37.63524627685547px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-vector11 {
  top: 23.022104263305664px;
  left: 47.614349365234375px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationfermeturedecompte-group1 {
  top: 31.5487003326416px;
  left: 2.781369209289551px;
  width: 53.98217010498047px;
  height: 3.857653856277466px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector12 {
  top: -0.00012853382213506848px;
  left: 9.98068904876709px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector13 {
  top: 0.04185996577143669px;
  left: 20.06134796142578px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector14 {
  top: 0.04185996577143669px;
  left: 50.1666145324707px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector15 {
  top: 0.04185996577143669px;
  left: 0.0001193024218082428px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector16 {
  top: 0.04185996577143669px;
  left: 30.12296485900879px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector17 {
  top: -0.00012853382213506848px;
  left: 40.10402297973633px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-group2 {
  top: 0px;
  left: 68.36314392089844px;
  width: 143.12234497070312px;
  height: 132.7899932861328px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector18 {
  top: 45.8958740234375px;
  left: 129.86883544921875px;
  width: 13px;
  height: 12px;
  position: absolute;
}

.confirmationfermeturedecompte-vector19 {
  top: 44.3794059753418px;
  left: 78.96803283691406px;
  width: 63px;
  height: 58px;
  position: absolute;
}

.confirmationfermeturedecompte-arm-ii {
  top: 55.16215133666992px;
  left: -0.00013919919729232788px;
  width: 66.8509521484375px;
  height: 54.58006286621094px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector20 {
  top: 2.1277830600738525px;
  left: -0.00013919919729232788px;
  width: 15px;
  height: 11px;
  position: absolute;
}

.confirmationfermeturedecompte-vector21 {
  top: 0.00019463198259472847px;
  left: 1.0336439609527588px;
  width: 66px;
  height: 55px;
  position: absolute;
}

.confirmationfermeturedecompte-vector22 {
  top: 61.34178161621094px;
  left: 39.46075439453125px;
  width: 70px;
  height: 71px;
  position: absolute;
}

.confirmationfermeturedecompte-vector23 {
  top: 49.57523727416992px;
  left: 58.42393493652344px;
  width: 24px;
  height: 25px;
  position: absolute;
}

.confirmationfermeturedecompte-group3 {
  top: 0px;
  left: 41.47473907470703px;
  width: 59.183780670166016px;
  height: 59.2291374206543px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector24 {
  top: 34.29337692260742px;
  left: 35.75431442260742px;
  width: 7px;
  height: 11px;
  position: absolute;
}

.confirmationfermeturedecompte-vector25 {
  top: 22.667444229125977px;
  left: 7.398892879486084px;
  width: 29px;
  height: 37px;
  position: absolute;
}

.confirmationfermeturedecompte-vector26 {
  top: 10.4639253616333px;
  left: 35.85049819946289px;
  width: 4px;
  height: 6px;
  position: absolute;
}

.confirmationfermeturedecompte-vector27 {
  top: 0px;
  left: 33.203269958496094px;
  width: 13px;
  height: 13px;
  position: absolute;
}

.confirmationfermeturedecompte-hair {
  top: 12.750345230102539px;
  left: 3.12094783782959px;
  width: 56px;
  height: 44px;
  position: absolute;
}

.confirmationfermeturedecompte-vector28 {
  top: 34.28409957885742px;
  left: 7.552687644958496px;
  width: 15px;
  height: 17px;
  position: absolute;
}

.confirmationfermeturedecompte-brow-ii {
  top: 34.27726364135742px;
  left: 20.500770568847656px;
  width: 4px;
  height: 2px;
  position: absolute;
}

.confirmationfermeturedecompte-eye-ii {
  top: 37.300437927246094px;
  left: 21.68914222717285px;
  width: 2px;
  height: 3px;
  position: absolute;
}

.confirmationfermeturedecompte-vector29 {
  top: 39.288543701171875px;
  left: 10.589530944824219px;
  width: 2px;
  height: 3px;
  position: absolute;
}

.confirmationfermeturedecompte-group4 {
  top: 27.34574317932129px;
  left: 0.00012780725955963135px;
  width: 36.97711181640625px;
  height: 21.56014633178711px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationfermeturedecompte-vector30 {
  top: 1.9075881242752075px;
  left: 17.20906639099121px;
  width: 13px;
  height: 17px;
  position: absolute;
}

.confirmationfermeturedecompte-vector31 {
  top: 4.971283912658691px;
  left: 0.00012780725955963135px;
  width: 13px;
  height: 17px;
  position: absolute;
}

.confirmationfermeturedecompte-vector32 {
  top: 6.657171249389648px;
  left: 13.571202278137207px;
  width: 23px;
  height: 4px;
  position: absolute;
}

.confirmationfermeturedecompte-vector33 {
  top: 132.5718536376953px;
  left: 0.2348426729440689px;
  width: 224px;
  height: 1px;
  position: absolute;
}

.confirmationfermeturedecompte-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: center;
  line-height: 140.9999966621399%;
}

.confirmationfermeturedecompte-confirmation {
  gap: 20px;
  width: 762px;
  display: flex;
  padding: 20px 30px 30px;
  box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
  align-items: flex-end;
  flex-shrink: 0;
  border-color: rgba(52, 198, 119, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.confirmationfermeturedecompte-text02 {
  color: var(--dl-color-feedback-confirmation);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.confirmationfermeturedecompte-saisie {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.confirmationfermeturedecompte-text04 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  font-size: 18px;
  font-style: Light;
  text-align: left;
  font-family: Outfit;
  font-weight: 300;
  line-height: 140.9999966621399%;
  font-stretch: normal;
  text-decoration: none;
}

.confirmationfermeturedecompte-text05 {
  font-weight: 300;
}

.confirmationfermeturedecompte-text09 {
  font-weight: 600;
}

/* Bottom card */
.questionnairedpart-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
  margin-top: 52px;
  margin-bottom: 110px;
}

.questionnairedpart-questionnairedpart {
  gap: 20px;
  width: 980px;
  height: auto;
  display: flex;
  padding: 58px 110px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 20px;
  flex-direction: column;
  background-color: var(--dl-color-gray-light);
}

.questionnairedpart-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: normal;
}

.questionnairedpart-questionrponses {
  width: 762px;
  display: flex;
  padding: 20px 30px 30px;
  align-items: flex-end;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.questionnairedpart-question {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-text02 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  font-size: 18px;
  font-style: SemiBold;
  text-align: left;
  font-family: Outfit;
  font-weight: 600;
  line-height: 140.9999966621399%;
  font-stretch: normal;
  text-decoration: none;
  margin-bottom: 20px;
}

.questionnairedpart-text03 {
  font-weight: 600;
}

.questionnairedpart-rponse1 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text08 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-rponse2 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox1 {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text10 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-rponse3 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox2 {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text12 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-rponse4 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox3 {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text14 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-rponse5 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox4 {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text16 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-rponse6 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.questionnairedpart-checkbox5 {
  width: 26px;
  height: 26px;
}

.questionnairedpart-text18 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-libresaisie {
  gap: 11px;
  height: 125px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.questionnairedpart-libell {
  gap: 10px;
  display: flex;
  align-items: flex-start;
}

.questionnairedpart-text20 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-champgrandsaisielibre {
  gap: 10px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  flex-grow: 1;
  align-self: stretch;
  align-items: flex-start;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.questionnairedpart-text22 {
  color: var(--dl-color-gray-dark);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.questionnairedpart-cta {
  gap: 45px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
  margin-top: 34px;
}

.questionnairedpart-annuler {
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

.questionnairedpart-text27 {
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

.questionnairedpart-soumettre {
  gap: 10px;
  display: flex;
  padding: 8px 25px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.questionnairedpart-text29 {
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

.questionnairedpart-rponse1 {
  margin-bottom: 24px;
}

.checkmark {
  margin-top: 2px;
}

.questionnairedpart-rponse1,
.questionnairedpart-rponse2,
.questionnairedpart-rponse3,
.questionnairedpart-rponse4,
.questionnairedpart-rponse5,
.questionnairedpart-rponse6 {
  display: flex;
  align-items: start;
  /* Center items vertically */
  height: 46px;
  /* Space between checkbox and text */

}
</style>
