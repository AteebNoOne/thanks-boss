<template>
    <HeaderBreadcrumbFormule />
    <div class="mycontainer--bg mycontainer--ellipsis">
        <div class="formulaire-container">
            <div class="formulaire-formulaire">
                <div class="formulaire-payement1">
                    <div class="formulaire-layer2">
                        <img src="@/assets/payment-corridor/payement-1.png" alt="shape4149" class="" />
                    </div>
                </div>
                <span class="formulaire-text DesktopTitel3">
                    <span>Résumé de la commande</span>
                </span>
                <div class="formulaire-dtails">
                    <div class="formulaire-objet-sdecommande">
                        <div class="formulaire-objetdecommande1">
                            <div class="formulaire-crdits">
                                <span class="formulaire-text02 CommonBodyGrand">
                                    <span>20 crédits</span>
                                </span>
                                <span class="formulaire-text04 CommonBody">
                                    <span>(Prix unitaire : 2 € TTC )</span>
                                </span>
                            </div>
                            <span class="formulaire-text06 CommonBodyGrand">
                                <span>40€</span>
                            </span>
                        </div>
                    </div>
                    <div class="formulaire-soustotal-tva">
                        <div class="formulaire-soustotal">
                            <span class="formulaire-text08 CommonBodyGrandGras">
                                <span>Sous-total</span>
                            </span>
                            <span class="formulaire-text10 CommonBodyGrand">
                                <span>40€</span>
                            </span>
                        </div>
                        <div class="formulaire-tva">
                            <span class="formulaire-text12 CommonBody">
                                <span>dont TVA 20%</span>
                            </span>
                            <span class="formulaire-text14 CommonBody"><span>8 €</span></span>
                        </div>
                    </div>
                    <div class="formulaire-total">
                        <span class="formulaire-text16 CommonBodyGrandGras">
                            <span>Montant total dû</span>
                        </span>
                        <span class="formulaire-text18 CommonBodyGrandGras">
                            <span>40€ TTC</span>
                        </span>
                    </div>
                    <div class="formulaire-accepter-cgu">
                        <label class="custom-checkbox">
                            <input type="checkbox" id="myCheckbox">
                            <span class="checkmark"></span>
                        </label>
                        <span class="formulaire-text20">
                            <span class="formulaire-text21">
                                J’accepte les
                            </span>
                            <span class="formulaire-text22">
                                Conditions générales d’utilisation
                            </span>
                            <span>de Thanks-Boss.</span>
                        </span>
                    </div>
                    <div class="formulaire-payer">
                        <div class="formulaire-saisie">
                            <span class="formulaire-text24 CommonBodyStrong">
                                <span>Payer</span>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>
  
<script>
// import './styles.css';
import { mapMutations } from 'vuex';
import HeaderBreadcrumbFormule from '@/components/subscription/HeaderBreadcrumbFormule.vue';


export default {
    components: {
        HeaderBreadcrumbFormule,
    },
    name: 'ConfigureCustomSummary',
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
    },
    created() {
        this.setActiveBreadcrumb('> Résumé de la commande');
    },
}

</script>
  
<style scoped>
.mycontainer--bg {
    background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 146px, 1246px 508px;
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

.formulaire-objet-sdecommande {
    gap: 10px;
    display: flex;
    padding: 0 0 25px;
    align-items: flex-start;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 0 0 1px;
    flex-direction: column;
}

.formulaire-objetdecommande1 {
    gap: 20px;
    width: 624px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-crdits {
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
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text18 {
    color: rgba(0, 0, 0, 1);
    width: 106px;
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
  