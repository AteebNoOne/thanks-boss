<template>
  <Profile />
  <Header title="Formule souscrite" image="my_account" />
  <div class="mycontainer--bg mycontainer--ellipsis">


    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="confirmationrsiliation-container">
          <div class="confirmationrsiliation-confirmationrsiliation">
            <div class="confirmationrsiliation-aurevoir">
              <img src="@/assets/au_revoir.png" alt="Vector4759" class="" />
            </div>
            <span class="confirmationrsiliation-text DesktopTitel3">
              <span>
                Résiliation du Pack Pro : confirmation
              </span>
            </span>
            <div class="confirmationrsiliation-confirmation">
              <span class="confirmationrsiliation-text02 CommonBodyGrandGras">
                <span>Votre demande a bien été enregistrée.</span>
              </span>
              <div class="confirmationrsiliation-saisie">
                <span class="confirmationrsiliation-text04">
                  <span class="confirmationrsiliation-text05">
                    <span>
                      La résiliation de votre formule sera effective à l’issue du mois
                      d’abonnement en cours.
                    </span>
                    <br />
                    <span></span>
                  </span>
                  <div class="confirmationrsiliation-text09">
                    <span>
                      <span style="font-weight: 600;">A noter :</span>
                      <span>
                        si une autre formule payante est en cours de validité, vous
                        pourrez continuer à en profiter.
                      </span>
                    </span>
                  </div>
                  <span>
                    <span>
                      A défaut de souscription à une formule payante, vous pourrez
                      toujours bénéficier de l’abonnement Starter donnant l’accès à un
                      nombre de profiles limité.
                    </span>
                  </span>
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

.confirmationrsiliation-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
  margin-bottom: 110px;
}

.confirmationrsiliation-confirmationrsiliation {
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

.confirmationrsiliation-aurevoir {
  width: 224px;
  height: 132.7899932861328px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-leaf-iv {
  top: 26.771575927734375px;
  left: 15.782794952392578px;
  width: 31.92596435546875px;
  height: 52.89456558227539px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector {
  top: 0px;
  left: 0px;
  width: 32px;
  height: 53px;
  position: absolute;
}

.confirmationrsiliation-leaf-iii {
  top: 13.451944351196289px;
  left: 44.45069122314453px;
  width: 38.441383361816406px;
  height: 83.25628662109375px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector01 {
  top: 0px;
  left: 0px;
  width: 38px;
  height: 83px;
  position: absolute;
}

.confirmationrsiliation-leaf-ii {
  top: 61.95989227294922px;
  left: 0px;
  width: 60.50930404663086px;
  height: 41.249568939208984px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector02 {
  top: 0px;
  left: 0px;
  width: 61px;
  height: 41px;
  position: absolute;
}

.confirmationrsiliation-vector03 {
  top: 42.42352294921875px;
  left: 40.3255615234375px;
  width: 68px;
  height: 90px;
  position: absolute;
}

.confirmationrsiliation-group {
  top: 92.27705383300781px;
  left: 62.635616302490234px;
  width: 60.28972244262695px;
  height: 40.44850540161133px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector04 {
  top: 0px;
  left: 0px;
  width: 60px;
  height: 40px;
  position: absolute;
}

.confirmationrsiliation-vector05 {
  top: 5.847342491149902px;
  left: 2.7872281074523926px;
  width: 54px;
  height: 15px;
  position: absolute;
}

.confirmationrsiliation-vector06 {
  top: 23.023569107055664px;
  left: 17.489551544189453px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-vector07 {
  top: 23.0636043548584px;
  left: 27.571674346923828px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-vector08 {
  top: 23.0636043548584px;
  left: 57.677433013916016px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-vector09 {
  top: 23.0645809173584px;
  left: 7.509958267211914px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-vector10 {
  top: 23.0636043548584px;
  left: 37.63524627685547px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-vector11 {
  top: 23.022104263305664px;
  left: 47.614349365234375px;
  width: 2px;
  height: 5px;
  position: absolute;
}

.confirmationrsiliation-group1 {
  top: 31.5487003326416px;
  left: 2.781369209289551px;
  width: 53.98217010498047px;
  height: 3.857653856277466px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector12 {
  top: -0.00012853382213506848px;
  left: 9.98068904876709px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector13 {
  top: 0.04185996577143669px;
  left: 20.06134796142578px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector14 {
  top: 0.04185996577143669px;
  left: 50.1666145324707px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector15 {
  top: 0.04185996577143669px;
  left: 0.0001193024218082428px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector16 {
  top: 0.04185996577143669px;
  left: 30.12296485900879px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector17 {
  top: -0.00012853382213506848px;
  left: 40.10402297973633px;
  width: 4px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-group2 {
  top: 0px;
  left: 68.36314392089844px;
  width: 143.12234497070312px;
  height: 132.7899932861328px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector18 {
  top: 45.8958740234375px;
  left: 129.86883544921875px;
  width: 13px;
  height: 12px;
  position: absolute;
}

.confirmationrsiliation-vector19 {
  top: 44.3794059753418px;
  left: 78.96803283691406px;
  width: 63px;
  height: 58px;
  position: absolute;
}

.confirmationrsiliation-arm-ii {
  top: 55.16215133666992px;
  left: -0.00013919919729232788px;
  width: 66.8509521484375px;
  height: 54.58006286621094px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector20 {
  top: 2.1277830600738525px;
  left: -0.00013919919729232788px;
  width: 15px;
  height: 11px;
  position: absolute;
}

.confirmationrsiliation-vector21 {
  top: 0.00019463198259472847px;
  left: 1.0336439609527588px;
  width: 66px;
  height: 55px;
  position: absolute;
}

.confirmationrsiliation-vector22 {
  top: 61.34178161621094px;
  left: 39.46075439453125px;
  width: 70px;
  height: 71px;
  position: absolute;
}

.confirmationrsiliation-vector23 {
  top: 49.57523727416992px;
  left: 58.42393493652344px;
  width: 24px;
  height: 25px;
  position: absolute;
}

.confirmationrsiliation-group3 {
  top: 0px;
  left: 41.47473907470703px;
  width: 59.183780670166016px;
  height: 59.2291374206543px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector24 {
  top: 34.29337692260742px;
  left: 35.75431442260742px;
  width: 7px;
  height: 11px;
  position: absolute;
}

.confirmationrsiliation-vector25 {
  top: 22.667444229125977px;
  left: 7.398892879486084px;
  width: 29px;
  height: 37px;
  position: absolute;
}

.confirmationrsiliation-vector26 {
  top: 10.4639253616333px;
  left: 35.85049819946289px;
  width: 4px;
  height: 6px;
  position: absolute;
}

.confirmationrsiliation-vector27 {
  top: 0px;
  left: 33.203269958496094px;
  width: 13px;
  height: 13px;
  position: absolute;
}

.confirmationrsiliation-hair {
  top: 12.750345230102539px;
  left: 3.12094783782959px;
  width: 56px;
  height: 44px;
  position: absolute;
}

.confirmationrsiliation-vector28 {
  top: 34.28409957885742px;
  left: 7.552687644958496px;
  width: 15px;
  height: 17px;
  position: absolute;
}

.confirmationrsiliation-brow-ii {
  top: 34.27726364135742px;
  left: 20.500770568847656px;
  width: 4px;
  height: 2px;
  position: absolute;
}

.confirmationrsiliation-eye-ii {
  top: 37.300437927246094px;
  left: 21.68914222717285px;
  width: 2px;
  height: 3px;
  position: absolute;
}

.confirmationrsiliation-vector29 {
  top: 39.288543701171875px;
  left: 10.589530944824219px;
  width: 2px;
  height: 3px;
  position: absolute;
}

.confirmationrsiliation-group4 {
  top: 27.34574317932129px;
  left: 0.00012780725955963135px;
  width: 36.97711181640625px;
  height: 21.56014633178711px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.confirmationrsiliation-vector30 {
  top: 1.9075881242752075px;
  left: 17.20906639099121px;
  width: 13px;
  height: 17px;
  position: absolute;
}

.confirmationrsiliation-vector31 {
  top: 4.971283912658691px;
  left: 0.00012780725955963135px;
  width: 13px;
  height: 17px;
  position: absolute;
}

.confirmationrsiliation-vector32 {
  top: 6.657171249389648px;
  left: 13.571202278137207px;
  width: 23px;
  height: 4px;
  position: absolute;
}

.confirmationrsiliation-vector33 {
  top: 132.5718536376953px;
  left: 0.2348426729440689px;
  width: 224px;
  height: 1px;
  position: absolute;
}

.confirmationrsiliation-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: center;
  line-height: 140.9999966621399%;
}

.confirmationrsiliation-confirmation {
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

.confirmationrsiliation-text02 {
  color: var(--dl-color-feedback-confirmation);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.confirmationrsiliation-saisie {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.confirmationrsiliation-text04 {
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

.confirmationrsiliation-text05 {
  font-weight: 300;
}

.confirmationrsiliation-text09 {
  margin: 14px 0;
}
</style>
