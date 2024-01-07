<template>
    <TooltipExperienceLevels />
    <Profile />
    <div class="heade-rlanding page-container mycontainer--bg mycontainer--ellipsis">
        <div class="heade-rlandingpage-heade-rlandingpage">
            <img src="../../assets/Rectangle51.png" alt="Rectangle511110" class="heade-rlandingpage-rectangle51" />
            <div class="heade-rlandingpage-filtres">
                <div class="flex-container">
                    <div class="flex-item-1">
                        <div class="block-item">
                            <label>Qui?</label>
                            <Chip :placeholder="keywordPlaceholder" :index="'recharche'"
                                @chip-added="updatePlaceholder('keywords')" @no-chips="resetPlaceholder('keywords')" />
                        </div>
                    </div>

                    <div class="flex-item-2">
                        <div class="block-item">
                            <label>Où?</label>
                            <Chip :placeholder="placePlaceholder" :index="'recharche'"
                                @chip-added="updatePlaceholder('location')" @no-chips="resetPlaceholder('location')" />
                        </div>
                    </div>

                    <div class="flex-item-3" @click="searchSuccess">
                        <img src="@/assets/recharche/search.svg" />
                    </div>

                </div>
            </div>
            <span class="heade-rlandingpage-text08 DesktopTitel2">
                <span>Repérez votre talent cible</span>
            </span>
        </div>
        <div class="profils-container">
            <p class="title-large">Les talents fraichement dénichés</p>
            <p class="title-small" style="font-size: 32px;">
                En recherche d’un contrat CDI / CDD / Freelance / Alternance
            </p>
        </div>
        <!-- cards/carousel -->
        <div class="carousel-container" v-if="isAuthenticated">
            <div v-for="(carouselProfiles, carouselIndex) in allCarouselsProfiles" :key="carouselIndex" class="carousel">
                <div class="d-flex">
                    <div class="profiles-wrapper">
                        <img src="../../assets/Back.png" alt="Back" class="arrow arrow-left"
                            @click="prevProfile(carouselIndex)" />
                        <Carteprofil v-for="profile in getDisplayedProfiles(carouselIndex)" :key="profile"
                            :profileId="profile" />
                        <img src="../../assets/Forward.png" alt="Forward" class="arrow arrow-right"
                            @click="nextProfile(carouselIndex)" />
                    </div>
                </div>
            </div>
            <div class="see-more">
                <button @click="addCarousel">Voir plus<img src="@/assets/recharche/down.svg" /></button>
            </div>
        </div>

        <div>
            <div v-for="n in bannerCount" :key="n" class="two-column-container">
                <div class="left-column">
                    <!-- Content of the left column -->
                    <p class="title-banner__medium">CLIN D’OEIL A LA UNE</p>
                    <p class="title-banner__large">
                        Thanks-Boss toujours plus proche des vos aspirations
                    </p>
                    <p class="title-banner__small">
                        Thanks-Boss a publié une mise à jour. Des nouvelles fonctionnalités permettent d’augmenter les
                        facultés réceptives de notre IA...
                    </p>
                    <button class="banner-cta">Lire plus</button>
                </div>
                <div class="right-column">
                    <img src="../../assets/rectangle_people.png" alt="Rectangle1982867" class="" />
                </div>
            </div>

            <div class="see-more-transparent">
                <button @click="addBanner">Voir plus<img src="@/assets/recharche/down.svg" /></button>
            </div>
        </div>

        <!--subscribe  -->
        <div class="souscrire-container">
            <div class="souscrire-souscrire">
                <div class="souscrire-contenu">
                    <div class="souscrire-placeholder">
                        <img src="@/assets/drink_coffee.png" alt="creercompte231110" class="souscrire-creercompte23" />
                    </div>
                    <div class="souscrire-texte">
                        <span class="souscrire-text DesktopTitel2">
                            <span>Gérer son offre</span>
                        </span>
                        <span class="souscrire-text02">
                            <span class="souscrire-text03">
                                <span>
                                    Vous bénéficiez actuellement d’une période d’essai de 30 jours.
                                    Durant cette période, vous disposez d’un crédit vous autorisant à
                                    poster un job.
                                </span>
                                <br />
                                <span>
                                    Pour maintenir votre publication au-delà du délai d’essai et
                                    profiter pleinement de la plateforme,
                                    <span v-html="rawd5sb"></span>
                                </span>
                            </span>
                            <span>
                                n’hésitez pas à souscrire à une de nos offres d’abonnement.
                                <span v-html="rawa2l6"></span>
                            </span>
                        </span>
                        <div class="souscrire-cta">
                            <button class="sclass banner-cta" @click="goToTarifsPage"><span>Tarifs</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>



<script>

import Profile from '@/components/nav/Profile.vue';
import TooltipExperienceLevels from '@/components/popups/TooltipExperienceLevels.vue';
import Carteprofil from "@/components/cards/ProfileCard.vue";
import Chip from "@/components/inputs/Chip";
export default {
    components: {
        Carteprofil,
        Profile,
        TooltipExperienceLevels,
        Carteprofil,
        Chip

    },
    data() {
        return {
            keywordPlaceholder: "métier, compétences...",
            placePlaceholder: "Ville ou code postal",
            profiles: [1, 2, 3], // Extend this list as needed
            currentIndex: 0,
            bannerCount: 1, // Starts with one banner
            carouselCount: 1, // Starts with one carousel
            allCarouselsProfiles: [[1, 2, 3]], // Initial profiles for the first carousel
            carouselIndices: [0], // Starting index for each carous
            isAuthenticated: localStorage.getItem("accessToken") !== null,
        };
    },
    computed: {

        getDisplayedProfiles() {
            return (carouselIndex) => {
                let start = this.carouselIndices[carouselIndex];
                let end = start + 3;
                let profiles = this.allCarouselsProfiles[carouselIndex];

                if (end > profiles.length) {
                    end -= profiles.length;
                    return [...profiles.slice(start), ...profiles.slice(0, end)];
                }
                return profiles.slice(start, end);
            }
        }
    },
    methods: {
        updatePlaceholder(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Ajouter";
            } else {
                this.placePlaceholder = "Ajouter";
            }
        },
        resetPlaceholder(val) {
            if (val === "keywords") {
                this.keywordPlaceholder = "Mots clés";
            } else {
                this.placePlaceholder = "Ville ou code postal";
            }
        },
        addCarousel() {
            this.carouselCount++;
            this.carouselIndices.push(0); // Add starting index for the new carousel

            // Clone and shuffle the base profile list for the new carousel
            let newProfileSet = [...this.profiles];
            this.shuffleArray(newProfileSet);

            // Add the shuffled profiles to the allCarouselsProfiles array
            this.allCarouselsProfiles.push(newProfileSet);
        },

        shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        },
        goToTarifsPage() {
            this.$router.push('/tarifs');

        },
        // Updated nextProfile method
        nextProfile(carouselIndex) {
            // Increment index for the specified carousel
            this.carouselIndices[carouselIndex] = (this.carouselIndices[carouselIndex] + 1) % this.profiles.length;
        },

        // Updated prevProfile method
        prevProfile(carouselIndex) {
            // Decrement index for the specified carousel, loop to end if at the start
            this.carouselIndices[carouselIndex] = (this.carouselIndices[carouselIndex] - 1 + this.profiles.length) % this.profiles.length;
        },
        addBanner() {
            this.bannerCount++;
        },
    },
}
</script>


<style scoped>
label {
  font-family: Outfit;
  font-size: 18px;
  font-weight: 600;
  padding-left: 20px;
}
.flex-container {
    display: flex;
    width: 100%;
    margin: 0 5%;
    gap: 25px;
    margin-bottom: 5%;
}

.flex-item-1 {
    width: 100%;
    min-width: 423px;
}

.flex-item-2 {
    width: 100%;
    min-width: 312px;
}

.flex-item-3 {
    cursor: pointer;
    margin-top: auto;
}

.flex-item-4 {
    margin-top: auto;
    max-height: 49px;
    max-width: 200px;
}

.carousel:nth-child(n+2) {
    margin-top: 24px;
    /* Adjust this value as needed */
}

.banner-cta {
    font-size: 24px;
    font-weight: 400;
    line-height: 34px;
    letter-spacing: 0em;
    background-color: black;
    width: 138px;
    height: 49px;
    padding: 7px, 25px, 8px, 25px;
    border-radius: 50px;
    gap: 10px;
    color: white;
    border: none;
    margin-top: 36px;
}

.title-banner__large {
    font-size: 48px;
    font-weight: 700;
    line-height: 60px;
    letter-spacing: 0em;
    text-align: left;
    margin-top: 24px;
    margin-bottom: 34px;
}

.title-banner__medium {
    font-size: 30px;
    font-weight: 300;
    line-height: 38px;
    letter-spacing: 0em;
    text-align: left;
}

.title-banner__small {
    font-size: 18px;
    font-weight: 300;
    line-height: 25px;
    letter-spacing: 0em;
    text-align: left;
}

.two-column-container {
    display: flex;
    margin: 0 auto;
    max-width: 1096px;
    margin-top: 54px;
    border: 1px solid #C4C4C4
}

.left-column {
    flex-grow: 1;

    padding: 36px 50px;

}

.right-column {
    flex: 0 0 534px;
}

.right-column img {
    width: 100%;

    height: auto;
}

/*  */
.title-large {
    font-family: Outfit;
    font-size: 62px;
    font-weight: 700;
    line-height: 78px;
    letter-spacing: 0em;
    text-align: center;
    margin-top: 118px;
}

.title-small {
    font-family: Outfit;
    font-size: 48px;
    margin-bottom: 78px;
    line-height: 60px;
    letter-spacing: 0em;
    text-align: center;

}

.see-more {
    display: flex;
    justify-content: center;
    /* Centers the button horizontally */
    align-items: center;
    /* Centers the button vertically, if needed */
}

.see-more button {
    width: 1316px;
    border: 1px solid #c4c4c4;
    background-color: transparent;
    font-size: 24px;
    font-weight: 500;
    font-family: Outfit;
    display: flex;
    justify-content: center;
    /* Centers the button horizontally */
    align-items: center;
    margin-top: 40px;
    margin-bottom: 40px;
}

.see-more-transparent button {
    width: 1316px;
    border: none;
    background-color: transparent;
    font-size: 24px;
    font-weight: 500;
    font-family: Outfit;
    display: flex;
    justify-content: center;
    /* Centers the button horizontally */
    align-items: center;
    margin-top: 40px;
    margin-bottom: 40px;
}

.d-flex {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

}

.profiles-wrapper {
    display: flex;
    align-items: center;
    position: relative;
    /* Ensure there is sufficient space for arrows */
    padding: 0 40px;
    /* Adjust as needed */
    gap: 24px;
}

.arrow {
    cursor: pointer;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    /* Style as needed, e.g., size, background, etc. */
}

.arrow-left {
    left: 0;
    /* Additional styling for the left arrow */
}

.arrow-right {
    right: 0;
    /* Additional styling for the right arrow */
}

/* Custom */
input {
    width: 100%;
}

.mycontainer--bg {
    max-width: 1440px;
    background-color: #fff;
    background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
    background-repeat: no-repeat, no-repeat;
    margin-left: auto;
    margin-right: auto;
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 362px, 1246px 2200px;
}

/* Subscribe */
.souscrire-container {
    width: 100%;
    display: flex;
    overflow: auto;
    align-items: center;
    flex-direction: column;
}

.souscrire-souscrire {
    width: 1437px;
    height: 532px;
    display: flex;
    overflow: hidden;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
    margin-bottom: 88px;
}

.souscrire-contenu {
    gap: 50px;
    top: 49px;
    left: 161.5px;
    width: 1116px;
    display: flex;
    position: absolute;
    align-items: center;
    justify-content: center;
}

.souscrire-placeholder {
    width: 533px;
    height: 533px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.souscrire-creercompte23 {
    top: 0px;
    left: 0px;
    width: 533px;
    height: 533px;
    position: absolute;
}

.souscrire-texte {
    gap: 55px;
    display: flex;
    align-items: flex-start;
    flex-direction: column;
}

.souscrire-text {
    color: rgba(0, 0, 0, 1);
    width: 533px;
    height: auto;
    text-align: left;
    line-height: 60px;
}

.souscrire-text02 {
    color: rgba(0, 0, 0, 1);
    width: 533px;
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

.souscrire-text03 {
    font-weight: 300;
}

.souscrire-cta {
    gap: 45px;
    display: flex;
    align-items: flex-end;
}

.souscrire-bouton {
    gap: 10px;
    display: flex;
    padding: 7px 25px 8px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
}

.souscrire-text08 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    font-size: 24px;
    font-style: Medium;
    text-align: left;
    font-family: Outfit;
    font-weight: 500;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

/* Actu */

.actu-container {
    width: 100%;
    display: flex;
    overflow: auto;
    align-items: center;
    flex-direction: column;
}

.actu-actu {
    width: 1438px;
    height: 500px;
    display: flex;
    overflow: hidden;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.actu-voirplus {
    gap: 10px;
    top: 607px;
    left: 630px;
    width: 270px;
    display: flex;
    position: absolute;
    align-items: center;
    flex-direction: column;
}

.actu-frame12 {
    gap: 11px;
    width: 270px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: center;
}

.actu-text {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.actu-collapse-arrow {
    width: 45px;
    height: 44px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.actu-collapse-arrow1 {
    top: -2px;
    left: -7px;
    width: 45px;
    height: 44px;
    position: absolute;
}

.actu-act-upopup {
    top: 39px;
    left: 172px;
    width: 1096px;
    height: 535px;
    display: flex;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    background-color: rgba(255, 255, 255, 1);
}

.actu-rectangle198 {
    top: 0px;
    left: 561px;
    width: 534px;
    height: 535px;
    position: absolute;
}

.actu-text02 {
    top: 100px;
    left: 53px;
    color: rgba(0, 0, 0, 1);
    width: 483px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 60px;
}

.actu-text04 {
    top: 315px;
    left: 53px;
    color: rgba(0, 0, 0, 1);
    width: 473px;
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.actu-bouton {
    gap: 10px;
    top: 443px;
    left: 53px;
    width: 138px;
    display: flex;
    padding: 7px 25px 8px;
    overflow: hidden;
    position: absolute;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
}

.actu-text06 {
    color: rgba(255, 255, 255, 1);
    height: auto;
    font-size: 24px;
    font-style: Regular;
    text-align: left;
    font-family: Outfit;
    font-weight: 400;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.actu-text08 {
    top: 37px;
    left: 53px;
    color: rgba(0, 0, 0, 1);
    height: auto;
    position: absolute;
    text-align: left;
    line-height: normal;
}

/* Profiles */
.profils-container {
    width: 100%;
    display: flex;
    overflow: auto;
    align-items: center;
    flex-direction: column;
}

.profils-profils {
    width: 1437px;
    height: 1052px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-voirplus2 {
    gap: 10px;
    top: 1008px;
    left: 60px;
    width: 1316px;
    display: flex;
    overflow: hidden;
    position: absolute;
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    flex-direction: column;
}

.profils-voirplus {
    gap: 10px;
    display: flex;
    align-self: stretch;
    align-items: center;
    flex-direction: column;
}

.profils-frame12 {
    gap: 11px;
    width: 270px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: center;
}

.profils-text {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-collapse-arrow {
    width: 45px;
    height: 44px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-collapse-arrow1 {
    top: 44px;
    left: 44.999996185302734px;
    width: 45px;
    height: 44px;
    position: absolute;
}

.profils-profilsliste {
    gap: 25px;
    top: 316px;
    left: 60px;
    width: 1319px;
    display: flex;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
}

.profils-profils1religne {
    gap: 25px;
    width: 1319px;
    display: flex;
    overflow: hidden;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.profils-carteprofil {
    gap: 18px;
    width: 423px;
    height: 636px;
    display: flex;
    padding: 30px 25px;
    overflow: hidden;
    box-shadow: 0px 0px 14px 4px rgba(0, 0, 0, 0.11999999731779099);
    align-items: center;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 10px;
    flex-direction: column;
    background-color: rgba(255, 255, 255, 1);
}

.profils-essentiel {
    gap: 18px;
    display: flex;
    flex-grow: 1;
    align-items: center;
    flex-direction: column;
}

.profils-entete {
    gap: 80px;
    width: 368px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: flex-end;
}

.profils-photoprofil {
    width: 118px;
    height: 116px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-photo {
    top: 0px;
    left: 2.5px;
    width: 208px;

}

.profils-cache {
    top: 0px;
    left: 2.5px;
    width: 115px;
    height: 116px;
    position: absolute;
}

.profils-persongrand {
    top: -30px;
    left: -46px;
    width: 214px;

    position: absolute;
}

.profils-bookmark-outline-grand {
    width: 44px;
    height: 44px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-bookmark-outline {
    top: 0px;
    left: 0px;
    width: 44px;
    height: 44px;
    position: absolute;
}

.profils-prnom-nom {
    width: 373px;
    height: 38px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
    background-color: rgba(255, 255, 255, 1);
}

.profils-text02 {
    color: rgba(0, 0, 0, 1);
    width: 373px;
    height: auto;
    position: absolute;
    text-align: center;
    line-height: normal;
}

.profils-cache1 {
    gap: 81px;
    top: 0px;
    left: 0px;
    width: 373px;
    height: 38px;
    display: flex;
    position: absolute;
    box-shadow: 0px 0px 50px 0px rgba(0, 0, 0, 0.25);
    align-items: flex-start;
    flex-shrink: 0;
    border-radius: 50px;
    justify-content: space-between;
    background-color: rgba(255, 255, 255, 1);
}

.profils-text04 {
    top: 6px;
    left: 72px;
    color: var(--dl-color-gray_feedback-warning);
    height: auto;
    position: absolute;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-profession {
    gap: 81px;
    width: 373px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.profils-text06 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-exprience-loc {
    gap: 18px;
    display: flex;
    align-items: flex-start;
    justify-content: center;
}

.profils-exprience {
    gap: 8px;
    display: flex;
    align-items: center;
}

.profils-briefcasepetit {
    width: 21px;
    height: 21px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-briefcase {
    top: 0px;
    left: 0px;
    width: 21px;
    height: 21px;
    position: absolute;
}

.profils-text08 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-localisation {
    gap: 8px;
    display: flex;
    align-items: center;
}

.profils-locationpetit {
    width: 21px;
    height: 21px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-location {
    top: 0px;
    left: 0px;
    width: 21px;
    height: 21px;
    position: absolute;
}

.profils-text10 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-contrat-salaire {
    gap: 8px;
    display: flex;
    align-items: center;
}

.profils-termsand-conditionspetit {
    width: 21px;
    height: 21px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-termsand-conditions {
    top: 0px;
    left: 0px;
    width: 21px;
    height: 21px;
    position: absolute;
}

.profils-text12 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-motscl {
    gap: 12px;
    width: 373px;
    display: flex;
    flex-grow: 1;
    align-items: center;
    flex-shrink: 0;
    flex-direction: column;
}

.profils-frame8 {
    gap: 12px;
    display: flex;
    overflow: hidden;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: center;
}

.profils-pastillejaune {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-primary-jaune);
}

.profils-text14 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-pastillejaune1 {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-primary-jaune);
}

.profils-text16 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-pastillejaune2 {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-primary-jaune);
}

.profils-text18 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-frame10 {
    gap: 12px;
    display: flex;
    overflow: hidden;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: center;
}

.profils-pastillegrise {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-gray-clear);
}

.profils-text20 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-frame11 {
    gap: 12px;
    display: flex;
    overflow: hidden;
    align-self: stretch;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: center;
}

.profils-pastillegrise1 {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-gray-clear);
}

.profils-text22 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-pastillegrise2 {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-gray-clear);
}

.profils-text24 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-pastillegrise3 {
    gap: 6px;
    display: flex;
    padding: 4px 10px 4px 15px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: var(--dl-color-gray-clear);
}

.profils-text26 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 21px;
}

.profils-pieddecarte {
    gap: 18px;
    display: flex;
    align-items: center;
    flex-direction: column;
}

.profils-pied {
    gap: 6px;
    width: 365px;
    display: flex;
    align-items: flex-start;
    flex-shrink: 0;
    justify-content: space-between;
}

.profils-text28 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.profils-notation {
    width: 35px;
    height: 21px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 1;
}

.profils-text30 {
    top: 2px;
    left: 26px;
    color: rgba(0, 0, 0, 1);
    height: auto;
    position: absolute;
    font-size: 14px;
    font-style: Light;
    text-align: left;
    font-family: Outfit;
    font-weight: 300;
    line-height: normal;
    font-stretch: normal;
    text-decoration: none;
}

.profils-bookmark-outlinepetit {
    top: 0px;
    left: 0px;
    width: 21px;
    height: 21px;
    display: flex;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-bookmark-outline1 {
    top: 0px;
    left: 0px;
    width: 21px;
    height: 21px;
    position: absolute;
}

.profils-ct-adtail {
    gap: 225px;
    width: 373px;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: space-between;
}

.profils-bouton {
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

.profils-text31 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    font-size: 18px;
    font-style: Regular;
    text-align: left;
    font-family: Outfit;
    font-weight: 400;
    line-height: 140.9999966621399%;
    font-stretch: normal;
    text-decoration: none;
}

.profils-forward {
    top: 623px;
    left: 1341px;
    width: 78px;
    position: absolute;

}

.profils-back {
    top: 623px;
    left: 23px;
    width: 78px;

    position: absolute;
}

.profils-accroche {
    top: 34px;
    left: 0px;
    width: 1437px;
    height: 298px;
    display: flex;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
}

.profils-text33 {
    top: 83px;
    left: 175px;
    color: rgba(0, 0, 0, 1);
    width: 1092px;
    height: auto;
    position: absolute;
    font-size: 62px;
    font-style: Bold;
    text-align: center;
    font-family: Outfit;

    line-height: 0.86;
    font-stretch: normal;
    text-decoration: none;
}

.profils-text34 {
    font-weight: 700;
}

/* Header */
.heade-rlandingpage-container {
    width: 100%;
    display: flex;
    overflow: auto;
    min-height: 100vh;
    align-items: center;
    flex-direction: column;
}

.heade-rlandingpage-heade-rlandingpage {
    width: 1440px;
    height: 380px;
    display: flex;
    overflow: hidden;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
    background-color: #FFDE0C;
}

.heade-rlandingpage-rectangle50 {
    top: 0px;
    left: 0px;
    width: 1440px;
    height: 381px;
    position: absolute;
}

.heade-rlandingpage-rectangle51 {
    top: 0px;
    left: 840px;
    width: 600px;
    position: absolute;
    border-radius: 20px 20px 0 0;
}

.heade-rlandingpage-filtres {
    gap: 25px;
    top: 199px;
    left: 18px;
    width: 872px;
    display: flex;
    position: absolute;
    align-items: flex-end;
    flex-shrink: 0;
}

.heade-rlandingpage-qui {
    gap: 8px;
    width: 423px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.heade-rlandingpage-champextensible2 {
    gap: 10px;
    top: 33px;
    left: 0px;
    width: 423px;
    display: flex;
    padding: 12px 15px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px;
    flex-direction: column;
    justify-content: center;
    background-color: rgba(255, 255, 255, 1);
}

.heade-rlandingpage-motscls1 {
    gap: 8px;
    display: flex;
    align-items: center;
}

.heade-rlandingpage-text {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.heade-rlandingpage-libell {
    gap: 8px;
    top: 0px;
    left: 19.5px;
    width: 42px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.heade-rlandingpage-text02 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.heade-rlandingpage-oresearch {
    gap: 25px;
    display: flex;
    align-items: flex-end;
}

.heade-rlandingpage-o {
    gap: 8px;
    width: 312px;
    height: 82px;
    display: flex;
    position: relative;
    align-items: flex-start;
    flex-shrink: 0;
}

.heade-rlandingpage-champextensible21 {
    gap: 10px;
    top: 33px;
    left: 0px;
    width: 312px;
    display: flex;
    padding: 12px 15px;
    overflow: hidden;
    position: absolute;
    align-items: flex-start;
    flex-shrink: 0;
    border-color: rgba(196, 196, 196, 1);
    border-style: solid;
    border-width: 1px;
    border-radius: 5px;
    flex-direction: column;
    justify-content: center;
    background-color: rgba(255, 255, 255, 1);
}

.heade-rlandingpage-motscls11 {
    gap: 8px;
    display: flex;
    align-items: center;
}

.heade-rlandingpage-text04 {
    color: var(--dl-color-gray-dark);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.heade-rlandingpage-libell1 {
    gap: 8px;
    top: 0px;
    left: 19.5px;
    width: 37px;
    display: flex;
    position: absolute;
    align-items: flex-start;
}

.heade-rlandingpage-text06 {
    color: rgba(0, 0, 0, 1);
    height: auto;
    text-align: left;
    line-height: 140.9999966621399%;
}

.heade-rlandingpage-button-research {
    gap: 10px;
    display: flex;
    padding: 7px 8px 8px;
    overflow: hidden;
    align-items: center;
    border-radius: 50px;
    justify-content: center;
    background-color: rgba(0, 0, 0, 1);
    border: none;
}

.heade-rlandingpage-search-more {
    width: 34px;
    height: 34px;
}

.heade-rlandingpage-text08 {
    top: 99px;
    left: 428px;
    color: rgba(0, 0, 0, 1);
    width: 585px;
    height: auto;
    position: absolute;
    text-align: center;
    line-height: 60px;
}

/* global */
</style>
