<template>
    <HeaderBreadcrumb />
    <div class="formulaire-container mycontainer--bg mycontainer--ellipsis">
        <div class="formulaire-formulaire">
            <div class="formulaire-payement1">
                <img src="@/assets/payment-corridor/payement-1.png" alt="tarifs11288" class="formulaire-tarifs1" />
            </div>
            <span class="formulaire-text DesktopTitel3">
                <span>Informations de paiement</span>
            </span>
            <div class="formulaire-adresse-modepaiement">
                <!-- <button v-if="!showBillingAddress">AAA</button> -->
                <div class="formulaire-adressedefacturation">
                    <span class="formulaire-text02 DesktopSubtitlefin">
                        <span>Adresse de facturation</span>
                    </span>
                    <div class="adressedefacturation-container">
                        <div class="adressedefacturation-adressedefacturation" v-if="!showBillingAddress">
                            <div class="adressedefacturation-ajouter">
                                <button class="adressedefacturation-button" @click="addAddress">
                                    <span class="adressedefacturation-text2">
                                        <span>Ajouter une adresse</span>
                                    </span>
                                </button>
                            </div>
                            <div class="adressedefacturation-adresse1commandes" v-if="!showBillingAddress"
                                v-for="(address, index) in billingAddress" :key="index">
                                <span class="adressedefacturation-text4 CommonBodyStrong">
                                    <span>Adresse {{ index + 1 }}</span>
                                </span>
                                <div class="adressedefacturation-modifiersupprimer">
                                    <img @click="editAddress(index)" src="../../assets/payment-corridor/Edit.png"
                                        alt="Edit1288" class="adressedefacturation-edit" />
                                    <img @click="handleDelete(index)" src="../../assets/payment-corridor/Delete.png"
                                        alt="Deleteoutline1288" class="adressedefacturation-deleteoutline" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="formulaire-prnom-nom" v-if="showBillingAddress">
                        <div class="formulaire-prnom">
                            <div class="formulaire-saisie">
                                <span class="formulaire-text09 CommonBodyStrong">
                                    <span>Prénom</span>
                                </span>
                                <input v-model="address.firstName" type="text" id="" style="width: 90%;">
                            </div>
                        </div>
                        <div class="formulaire-nom" v-if="showBillingAddress">
                            <div class="formulaire-saisie01 width-grow">
                                <span class="formulaire-text09 CommonBodyStrong">
                                    <span>Nom</span>
                                </span>
                                <input v-model="address.name" type="text" id="">
                            </div>
                        </div>
                    </div>
                    <div class="formulaire-enterprise" v-if="showBillingAddress">
                        <div class="formulaire-saisie02 width-grow">
                            <span class="formulaire-text12 CommonBodyStrong">
                                <span>Entreprise</span>
                            </span>
                            <input v-model="address.business" type="text" id="">
                        </div>
                    </div>
                    <div class="formulaire-adresse" v-if="showBillingAddress">
                        <div class="formulaire-saisie03 width-grow">
                            <span class="formulaire-text15 CommonBodyStrong">
                                <span>Adresse</span>
                            </span>
                            <input v-model="address.address" type="text" id="">
                        </div>
                    </div>
                    <div class="formulaire-cp-ville" v-if="showBillingAddress">
                        <div class="formulaire-cp">
                            <div class="formulaire-saisie04 width-grow">
                                <span class="formulaire-text18 CommonBodyStrong">
                                    <span>CP</span>
                                </span>
                                <input v-model="address.cp" type="text" id="">
                            </div>
                        </div>
                        <div class="formulaire-ville" v-if="showBillingAddress">
                            <div class="formulaire-saisie05 width-grow">
                                <span class="formulaire-text21 CommonBodyStrong">
                                    <span>Ville</span>
                                </span>
                                <input v-model="address.city" type="text" id="">
                            </div>
                        </div>
                    </div>
                    <div class="formulaire-pays" v-if="showBillingAddress">
                        <div class="formulaire-champdeslection">
                            <div class="formulaire-libell">
                                <span class="formulaire-text24 CommonBodyStrong">
                                    <span>Pays</span>
                                </span>
                                <select id="colorSelect" v-model="address.country">
                                    <option value="france" class="custom-option">France</option>
                                    <option value="unitedKingdom" class="custom-option">United Kingdom</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <button class="formulaire-valider" @click="validate" v-if="showBillingAddress">
                        <span class="formulaire-saisie06">
                            <span class="formulaire-text26 CommonBodyStrong">
                                <span>Valider</span>
                            </span>
                        </span>
                    </button>
                </div>
                <div class="formulaire-modedepaiement">
                    <span class="formulaire-text28 DesktopSubtitlefin">
                        <span>Mode de paiement</span>
                    </span>
                    <div class="formulaire-mode-pay-pal">
                        <span class="formulaire-text30 CommonBodyPetit">
                            <span>
                                Lorsque vous payez avec PayPal, vous activez le paiement en un
                                clic. Vous pouvez annuler ou modifier votre offre sans saisir à
                                nouveau vos informations PayPal.
                            </span>
                        </span>
                        <div class="formulaire-mode">
                            <input type="radio" name="styles" id="" checked>
                            <span>PayPal</span>
                        </div>
                    </div>
                    <div class="formulaire-mode">
                        <input type="radio" name="styles" id="">
                        <span>Stripe</span>
                    </div>
                    
                    <div class="formulaire-mode-carte">
                        <div class="formulaire-nom1">
                            <div class="formulaire-saisie07 width-grow">
                                <span class="formulaire-text36 CommonBodyStrong">
                                    <span>
                                        Nom
                                    </span>
                                </span>
                                <input type="text" id="">
                            </div>
                        </div>
                        <div class="formulaire-expire-cvc">
                            <div class="formulaire-expire">
                                <div class="formulaire-saisie08 ">
                                    <span class="formulaire-text09 CommonBodyStrong">
                                        <span>Expire</span>
                                    </span>
                                    <input type="text" id="" placeholder="MM/AA" class="width-grow">
                                </div>
                            </div>
                            <div class="formulaire-cvccvv">
                                <div class="formulaire-saisie09 ">
                                    <span class="formulaire-text43 CommonBodyStrong">
                                        <span>CVC / CVV</span>
                                    </span>

                                    <input type="text" id="" placeholder="3 chiffres" style="width: 50%;">
                                </div>
                            </div>
                        </div>
                        <div class="formulaire-n-carte">
                            <div class="formulaire-saisie10 width-grow">
                                <span class="formulaire-text47 CommonBodyStrong">
                                    <span>N° carte</span>
                                </span>
                                <input type="text" id="" placeholder="1234 5678 9012 3456">
                            </div>
                        </div>

                    </div>
                    <button class="formulaire-valider1">
                        <span class="formulaire-saisie11">
                            <span class="formulaire-text53 CommonBodyStrong">
                                Valider
                            </span>>
                        </span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script>
import './styles.css';
import HeaderBreadcrumb from '@/components/subscription/HeaderBreadcrumb.vue';
import { mapMutations } from 'vuex';
export default {
    name: 'SubscriptionStage31',
    components: {
        HeaderBreadcrumb
    },
    created() {
        this.setActiveBreadcrumb('> Informations de paiement');
    },
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
        handleDelete(index) {
            this.billingAddress.splice(index, 1);
            if (this.billingAddress.length === 0) {
                this.showBillingAddress = !this.showBillingAddress
                this.address = {
                    firstName: '',
                    name: '',
                    business: '',
                    address: '',
                    cp: '',
                    city: '',
                    country: ''
                }
            }
        },
        validate() {
            if (this.AddOrEdit) {
                this.billingAddress.push(this.address);
            } else {
                this.billingAddress[this.EditIndex] = this.address
            }
            this.showBillingAddress = !this.showBillingAddress;
        },
        addAddress() {
            this.showBillingAddress = !this.showBillingAddress;
            this.address = {
                firstName: '',
                name: '',
                business: '',
                address: '',
                cp: '',
                city: '',
                country: ''
            }
            this.AddOrEdit = true;
        },
        editAddress(index) {
            this.address = {
                firstName: this.billingAddress[index].firstName,
                name: this.billingAddress[index].name,
                business: this.billingAddress[index].business,
                address: this.billingAddress[index].address,
                cp: this.billingAddress[index].cp,
                city: this.billingAddress[index].city,
                country: this.billingAddress[index].country
            }
            this.showBillingAddress = !this.showBillingAddress;
            this.AddOrEdit = false;
            this.EditIndex = index;

        }
    },
    data() {
        return {
            // ...other data properties
            showBillingAddress: true, // This will show the billing address by default
            billingAddress: [],
            address: {
                firstName: '',
                name: '',
                business: '',
                address: '',
                cp: '',
                city: '',
                country: ''
            },
            AddOrEdit: true,
            EditIndex: 0,
        }
    }
}

</script>
  
<style scoped>
/* Address */
.adressedefacturation-container {
    width: 100%;
    display: flex;
    overflow: auto;
    align-items: center;
    flex-direction: column;
}

.adressedefacturation-adressedefacturation {
    gap: 20px;
    width: 100%;
    height: auto;
    display: flex;
    padding: 0 0 25px;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 0 0 1px;
    flex-direction: column;
}

.adressedefacturation-text {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: normal;
}

.adressedefacturation-ajouter {
    gap: 10px;
    width: 624px;
    height: 41px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    flex-direction: column;
}

.adressedefacturation-button {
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

.adressedefacturation-text2 {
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

.adressedefacturation-adresse1commandes {
    gap: 81px;
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.adressedefacturation-text4 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.adressedefacturation-modifiersupprimer {
    gap: 25px;
    width: 102px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: flex-end;
}

.adressedefacturation-edit {
    width: 25px;
    height: 26px;
}

.adressedefacturation-deleteoutline {
    width: 26px;
    height: 26px;
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 362px, 1246px 616px;
}

input[type="radio"] {
    height: 1.2rem;
    width: 1.2rem;
    accent-color: black;
    cursor: pointer;
    margin-right: 4px;
    margin-bottom: 2px;
}

input:focus {
    outline: none;
}



input {
    flex-grow: 1;
}

.width-grow {
    width: 100%;
}

select {
    width: 222px;
    background-color: white;
    border: none;
    border-radius: 4px;

    -webkit-appearance: none;
    /* Removes default styling for WebKit browsers */
    -moz-appearance: none;
    /* Removes default styling for Mozilla browsers */
    appearance: none;
    /* Removes default styling */
    background: url('@/assets/payment-corridor/triangle.png') no-repeat;
    background-position: right 10px center;
    background-size: 21px;
    padding-left: 8px;
    padding-top: 2px;
}

#default {
    background: red;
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
    margin-bottom: 130px;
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

.formulaire-adresse-modepaiement {
    gap: 40px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-adressedefacturation {
    gap: 20px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-text02 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: normal;
}

.formulaire-adresse1supprimer {
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-text04 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-prnom-nom {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-prnom {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text06 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text08 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-nom {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie01 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text09 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text11 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-enterprise {
    gap: 10px;
    width: 624px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie02 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text12 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text14 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-adresse {
    gap: 10px;
    width: 624px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie03 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text15 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text17 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-cp-ville {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-cp {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie04 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text18 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text20 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-ville {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie05 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text21 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text23 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-pays {
    gap: 10px;

    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: center;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-champdeslection {
    gap: 150px;
    width: 271px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-libell {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text24 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-polygon1 {
    width: 21px;
    height: 16px;
}

.formulaire-valider {
    gap: 10px;
    width: 623px;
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

.formulaire-saisie06 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text26 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-modedepaiement {
    gap: 20px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.formulaire-text28 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: normal;
}

.formulaire-mode-pay-pal {
    width: 624px;
    height: 88px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-text30 {
    top: 46px;
    color: rgba(0, 0, 0, 1);
    width: 625px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 21px;
}

.formulaire-pay-pal {
    gap: 10px;
    top: 0px;
    left: 0px;
    width: 535px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.formulaire-radiobuttonchecked {
    width: 26px;
    height: 26px;
}

.formulaire-text32 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-mode {
    gap: 10px;
    display: flex;
    align-items: center;
}

.formulaire-radiobuttonunchecked {
    width: 26px;
    height: 26px;
}

.formulaire-text34 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-mode-carte {
    width: 624px;
    height: 213.00048828125px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-nom1 {
    gap: 10px;
    top: 164.00048828125px;
    left: 0px;
    width: 624px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie07 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text36 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text38 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-expire-cvc {
    gap: 20px;
    top: 95px;
    left: 0px;
    width: 624px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.formulaire-expire {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie08 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text39 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text41 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-cvccvv {
    gap: 10px;
    width: 302px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie09 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text43 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text45 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-n-carte {
    gap: 10px;
    top: 26px;
    left: 0px;
    width: 624px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 5px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie10 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text47 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
    font-weight: 600;
}

.formulaire-text49 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-radiobuttonunchecked1 {
    width: 26px;
    height: 26px;
}

.formulaire-text51 {
    color: rgba(0, 0, 0, 1);
    width: 499px;
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-valider1 {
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

.formulaire-saisie11 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text53 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}
</style>
  