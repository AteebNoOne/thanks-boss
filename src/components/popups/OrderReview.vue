<template>
    <div class="modal-overlay" v-if="isVisible">
        <div class="paramtrer-customaperucommande-container">
            <div class="paramtrer-customaperucommande-paramtrer-customaperucommande">
                <div class="paramtrer-customaperucommande-formulaire">
                    <div class="paramtrer-customaperucommande-payement1">
                        <div class="paramtrer-customaperucommande-layer2">
                            <img src="@/assets/payment-corridor/payement-1.png" alt="Vector4155"
                                class="paramtrer-customaperucommande-vector19" />
                        </div>
                    </div>
                    <span class="paramtrer-customaperucommande-text DesktopTitel3">
                        <span>Aperçu de la commande</span>
                    </span>
                    <div class="paramtrer-customaperucommande-dtails">
                        <div class="paramtrer-customaperucommande-objet-sdecommande">
                            <div class="paramtrer-customaperucommande-objetdecommande1">
                                <div class="paramtrer-customaperucommande-crdits">
                                    <span class="paramtrer-customaperucommande-text02 CommonBodyGrand">
                                        <span>20 crédits</span>
                                    </span>
                                    <span class="paramtrer-customaperucommande-text04 CommonBody">
                                        <span>(Prix unitaire : 2 € TTC )</span>
                                    </span>
                                </div>
                                <span class="paramtrer-customaperucommande-text06 CommonBodyGrand">
                                    <span>40€</span>
                                </span>
                            </div>
                        </div>
                        <div class="paramtrer-customaperucommande-soustotal-tva">
                            <div class="paramtrer-customaperucommande-soustotal">
                                <span class="paramtrer-customaperucommande-text08 CommonBodyGrandGras">
                                    <span>Sous-total</span>
                                </span>
                                <span class="paramtrer-customaperucommande-text10 CommonBodyGrand">
                                    <span>40€</span>
                                </span>
                            </div>
                            <div class="paramtrer-customaperucommande-tva">
                                <span class="paramtrer-customaperucommande-text12 CommonBody">
                                    <span>dont TVA 20%</span>
                                </span>
                                <span class="paramtrer-customaperucommande-text14 CommonBody">
                                    <span>8 €</span>
                                </span>
                            </div>
                        </div>
                        <div class="paramtrer-customaperucommande-total">
                            <span class="paramtrer-customaperucommande-text16 CommonBodyGrandGras">
                                <span>Montant total dû</span>
                            </span>
                            <span class="paramtrer-customaperucommande-text18 CommonBodyGrandGras">
                                <span>40€ TTC</span>
                            </span>
                        </div>
                        <div class="paramtrer-customaperucommande-commander">
                            <div class="paramtrer-customaperucommande-saisie">
                                <span class="paramtrer-customaperucommande-text20 CommonBodyStrong">
                                    <span>Commander</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="paramtrer-customaperucommande-fermer">
                    <div class="paramtrer-customaperucommande-croix" @click="close">
                        <img src="@/assets/payment-corridor/petit.png" alt="MultiplyI4155"
                            class="paramtrer-customaperucommande-multiply" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script>
export default {
    name: 'OrderReview',

    data() {
        return {
            isVisible: false, // Initially not visible
        };
    },
    methods: {
        close() {
            this.isVisible = false; // Hide the popup
        },
        showPopup() {
            this.isVisible = true; // Show the popup
        }
    }
}
</script>
  
<style scoped>
/* Popups  */
.modal-overlay {
    position: fixed;
    top: 50%;
    left: 0;
    width: 100%;
    height: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

/* Exported */
.paramtrer-customaperucommande-container {
    width: 843px;
    display: flex;
    overflow: auto;
    min-height: 100vh;
    align-items: center;
    flex-direction: column;

}

.paramtrer-customaperucommande-paramtrer-customaperucommande {
    width: 100%;
    height: 813px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 20px;
    background-color: var(--dl-color-gray-light);
}

.paramtrer-customaperucommande-formulaire {
    gap: 20px;
    top: 94px;
    left: 0px;
    width: 844px;
    display: flex;
    padding: 0 110px 58px;
    position: absolute;
    align-items: flex-start;
    border-radius: 0 0 20px 20px;
    flex-direction: column;
}

.paramtrer-customaperucommande-payement1 {
    width: 247px;
    height: 132.79458618164062px;
    display: flex;
    overflow: hidden;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.paramtrer-customaperucommande-layer2 {

    width: 246.00485229492188px;
    height: 131.79945373535156px;
    display: flex;

}

.paramtrer-customaperucommande-shape {
    top: -9.094947017729282e-13px;
    left: 88.0234375px;
    width: 87px;
    height: 131px;
    position: absolute;
}

.paramtrer-customaperucommande-shape1 {
    top: 5.04931640625px;
    left: 144.869140625px;
    width: 30px;
    height: 72px;
    position: absolute;
}

.paramtrer-customaperucommande-vector {
    top: 18.14453125px;
    left: 94.548828125px;
    width: 42px;
    height: 37px;
    position: absolute;
}

.paramtrer-customaperucommande-group {
    top: 63.9443359375px;
    left: 94.57421875px;
    width: 42.244140625px;
    height: 55.52544403076172px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-vector01 {
    top: 0px;
    left: 0px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector02 {
    top: -9.094947017729282e-13px;
    left: 30.751953125px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector03 {
    top: -9.094947017729282e-13px;
    left: 15.375px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector04 {
    top: 14.19580078125px;
    left: 0px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector05 {
    top: 14.19580078125px;
    left: 15.375px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector06 {
    top: 29.0068359375px;
    left: 0.005859375px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-vector07 {
    top: 29.0068359375px;
    left: 15.375px;
    width: 11px;
    height: 11px;
    position: absolute;
}

.paramtrer-customaperucommande-lowerbuttons {
    top: 46.93408203125px;
    left: 4.333984375px;
    width: 22.531259536743164px;
    height: 8.591360092163086px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-vector08 {
    top: 0.03857421875px;
    left: 0px;
    width: 7px;
    height: 8px;
    position: absolute;
}

.paramtrer-customaperucommande-vector09 {
    top: -9.094947017729282e-13px;
    left: 11.0390625px;
    width: 11px;
    height: 9px;
    position: absolute;
}

.paramtrer-customaperucommande-creditcard {
    top: 76.978515625px;
    left: 123.5625px;
    width: 93.37749481201172px;
    height: 54.69281005859375px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-shape2 {
    top: 0px;
    left: 0px;
    width: 93px;
    height: 55px;
    position: absolute;
}

.paramtrer-customaperucommande-vector10 {
    top: 31.1943359375px;
    left: 8.35546875px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-vector11 {
    top: 31.1943359375px;
    left: 24.439453125px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-vector12 {
    top: 40.865234375px;
    left: 8.333984375px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-vector13 {
    top: 40.865234375px;
    left: 24.494140625px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-vector14 {
    top: 31.1943359375px;
    left: 40.681640625px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-vector15 {
    top: 31.1943359375px;
    left: 56.689453125px;
    width: 13px;
    height: 6px;
    position: absolute;
}

.paramtrer-customaperucommande-shape3 {
    top: 0.01806640625px;
    left: 84.384765625px;
    width: 9px;
    height: 55px;
    position: absolute;
}

.paramtrer-customaperucommande-group1 {
    top: 6.96728515625px;
    left: 71.17578125px;
    width: 8.432158470153809px;
    height: 14.611946105957031px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-vector16 {
    top: 0px;
    left: 0px;
    width: 8px;
    height: 15px;
    position: absolute;
}

.paramtrer-customaperucommande-group2 {
    top: 11.6083984375px;
    left: 8.4609375px;
    width: 13.553780555725098px;
    height: 12.137371063232422px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-vector17 {
    top: 0px;
    left: 0px;
    width: 14px;
    height: 12px;
    position: absolute;
}

.paramtrer-customaperucommande-group3 {
    top: 95.755859375px;
    left: 22.17578125px;
    width: 82.4654541015625px;
    height: 36.014949798583984px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 1;
}

.paramtrer-customaperucommande-shape4 {
    top: -9.094947017729282e-13px;
    left: 35.06640625px;
    width: 47px;
    height: 36px;
    position: absolute;
}

.paramtrer-customaperucommande-vector18 {
    top: 4.642578125px;
    left: 38.060546875px;
    width: 37px;
    height: 26px;
    position: absolute;
}

.paramtrer-customaperucommande-shape5 {
    top: 22.0244140625px;
    left: 0px;
    width: 51px;
    height: 14px;
    position: absolute;
}

.paramtrer-customaperucommande-vector19 {

    width: 246px;

}

.paramtrer-customaperucommande-text {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: center;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-dtails {
    gap: 40px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.paramtrer-customaperucommande-objet-sdecommande {
    gap: 10px;
    display: flex;
    padding: 0 0 25px;
    align-items: flex-start;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 0 0 1px;
    flex-direction: column;
}

.paramtrer-customaperucommande-objetdecommande1 {
    gap: 20px;
    width: 624px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.paramtrer-customaperucommande-crdits {
    gap: 5px;
    width: 390px;
    height: 77px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    flex-direction: column;
}

.paramtrer-customaperucommande-text02 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    align-self: stretch;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-text04 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    align-self: stretch;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-text06 {
    color: rgba(0, 0, 0, 1);
    width: 84px;
    height: auto;
    text-align: right;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-soustotal-tva {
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

.paramtrer-customaperucommande-soustotal {
    gap: 20px;
    width: 624px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.paramtrer-customaperucommande-text08 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-text10 {
    color: rgba(0, 0, 0, 1);
    width: 84px;
    height: auto;
    text-align: right;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-tva {
    gap: 20px;
    width: 624px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.paramtrer-customaperucommande-text12 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-text14 {
    color: rgba(0, 0, 0, 1);
    width: 84px;
    height: auto;
    text-align: right;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-total {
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

.paramtrer-customaperucommande-text16 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-text18 {
    color: rgba(0, 0, 0, 1);
    width: 106px;
    height: auto;
    text-align: right;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-commander {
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

.paramtrer-customaperucommande-saisie {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.paramtrer-customaperucommande-text20 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.paramtrer-customaperucommande-fermer {
    gap: 10px;
    top: 0px;
    left: 0px;
    width: 844px;
    display: flex;
    padding: 25px 30px;
    overflow: hidden;
    position: absolute;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 20px 20px 0 0;
    justify-content: flex-end;
    background-color: #F5F5F5;
}

.paramtrer-customaperucommande-croix {
    width: 44px;
    height: 44px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.paramtrer-customaperucommande-multiply {
    top: 0px;
    left: 0px;
    width: 30px;

    position: absolute;
}
</style>
  