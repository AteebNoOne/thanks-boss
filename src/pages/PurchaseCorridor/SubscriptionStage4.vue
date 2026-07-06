<template>
  <HeaderBreadcrumb />
  <LoadingBar :loading="loading"></LoadingBar>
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
        <span>Résumé de la commande</span>
      </span>
      <div class="formulaire-dtails">
        <div class="formulaire-objetdecommande">
          <div class="formulaire-abonnement">
            <span class="formulaire-text02 CommonBodyGrand">
              <span>
                {{
                  $store.state.selectedSubscriptionType.toLowerCase() ===
                  "mensuel"
                    ? "Pack Pro (abonnement mensuel)"
                    : "Pack Pro (abonnement annuel)"
                }}
              </span>
            </span>
            <span class="formulaire-text04 CommonBody">
              <span>
                {{
                  $store.state.selectedSubscriptionType.toLowerCase() ===
                  "mensuel"
                    ? $store.state.packageData.credits + " credits"
                    : $store.state.packageData.credits * 12 + " credits"
                }}
              </span>
            </span>
          </div>
          <span class="formulaire-text18 CommonBodyGrandGras">
            <span>
              {{
                $store.state.selectedSubscriptionType.toLowerCase() ===
                "mensuel"
                  ? Math.round($store.state.packageData.price * 10) / 10 + " €"
                  : Math.round(
                      ($store.state.packageData.price -
                        $store.state.packageData.price * 0.1) *
                        12 *
                        10
                    ) /
                      10 +
                    " €"
              }}
            </span>
          </span>
        </div>
        <div class="formulaire-soustotal-tva">
          <div class="formulaire-soustotal">
            <span class="formulaire-text08 CommonBodyGrandGras">
              <span>Sous-total</span>
            </span>
            <span class="formulaire-text18 CommonBodyGrandGras">
              {{
                $store.state.selectedSubscriptionType.toLowerCase() ===
                "mensuel"
                  ? Math.round($store.state.packageData.price * 10) / 10 + " €"
                  : Math.round(
                      ($store.state.packageData.price -
                        $store.state.packageData.price * 0.1) *
                        12 *
                        10
                    ) /
                      10 +
                    " €"
              }}
            </span>
          </div>
          <div class="formulaire-tva">
            <span class="formulaire-text12 CommonBody">
              <span>Dont TVA 20%</span>
            </span>
            <span class="formulaire-text14 CommonBody">
              {{
                $store.state.selectedSubscriptionType.toLowerCase() ===
                "mensuel"
                  ? Math.round($store.state.packageData.price * 0.2 * 10) / 10 +
                    " €"
                  : Math.round(
                      ($store.state.packageData.price -
                        $store.state.packageData.price * 0.1) *
                        12 *
                        0.2 *
                        10
                    ) /
                      10 +
                    " €"
              }}
            </span>
          </div>
        </div>
        <div class="formulaire-total">
          <span class="formulaire-text16 CommonBodyGrandGras">
            <span>Montant total dû</span>
          </span>
          <span class="formulaire-text18 CommonBodyGrandGras">
            {{
              $store.state.selectedSubscriptionType.toLowerCase() === "mensuel"
                ? Math.round(
                    ($store.state.packageData.price +
                      $store.state.packageData.price * 0.2) *
                      10
                  ) /
                    10 +
                  " € TTC"
                : Math.round(
                    ($store.state.packageData.price -
                      $store.state.packageData.price * 0.1 +
                      ($store.state.packageData.price -
                        $store.state.packageData.price * 0.1) *
                        0.2) *
                      12 *
                      10
                  ) /
                    10 +
                  " € TTC"
            }}
          </span>
        </div>
        <div class="formulaire-accepter-cgu">
          <label class="custom-checkbox">
            <input
              type="checkbox"
              id="myCheckbox"
              v-model="checkboxChecked"
              @change="switchAgreement"
            />
            <span class="checkmark"></span>
          </label>
          <span class="formulaire-text20">
            <span class="formulaire-text21"> J&rsquo;accepte les </span>
            <span class="formulaire-text22">
              Conditions générales d&rsquo;utilisation
            </span>
            <span>de Thanks-Boss.</span>
          </span>
        </div>
        <div v-if="$store.state.selectedPaymentMode === 'stripe' && agreement">
          <button
            class="formulaire-payer"
            :disabled="!agreement"
            :onclick="pay"
          >
            <div class="formulaire-saisie">
              <span class="formulaire-text24 CommonBodyStrong">
                <span>Payer</span>
              </span>
            </div>
          </button>
          <stripe-checkout
            ref="checkoutRef"
            mode="subscription"
            :pk="publishableKey"
            :line-items="lineItems"
            :success-url="successURL"
            :cancel-url="cancelURL"
            @loading="(v) => (loading = v)"
          />
        </div>
      </div>
      <div
        v-if="$store.state.selectedPaymentMode === 'paypal' && agreement"
        id="paypal-button-container"
        style="width: 100%"
      ></div>
    </div>
  </div>
</template>

<script>
import "./styles.css";
import { mapMutations } from "vuex";
import HeaderBreadcrumb from "@/components/subscription/HeaderBreadcrumb.vue";
import { VueStripeCheckout as StripeCheckout } from "@vue-stripe/vue-stripe";
import LoadingBar from "../../components/popups/LoadingBar.vue"
export default {
  components: {
    HeaderBreadcrumb,
    StripeCheckout,
    LoadingBar
  },
  name: "SubscriptionStage4",
  methods: {
    ...mapMutations(["setActiveBreadcrumb"]),
    switchAgreement() {
      this.agreement = this.checkboxChecked;
      if (
        this.$store.state.selectedPaymentMode === "paypal" &&
        this.agreement
      ) {
        this.$nextTick(() => {
          this.initializePaypalButton();
        });
        if (
          this.$store.state.selectedSubscriptionType.toLowerCase() === "mensuel"
        ) {
          this.plan_id = process.env.VUE_APP_PAYPAL_PLAN_ID_MONTHLY;
        } else {
          this.plan_id = process.env.VUE_APP_PAYPAL_PLAN_ID_YEARLY;
        }
      } else if (
        this.$store.state.selectedPaymentMode === "stripe" &&
        this.agreement
      ) {
        if (
          this.$store.state.selectedSubscriptionType.toLowerCase() === "mensuel"
        ) {
          console.log("It is mensuel");
          this.lineItems[0].price = process.env.VUE_APP_STRIPE_MONTHLY;
        } else {
          this.lineItems[0].price = process.env.VUE_APP_STRIPE_YEARLY;
        }
      }
    },
    pay() {
      this.$refs.checkoutRef.redirectToCheckout();
    },
    initializePaypalButton() {
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.VUE_APP_PAYPAL_CLIENT_ID}&vault=true&intent=subscription`;
      script.async = true;
      script.onload = () => {
        this.renderPaypalButton();
      };
      document.head.appendChild(script);
    },
    renderPaypalButton() {
      paypal
        .Buttons({
          createSubscription: (data, actions) => {
            return actions.subscription.create({
              plan_id: this.plan_id,
            });
          },
          onApprove: (data, actions) => {
            this.handleSubscriptionApproval(data.subscriptionID);
          },
        })
        .render("#paypal-button-container");
    },
    handleSubscriptionApproval(subscriptionID) {
      this.$store.dispatch("setPaymentSuccess", this.status);
      this.$router.push("/subscriptionStage5");
    },
  },
  created() {
    console.log(this.$store.state.packageData);
    if (
      !this.$store.state.packageData.price ||
      !this.$store.state.packageData.description ||
      !this.$store.state.packageData.credits
    ) {
      this.$router.push("/subscriptionStage2");
    }
    // console.log(
    //   "Selected subscription type:",
    //   this.$store.state.selectedSubscriptionType
    // );
    // console.log("Payment mode:", this.$store.state.selectedPaymentMode);
    this.setActiveBreadcrumb("> Résumé de la commande");
    // console.log("Key:",this.publishableKey);
    // console.log("Success:",this.successURL);
    // console.log("Cancel:",this.cancelURL);
    // console.log("Monthly Price ID:", process.env.VUE_APP_STRIPE_MONTHLY);
    // console.log("Yearly Price ID:", process.env.VUE_APP_STRIPE_YEARLY);
  },
  data() {
    this.publishableKey = process.env.VUE_APP_STRIPE_PK;
    this.successURL = process.env.VUE_APP_STRIPE_successURL;
    this.cancelURL = process.env.VUE_APP_STRIPE_cancelURL;
    return {
      stripe_initiated: true,
      plan_id: null,
      loading: false,
      lineItems: [
        {
          price: "",
          quantity: 1,
        },
      ],
      checkboxChecked: false,
      agreement: false,
    };
  },
};
</script>

<style scoped>
.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 516px;
}

/* Checkbox */
/* Hide the default checkbox */

.custom-checkbox {
  display: flex;
  align-items: top;
  margin-top: 2px;
}

.custom-checkbox input[type="checkbox"] {
  display: none;
}

/* Create a custom checkbox */
.custom-checkbox .checkmark {
  display: inline-block;
  width: 19px;
  height: 19px;

  border: 2px solid #000000;
  border-radius: 3px;
  /* Black border */
  position: relative;
}

/* Style for when the checkbox is checked - custom tick color */
.custom-checkbox input[type="checkbox"]:checked + .checkmark::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 1px;
  width: 6px;
  height: 12px;
  border: solid black;
  /* Change the color as needed */
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
}

/* Exproted */
.formulaire-container {
  width: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
}

.formulaire-formulaire {
  gap: 20px;
  width: 844px;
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

.formulaire-dtails {
  gap: 40px;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
}

.formulaire-objetdecommande {
  gap: 20px;
  width: 624px;
  display: flex;
  padding: 0 0 25px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  justify-content: space-between;
}

.formulaire-abonnement {
  gap: 5px;
  width: 390px;
  height: 77px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formulaire-text02 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text04 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text06 {
  color: rgba(0, 0, 0, 1);
  width: 84px;
  height: auto;
  text-align: right;
  line-height: 140.9999966621399%;
}

.formulaire-soustotal-tva {
  gap: 20px;
  width: 624px;
  display: flex;
  padding: 0 0 25px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  flex-direction: column;
}

.formulaire-soustotal {
  gap: 20px;
  width: 624px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
}

.formulaire-text08 {
  color: rgba(0, 0, 0, 1);
  width: 499px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text10 {
  color: rgba(0, 0, 0, 1);
  width: 84px;
  height: auto;
  text-align: right;
  line-height: 140.9999966621399%;
}

.formulaire-tva {
  gap: 20px;
  width: 624px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
}

.formulaire-text12 {
  color: rgba(0, 0, 0, 1);
  width: 499px;
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text14 {
  color: rgba(0, 0, 0, 1);
  width: 84px;
  height: auto;
  text-align: right;
  line-height: 140.9999966621399%;
}

.formulaire-total {
  gap: 20px;
  width: 624px;
  display: flex;
  padding: 0 0 25px;
  align-items: flex-start;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 0 0 1px;
  justify-content: space-between;
}

.formulaire-text16 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text18 {
  color: rgba(0, 0, 0, 1);
  width: 139px;
  height: auto;
  text-align: right;
  line-height: 140.9999966621399%;
}

.formulaire-accepter-cgu {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-checkbox {
  width: 26px;
  height: 26px;
}

.formulaire-text20 {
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

.formulaire-text21 {
  text-decoration: NONE;
}

.formulaire-text22 {
  text-decoration: UNDERLINE;
}

.formulaire-payer {
  gap: 10px;
  width: 624px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-radius: 5px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
  border: none;
}

.formulaire-saisie {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.formulaire-text24 {
  color: rgba(255, 255, 255, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}
</style>
