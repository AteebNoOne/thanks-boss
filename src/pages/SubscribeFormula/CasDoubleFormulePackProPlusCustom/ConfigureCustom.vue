<template>
    <HeaderBreadcrumbFormule />
    <div class="mycontainer--bg mycontainer--ellipsis">
        <div class="formulaire-container">
            <div class="formulaire-formulaire">
                <img src="@/assets/payment-corridor/tarifs-1.png" alt="tarifs14149" class="formulaire-tarifs1" />
                <span class="formulaire-text DesktopTitel3">
                    <span>Votre formule</span>
                </span>
                <div class="formulaire-abonnement">
                    <span class="formulaire-text02 DesktopSubtitlefin">
                        <span>Custom</span>
                    </span>
                    <span class="formulaire-text04 DesktopSubtitlegras">
                        <span>1 crédit : 2 € TTC</span>
                    </span>
                    <span class="formulaire-text06 CommonBodyGrand">
                        <span>(le nombre de crédits reste personnalisable)</span>
                    </span>
                </div>
                <div class="formulaire-utilisationcrdits">
                    <span class="formulaire-text08 CommonBodyGrandGras">
                        <span>Utilisation des crédits</span>
                    </span>
                    <div class="formulaire-saisie">
                        <div class="formulaire-info">
                            <img src="@/assets/Info.png" alt="InfoI4149" class="formulaire-info1" />
                        </div>
                        <span class="formulaire-text10">
                            <span class="formulaire-text11">
                                Les crédits vous permettent de visualiser les profils en mode
                                nominatif

                            </span>
                            <span>
                                <div style="margin-bottom: 16px;">
                                    (vous avez alors l’accès aux données personnelles des candidats :
                                    nom, données de contact).
                                </div>

                                <span>
                                    Une consultation “nominative” d’un profil identifié lors d’une
                                    recherche = 5 crédits ; Celle d’un profil ayant postulé à votre
                                    annonce = 2 crédits.

                                </span>
                            </span>
                        </span>
                    </div>
                </div>
                <span class="formulaire-text16">
                    <span class="formulaire-text17">
                        A noter
                    </span>
                    <span>
                        : à partir de 62 crédits souscrits, vous profiterez d’une visibilité
                        augmentée et du “zéro publicité”.
                    </span>
                </span>
                <div class="formulaire-parametre-rlaformule">
                    <span class="formulaire-text19 DesktopTitel3">
                        <span>Paramétrer la formule</span>
                    </span>
                    <div class="formulaire-ajoutcrdits">
                        <div class="formulaire-nbrecrditsdispo">
                            <div class="formulaire-nombredecrditsdispo">
                                <span class="formulaire-text21 CommonBodyStrong">
                                    <span>
                                        Nombre de crédits à votre disposition :
                                        <span v-html="rawv8d1"></span>
                                    </span>
                                </span>
                                <span class="formulaire-text23 CommonBody"><span>10</span></span>
                            </div>
                        </div>
                        <div class="formulaire-ajouter">
                            <div class="formulaire-frame">
                                <span class="formulaire-text25 CommonBodyStrong">
                                    <span>Ajouter</span>
                                </span>
                                <div class="formulaire-nbre">
                                    <div class="formulaire-chiffre">
                                        <div class="formulaire-saisie1">
                                            <div class="formulaire-text27 CommonBody">
                                                <input class="inner-input" v-model="currentValue">
                                            </div>
                                        </div>
                                    </div>
                                    <button class="formulaire-plus" @click="increaseValue">
                                        <div class="formulaire-saisie2">
                                            <span class="formulaire-text29 CommonBody">+</span>
                                        </div>
                                    </button>
                                </div>
                                <span class="formulaire-text30 CommonBody">
                                    <span>crédits</span>
                                </span>
                            </div>
                            <span class="formulaire-text32 Liennormal u-underline" @click="openOrderReview">
                                <span>Aperçu de la commande</span>
                            </span>
                        </div>
                        <!-- <div class="formulaire-annuler-valider">
                            <div class="formulaire-annuler">
                                <span class="formulaire-text34"><span>Annuler</span></span>
                            </div>
                            <div class="formulaire-valider">
                                <span class="formulaire-text36"><span>Valider</span></span>
                            </div>
                        </div> -->
                    </div>
                    <div class="formulaire-cta">
                        <div class="formulaire-annuler1">
                            <div class="formulaire-saisie3">
                                <span class="formulaire-text38 CommonBodyStrong">
                                    <span>Annuler</span>
                                </span>
                            </div>
                        </div>
                        <div class="formulaire-continuer">
                            <div class="formulaire-saisie4">
                                <span class="formulaire-text40 CommonBodyStrong">
                                    <a href="SubscriptionStage31" class="u-colour-white u-no-underline">Confirmer</a>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <OrderReview ref="orderReviewPopup" />
    </div>
</template>
  
<script>
// import './styles.css';
import { mapMutations } from 'vuex';
import HeaderBreadcrumbFormule from '@/components/subscription/HeaderBreadcrumbFormule.vue';
import OrderReview from '@/components/popups/OrderReview.vue';

export default {
    components: {
        HeaderBreadcrumbFormule,
        OrderReview,
    },
    name: 'ConfigureCustom',
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
        openOrderReview() {
            this.$refs.orderReviewPopup.showPopup();

        },
        increaseValue() {
            // Convert currentValue to a number and increase by 1
            this.currentValue = Number(this.currentValue) + 1;
        },
    },
    created() {
        this.setActiveBreadcrumb('Votre formule');
    },
    data() {
        return {
            currentValue: 20, // Initial value
        };
    }
}

</script>
  
<style scoped>
.inner-input {
    text-align: center;
}

.mycontainer--bg {
    background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 146px, 1246px 612px;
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
    width: 843px;
    height: auto;
    display: flex;
    padding: 58px 30px;
    align-items: center;
    flex-shrink: 0;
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
    align-items: flex-start;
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

.formulaire-text08 {
    color: var(--dl-color-feedback-information);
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
    top: 0px;
    left: 0px;
    width: 26px;
    height: 26px;
    position: absolute;
}

.formulaire-text10 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    flex-grow: 1;
    font-size: 18px;
    font-style: SemiBold;
    text-align: left;
    font-family: Outfit;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-text11 {
    font-weight: 600;
}

.formulaire-text16 {
    color: rgba(0, 0, 0, 1);
    width: 783px;
    height: auto;
    font-size: 18px;
    font-style: SemiBold;
    text-align: center;
    font-family: Outfit;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.formulaire-text17 {
    font-weight: 600;
}

.formulaire-parametre-rlaformule {
    gap: 30px;
    display: flex;
    padding: 20px 0 0;
    align-self: stretch;
    align-items: center;
    flex-direction: column;
}

.formulaire-text19 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: center;
    line-height: 140.9999966621399%;
}

.formulaire-ajoutcrdits {
    gap: 15px;
    display: flex;
    padding: 25px 25px 25px 35px;
    align-self: stretch;
    box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
    align-items: flex-start;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 10px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-nbrecrditsdispo {
    gap: 10px;
    width: 720px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    flex-direction: column;
}

.formulaire-nombredecrditsdispo {
    gap: 10px;
    width: 451px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
}

.formulaire-text21 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text23 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-ajouter {
    gap: 15px;
    width: 720px;
    display: flex;
    padding: 0 0 20px;
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(0, 0, 0, 1);
    border-style: solid;
    border-width: 0 0 1px;
    justify-content: space-between;
}

.formulaire-frame {
    gap: 15px;
    display: flex;
    align-items: center;
}

.formulaire-text25 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-nbre {
    display: flex;
    align-items: center;
}

.formulaire-chiffre {
    gap: 10px;
    width: 41px;
    height: 41px;
    display: flex;
    overflow: hidden;
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px 0 0 5px;
    flex-direction: column;
    justify-content: center;
    background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie1 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text27 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;

}

.formulaire-plus {
    gap: 10px;
    width: 41px;
    height: 41px;
    display: flex;
    overflow: hidden;
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px 1px 1px 0;
    border-radius: 0 5px 5px 0;
    flex-direction: column;
    justify-content: center;
    background-color: var(--dl-color-gray-medium);
}

.formulaire-saisie2 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text29 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text30 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-text32 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-annuler-valider {
    gap: 10px;
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: flex-end;
}

.formulaire-annuler {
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

.formulaire-text34 {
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

.formulaire-valider {
    gap: 10px;
    display: flex;
    padding: 8px 25px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
}

.formulaire-text36 {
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

.formulaire-cta {
    gap: 20px;
    width: 783px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.formulaire-annuler1 {
    gap: 10px;
    width: 380px;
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

.formulaire-saisie3 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text38 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.formulaire-continuer {
    gap: 10px;
    width: 380px;
    display: flex;
    padding: 12px 20px;
    overflow: hidden;
    align-items: center;
    flex-shrink: 0;
    border-radius: 5px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
}

.formulaire-saisie4 {
    gap: 20px;
    display: flex;
    align-items: flex-start;
}

.formulaire-text40 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}
</style>
  