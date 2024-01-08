<template>
  <LoadingBar :loading="loading"></LoadingBar>
  <div class="d-flex justify-item-center">
    <img
      src="../../assets/logo.png"
      alt=""
      style="
        width: 184px;
        margin: 0 auto;
        margin-top: 94px;
        margin-bottom: 26px;
      "
    />
  </div>
  <div class="formulaire-container mycontainer--bg mycontainer--ellipsis">
    <div class="formulaire-formulaire">
      <div class="formulaire-payement1">
        <div class="formulaire-layer2">
          <img
            src="@/assets/payment-corridor/payement-1.png"
            alt="tarifs11288"
            class="formulaire-tarifs1"
          />
        </div>
      </div>
      <span class="formulaire-text DesktopTitel3">
        <span>Confirmation de commande</span>
      </span>
      <div class="formulaire-confirmation">
        <span class="formulaire-text02 CommonBodyGrandGras">
          <span>Votre demande de souscription a bien été prise en compte.</span>
        </span>
        <div class="formulaire-saisie">
          <span class="formulaire-text04 CommonBody">
            <span>
              Pour retrouver les détails de votre offre, télécharger la facture,
              ou renseigner le profil de votre entreprise, accèdez à :
            </span>
          </span>
        </div>
        <div class="formulaire-confirmer">
          <div class="formulaire-bouton">
            <span class="formulaire-text06">
              <span @click="goToAccount">Votre compte Thanks Boss</span>
            </span>
          </div>
        </div>
        <div class="formulaire-saisie1">
          <span class="formulaire-text08">
            <span class="formulaire-text09"> Sinon, retournez à la </span>
            <span class="formulaire-text10"> page d’accueil. </span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "@/services/axios.js";
import LoadingBar from "../../components/popups/LoadingBar.vue";

export default {
  name: "SubscriptionStage5",
  components: {
    LoadingBar,
  },
  data() {
    return {
      userId: null,
      factureId:null,
      loading: false,
    };
  },
  methods: {
    // can be updated
    goToAccount() {
      this.$router.push("/BusinessAccountSettings");
    },

    async getUserId() {
      const accessToken = localStorage.getItem("accessToken");
      
      if (accessToken) {
        const headers = {
          Authorization: `Bearer ${accessToken}`
        };
        console.log("This is access : ",headers)
        try {
          const response = await axios.get("user/", { headers });
          this.userId = response.data.id;
          console.log("This is ID: ",response.data.id);
          return parseInt(this.userId, 10);
        } catch (error) {
          console.error("Error:", error.response.data);
        }
      } else {
        console.error("Access token not found in localStorage");
      }
    },
    async generateReceipt() {
  try {
    
    const factureData = new FormData();

    factureData.append("type_produit", localStorage.getItem("productType"));
    factureData.append("entreprise", localStorage.getItem("companyID"));
    factureData.append("utilisateur", this.userId);

    const response = await axios.post("facture/", factureData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    console.log("Facture Success:", response.data.auto_increment_id);
    this.factureId  = response.data.auto_increment_id;
  } catch (error) {
    console.error("Facture failed:", error.response.data);
  }
}
,

    async sendEmail() {
      try {
        const response = await axios.post(`facture/payement/${this.factureId}/`);
        console.log("Email Send Success! ", response);
      } catch (error) {
        console.error("Email send failed:", error.response.data);
      }
    },
  },
  async created() {
    this.loading = true;
    await this.getUserId();
    await this.generateReceipt();
    await this.sendEmail();
    this.loading = false;
  },
};
</script>

<style scoped>
.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 516px;
}

.formulaire-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
}

.formulaire-formulaire {
  gap: 20px;
  width: 807px;
  height: auto;
  display: flex;
  padding: 58px 110px;
  align-items: flex-start;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 20px;
  flex-direction: column;
  background-color: var(--dl-color-gray-light);
  margin-bottom: 110px;
}

.formulaire-payement1 {
  width: 247px;
  height: 132.79458618164062px;
  display: flex;
  overflow: hidden;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-layer2 {
  top: 0.49755859375px;
  left: 0.49609375px;
  width: 246.00485229492188px;
  height: 131.79945373535156px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-shape {
  top: -9.094947017729282e-13px;
  left: 88.0234375px;
  width: 87px;
  height: 131px;
  position: absolute;
}

.formulaire-shape1 {
  top: 5.04931640625px;
  left: 144.869140625px;
  width: 30px;
  height: 72px;
  position: absolute;
}

.formulaire-vector {
  top: 18.14453125px;
  left: 94.548828125px;
  width: 42px;
  height: 37px;
  position: absolute;
}

.formulaire-group {
  top: 63.9443359375px;
  left: 94.57421875px;
  width: 42.244140625px;
  height: 55.52544403076172px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-vector01 {
  top: 0px;
  left: 0px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector02 {
  top: -9.094947017729282e-13px;
  left: 30.751953125px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector03 {
  top: -9.094947017729282e-13px;
  left: 15.375px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector04 {
  top: 14.19580078125px;
  left: 0px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector05 {
  top: 14.19580078125px;
  left: 15.375px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector06 {
  top: 29.0068359375px;
  left: 0.005859375px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-vector07 {
  top: 29.0068359375px;
  left: 15.375px;
  width: 11px;
  height: 11px;
  position: absolute;
}

.formulaire-lowerbuttons {
  top: 46.93408203125px;
  left: 4.333984375px;
  width: 22.531259536743164px;
  height: 8.591360092163086px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-vector08 {
  top: 0.03857421875px;
  left: 0px;
  width: 7px;
  height: 8px;
  position: absolute;
}

.formulaire-vector09 {
  top: -9.094947017729282e-13px;
  left: 11.0390625px;
  width: 11px;
  height: 9px;
  position: absolute;
}

.formulaire-creditcard {
  top: 76.978515625px;
  left: 123.5625px;
  width: 93.37749481201172px;
  height: 54.69281005859375px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-shape2 {
  top: 0px;
  left: 0px;
  width: 93px;
  height: 55px;
  position: absolute;
}

.formulaire-vector10 {
  top: 31.1943359375px;
  left: 8.35546875px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-vector11 {
  top: 31.1943359375px;
  left: 24.439453125px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-vector12 {
  top: 40.865234375px;
  left: 8.333984375px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-vector13 {
  top: 40.865234375px;
  left: 24.494140625px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-vector14 {
  top: 31.1943359375px;
  left: 40.681640625px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-vector15 {
  top: 31.1943359375px;
  left: 56.689453125px;
  width: 13px;
  height: 6px;
  position: absolute;
}

.formulaire-shape3 {
  top: 0.01806640625px;
  left: 84.384765625px;
  width: 9px;
  height: 55px;
  position: absolute;
}

.formulaire-group1 {
  top: 6.96728515625px;
  left: 71.17578125px;
  width: 8.432158470153809px;
  height: 14.611946105957031px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-vector16 {
  top: 0px;
  left: 0px;
  width: 8px;
  height: 15px;
  position: absolute;
}

.formulaire-group2 {
  top: 11.6083984375px;
  left: 8.4609375px;
  width: 13.553780555725098px;
  height: 12.137371063232422px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-vector17 {
  top: 0px;
  left: 0px;
  width: 14px;
  height: 12px;
  position: absolute;
}

.formulaire-group3 {
  top: 95.755859375px;
  left: 22.17578125px;
  width: 82.4654541015625px;
  height: 36.014949798583984px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 1;
}

.formulaire-shape4 {
  top: -9.094947017729282e-13px;
  left: 35.06640625px;
  width: 47px;
  height: 36px;
  position: absolute;
}

.formulaire-vector18 {
  top: 4.642578125px;
  left: 38.060546875px;
  width: 37px;
  height: 26px;
  position: absolute;
}

.formulaire-shape5 {
  top: 22.0244140625px;
  left: 0px;
  width: 51px;
  height: 14px;
  position: absolute;
}

.formulaire-vector19 {
  top: 131.79931640625px;
  left: 0px;
  width: 246px;
  height: 1px;
  position: absolute;
}

.formulaire-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: center;
  line-height: 140.9999966621399%;
}

.formulaire-confirmation {
  gap: 20px;
  width: 587px;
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

.formulaire-text02 {
  color: var(--dl-color-gray_feedback-confirmation);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-saisie {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-text04 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-confirmer {
  gap: 10px;
  width: 527px;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  flex-direction: column;
}

.formulaire-bouton {
  gap: 10px;
  display: flex;
  padding: 8px 25px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.formulaire-text06 {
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

.formulaire-saisie1 {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-text08 {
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

.formulaire-text09 {
  text-decoration: NONE;
}

.formulaire-text10 {
  text-decoration: UNDERLINE;
}
</style>
