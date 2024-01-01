<template>
    <HeaderBreadcrumb />
    <div class="formulaire-container mycontainer--bg mycontainer--ellipsis">
        <div class="formulaire-formulaire">
            <img src="@/assets/payment-corridor/tarifs-1.png" alt="tarifs11288" class="formulaire-tarifs1" />
            <span class="formulaire-text DesktopTitel3">
                <span>Votre formule</span>
            </span>
            <div class="formulaire-abonnement">
                <span class="formulaire-text02 DesktopSubtitlefin">
                    <span>
                        Pack Pro
                    </span><br>
                    <span v-if="isAnnualSubscription">(abonnement annuel)</span>
                </span>
                <span class="formulaire-text04 DesktopSubtitlegras">
                    <span v-if="!isAnnualSubscription">{{ this.packageData.price }} € TTC / mois</span>
                    <span v-else>{{ this.annual_price }} € TTC / mois</span>
                </span>
                <span class="formulaire-text06 CommonBodyGrand">
                    <span></span>
                    <span v-if="!isAnnualSubscription">{{this.credits}} crédits *</span>
                    <span v-else>{{this.credits}} crédits */ mois</span>
                </span>
                <span class="formulaire-text08 CommonBodyPetitGras">
                    <span v-if="!isAnnualSubscription">{{ this.description }}</span>
                    <span v-else>(coût du crédit réduit de 20% + 10% grâce à l’engagement annuel => 1.45 € le crédit)</span>
                </span>
            </div>
            <div class="formulaire-optionannuelle" v-if="!isAnnualSubscription">
                <span class="formulaire-text10 CommonBodyGrand">
                    <span>
                        <span>Optez pour un abonnement annuel</span>
                        <br />
                        <span>{{ this.annual_price }} € TTC / mois</span>
                    </span>
                </span>
                <span class="formulaire-text15 CommonBodyPetitGras">
                    <span class="u-colour-purple">Vous économisez 10 % supplémentaires</span>
                </span>
            </div>



            <div class="d-flex align-items-center">
                <span>Mensuel</span>
                <label for="switch-10" class="gui-switch">
                    <input type="checkbox" role="switch" id="switch-10" v-model="isAnnualSubscription">
                </label>
                <span>Annuel</span>
            </div>


            <div class="formulaire-utilisationcrdits">
                <span class="formulaire-text22 CommonBodyGrandGras">
                    <span>Utilisation des crédits</span>
                </span>
                <div class="formulaire-saisie">
                    <div class="formulaire-info">
                        <img src="@/assets/payment-corridor/Info.svg" alt="InfoI4152" class="formulaire-info1" />
                    </div>
                    <span class="formulaire-text24">
                        <span class="formulaire-text25">
                            Les crédits vous permettent de visualiser les profils en mode
                            nominatif
                        </span>
                        <span class="formulaire-text26">
                            <span>
                                (vous avez alors l’accès aux données personnelles des candidats :
                                nom, données de contact).
                            </span>
                            <br />
                            <span>
                                Une consultation “nominative” d’un profil identifié lors d’une
                                recherche = 5 crédits ; Celle d’un profil ayant postulé à votre
                                annonce = 2 crédits.
                            </span>
                            <br />
                            <span></span>
                        </span>
                        <span class="formulaire-text32">*A noter (</span>
                        <span class="formulaire-text33">pour l’abonnement annuel)</span>
                        <span>
                            : les crédits non-utilisés ne sont pas reportés d’un mois à l’autre.
                        </span>
                    </span>
                </div>
            </div>
            <span class="formulaire-text35">
                <span class="formulaire-text36">
                    A noter
                </span>
                <span>
                    : dans le cadre de cette formule, vous profitez d’une visibilité
                    augmentée et du “zéro publicité”.
                </span>
            </span>
            <div class="formulaire-conditionsrsiliation">
                <span class="formulaire-text38 CommonBodyGrandGras">
                    <span>Conditions de résiliation</span>
                </span>
                <div class="formulaire-saisie1">
                    <div class="formulaire-info2">
                        <img src="@/assets/payment-corridor/Info.svg" alt="InfoI1281" class="formulaire-info3" />
                    </div>
                    <span class="formulaire-text40">
                        <span class="formulaire-text41">
                            Vous pouvez résilier votre contrat sous conditions, telles que
                            définies dans les
                        </span>
                        <span class="formulaire-text42">CGV de Thanks-Boss.</span>
                    </span>
                </div>
            </div>
            <div class="formulaire-cta">
                <button class="formulaire-retour">
                    <div class="formulaire-saisie2">
                        <span class="formulaire-text43 CommonBodyStrong">
                            <span>Retour</span>
                        </span>
                    </div>
                </button>
                <button class="formulaire-continuer" @click="continueToNextPage">
                    <div class="formulaire-saisie3">
                        <span class="formulaire-text45 CommonBodyStrong">
                            <span>Continuer</span>
                        </span>
                    </div>
                </button>
            </div>
        </div>
    </div>
</template>
  
<script>
import { mapMutations } from 'vuex';
import './styles.css';
import HeaderBreadcrumb from '@/components/subscription/HeaderBreadcrumb.vue';
import axios from "@/services/axios.js";

export default {
  name: 'SubscriptionStage2',
  components: {
    HeaderBreadcrumb
  },
  methods: {
    ...mapMutations(['setActiveBreadcrumb']),
    async getOffers(id) {
      try {
        const response = await axios.get("facture/type_produit/"+id);
        this.packageData.credits = response.data.credits;
        this.packageData.price = response.data.prix_ttc;
        const match = response.data.description.match(/\(([^)]+)\)/);
        if (match) {
          const textInsideBrackets = match[1];
          this.description = textInsideBrackets.charAt(0).toUpperCase() + textInsideBrackets.slice(1);
          this.packageData.description = textInsideBrackets.charAt(0).toUpperCase() + textInsideBrackets.slice(1);
        } else {
          this.description = '';
          this.packageData.description = '';
        }
      } catch (error) {
        console.error("Error:", error);
      }
      this.annual_price = this.packageData.price - (this.packageData.price * 0.1);
    },
    continueToNextPage() {
      if (this.selectedSubscriptionType) {
        this.$store.dispatch('setSubscriptionType', this.selectedSubscriptionType);
        this.$store.dispatch('setPackageData', this.packageData);
        console.log("Taking package data to next page:" ,this.$store.state.packageData)
        this.$router.push('/subscriptionStage31');
      }
    },
  },
  created() {
    this.setActiveBreadcrumb('> Votre offre');
    this.getOffers(3);
  },
  data() {
    return {
        packageData: {
        description: null,
        price: null,
        credits: null,
      },
        annual_price:null,
        isAnnualSubscription: false,
    };
  },
  computed: {
    selectedSubscriptionType() {
      return this.isAnnualSubscription ? 'Annuel' : 'Mensuel';
    },
  },
};
</script>

  
<style scoped>
.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 362px, 1246px 516px;
}

/*  Switch */
.gui-switch {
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


    &>input {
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
        border: 1px solid #5073D7;
        ;

        &::before {
            --highlight-size: 0;
            content: "";
            cursor: pointer;
            pointer-events: auto;
            grid-area: track;
            inline-size: var(--thumb-size);
            block-size: var(--thumb-size);
            background: #5073D7;
            border: 1px soldi black;
            border-radius: 50%;
            transform: translateX(var(--thumb-position));

        }

        &:checked::before {
            /* Styles for the circle when the switch is on */
            background: white;
        }

        &:not(:disabled):hover::before {
            --highlight-size: .5rem;
        }

        &:checked {
            background: #5073D7;
            --thumb-position: calc((var(--track-size) - 100%) * var(--isLTR));
        }

        &:indeterminate {
            --thumb-position: calc(calc(calc(var(--track-size) / 2) - calc(var(--thumb-size) / 2)) * var(--isLTR));
        }

    }
}

/* Exported */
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
    padding: 58px 30px;
    align-items: center;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 20px;
    flex-direction: column;
    background-color: var(--dl-color-gray-light);
    margin-bottom: 110px;
}

.formulaire-tarifs1 {
    width: 247px;
    height: 150px;
}

.formulaire-text {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: center;
    line-height: 140.9999966621399%;
}

.formulaire-abonnement {
    gap: 5px;
    display: flex;
    align-items: center;
    flex-direction: column;
}

.formulaire-text02 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: center;
    line-height: normal;
}

.formulaire-text04 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: center;
    line-height: normal;
}

.formulaire-text06 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: center;
    line-height: 140.9999966621399%;
}

.formulaire-text08 {
    color: var(--dl-color-gray_feedback-information);
    height: auto;
    text-align: center;
    line-height: 21px;
}

.formulaire-optionannuelle {
    gap: 5px;
    display: flex;
    padding: 10px 0 0;
    align-items: center;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 1px 0 0;
    flex-direction: column;
}

.formulaire-text10 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: center;
    line-height: 140.9999966621399%;
}

.formulaire-text15 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.formulaire-text16 {
    color: rgba(0, 0, 0, 1);
}

.formulaire-parmoisparan {
    gap: 10px;
    display: flex;
    padding: 5px 10px;
    align-items: center;
    justify-content: center;
}

.formulaire-text18 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.formulaire-switchmensuel {
    width: 52px;
    height: 25px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 1;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-ellipse24 {
    top: 4px;
    left: 4px;
    width: 17px;
    height: 17px;
    position: absolute;
    border-color: rgba(80, 114, 214, 1);
    border-style: solid;
    border-width: 1.0879933834075928px;
}

.formulaire-text20 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.formulaire-text21 {
    color: rgba(0, 0, 0, 1);
}

.formulaire-utilisationcrdits {
    gap: 20px;
    width: 783px;
    display: flex;
    padding: 20px 30px 30px;
    box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
    align-items: flex-end;
    flex-shrink: 0;
    border-color: rgba(80, 114, 214, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-text22 {
    color: var(--dl-color-gray_feedback-information);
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

.formulaire-info {
    width: 26px;
    height: 26px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-info1 {
    left: 0px;
    width: 26px;
    bottom: 0px;
    height: 26px;
    position: absolute;
}

.formulaire-text24 {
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
}

.formulaire-text25 {
    font-weight: 600;
}

.formulaire-text26 {
    font-weight: 300;
}

.formulaire-text32 {
    font-weight: 700;
}

.formulaire-text33 {
    font-weight: 600;
}

.formulaire-text35 {
    color: rgba(0, 0, 0, 1);
    width: 783px;
    height: auto;
    font-size: 18px;
    font-style: SemiBold;
    text-align: center;
    font-family: Outfit;
    font-weight: 600;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-text36 {
    font-weight: 600;
}

.formulaire-conditionsrsiliation {
    gap: 20px;
    width: 784px;
    display: flex;
    padding: 20px 30px 30px;
    box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
    align-items: flex-end;
    flex-shrink: 0;
    border-color: rgba(80, 114, 214, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-text38 {
    color: var(--dl-color-gray_feedback-information);
    height: auto;
    align-self: stretch;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-saisie1 {
    gap: 10px;
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-info2 {
    width: 26px;
    height: 26px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-info3 {
    top: 0px;
    left: 0px;
    width: 26px;
    height: 26px;
    position: absolute;
}

.formulaire-text40 {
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

.formulaire-text41 {
    text-decoration: NONE;
}

.formulaire-text42 {
    text-decoration: UNDERLINE;
}

.formulaire-cta {
    gap: 20px;
    width: 422px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-retour {
    gap: 10px;
    width: 198px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px;
    justify-content: center;
}

.formulaire-saisie2 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text43 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-continuer {
    gap: 10px;
    width: 198px;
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

.formulaire-saisie3 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text45 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}
</style>
  