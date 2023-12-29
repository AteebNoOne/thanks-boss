<template>
    <div class="modal-overlay" v-if="isVisible">
        <div class="infobulleniveauxdexprience-container">
            <div class="infobulleniveauxdexprience-infobulleniveauxdexprience">
                <div class="infobulleniveauxdexprience-croixpetit" @click="close">
                    <img src="../../assets/popups/petit.png" alt="MultiplyI2867"
                        class="infobulleniveauxdexprience-multiply" />
                </div>
                <span class="infobulleniveauxdexprience-text CommonBodyGrandGras">
                    <span>Alternant / Junior / Confirmé / Sénior</span>
                </span>
                <div class="infobulleniveauxdexprience-saisie">
                    <div class="infobulleniveauxdexprience-info">
                        <img src="../../assets/popups/Info.png" alt="InfoI2867" class="infobulleniveauxdexprience-info1" />
                    </div>
                    <span class="infobulleniveauxdexprience-text02">
                        <span class="infobulleniveauxdexprience-text03">
                            <span>
                                On parle des niveaux de compétences professionnelles couramment
                                définis sur la base du nombre d’années d’expérience. Thanks-Boss en
                                indentifie quatre :
                            
                            </span>
                            <br />
                            <ul class="infobulleniveauxdexprience-list">
                                <li>Alternant : 0-1 an</li>
                                <li>Junior : 2-4 ans</li>
                                <li>Confirmé : 5-9 ans</li>
                                <li>Senior : +10 ans</li>
                            </ul>
                        </span>
                        <span class="infobulleniveauxdexprience-text15">A noter :</span>
                        <span>
                            au-delà de la durée d’expérience, d’autres critères entrent en jeu.
                            Une grille officielle n’existe pas et chaque employeur a ses propres
                            critères d’évaluation.
                        </span>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script>
export default {
    name: 'TooltipExperienceLevels',

    data() {
        return {
            isVisible: false, // This controls the visibility
        };
    },
    methods: {
        close() {
            this.isVisible = false; // Hide the popup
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
.infobulleniveauxdexprience-container {
    width: 100%;
    display: flex;
    overflow: auto;
    min-height: 100vh;
    align-items: center;
    flex-direction: column;
}

.infobulleniveauxdexprience-infobulleniveauxdexprience {
    gap: 20px;
    width: 539px;
    height: auto;
    display: flex;
    padding: 20px 30px 30px;
    box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
    align-items: flex-end;
    flex-shrink: 0;
    border-color: rgba(80, 114, 214, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 20px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.infobulleniveauxdexprience-croixpetit {
    width: 26px;
    height: 26px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.infobulleniveauxdexprience-multiply {
    top: 0px;
    left: 0px;
    width: 26px;
    height: 26px;
    position: absolute;
}

.infobulleniveauxdexprience-text {
    color: var(--dl-color-gray_feedback-information);
    height: auto;
    align-self: stretch;
    text-align: left;
    line-height: 140.9999966621399%;
}

.infobulleniveauxdexprience-saisie {
    gap: 10px;
    display: flex;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
}

.infobulleniveauxdexprience-info {
    width: 26px;
    height: 26px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.infobulleniveauxdexprience-info1 {
    top: 0px;
    left: 0px;
    width: 26px;
    height: 26px;
    position: absolute;
}

.infobulleniveauxdexprience-text02 {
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

.infobulleniveauxdexprience-text03 {
    font-weight: 300;
}

.infobulleniveauxdexprience-text15 {
    font-weight: 600;
}

@media(max-width: 767px) {
    .infobulleniveauxdexprience-info1 {
        left: 0px;
        bottom: 0px;
    }
}
</style>
  