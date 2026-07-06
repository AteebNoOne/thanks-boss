<template>
  <div class="carteprofil-carteprofil">
    <div class="carteprofil-essentiel">
      <div class="carteprofil-entete">
        <div
          class="carteprofil-photoprofil"
          :class="{ hasExtraMargin: hasSpecificImageName }"
        >
          <img
            :src="profileImageUrl"
            @error="handleImageError"
            alt="Profile Photo"
            class="carteprofil-photo"
          />
        </div>
        <div  class="carteprofil-bookmark-outline-grand">
          <img
            v-if="!isNominativeMode || !isAuthenticated"
            src="@/assets/bookmark_inactive.png"
            alt="BookmarkOutlineI1110"
            class="carteprofil-bookmark-outline"
          />
          <img
            v-else="isNominativeMode"
            src="@/assets/bookmark_active.png"
            alt="BookmarkOutlineI1110"
            class="carteprofil-bookmark-outline"
          />
        </div>
      </div>
      <div class="carteprofil-prnom-nom">
        <span
          v-if="isNominativeMode && isAuthenticated"
          class="carteprofil-text DesktopSubtitlegras"
        >
          <span>{{ profileName }}</span>
        </span>
        <div v-else class="carteprofil-cache1" @click="handleActiveNominative">
          <span class="carteprofil-text02 CommonBodyStrong">
            <span>Activer le mode “nominatif”</span>
          </span>
        </div>
      </div>
      <div class="carteprofil-profession">
        <span class="carteprofil-text04 CommonBodyGrand">
          <span>Développer full-stack</span>
        </span>
      </div>
      <div class="carteprofil-exprience-loc">
        <div class="carteprofil-exprience">
          <div class="carteprofil-briefcasepetit">
            <img
              src="../../assets/briefcase.png"
              alt="BriefcaseI1110"
              class="carteprofil-briefcase"
            />
          </div>
          <span class="carteprofil-text06 CommonBody">
            <span>Confirmé</span>
          </span>
        </div>
        <div class="carteprofil-localisation">
          <div class="carteprofil-locationpetit">
            <img
              src="../../assets/Location.png"
              alt="LocationI1110"
              class="carteprofil-location"
            />
          </div>
          <span class="carteprofil-text08 CommonBody">
            <span>Tours (37) / A distance</span>
          </span>
        </div>
      </div>
      <div class="carteprofil-contrat-salaire">
        <div class="carteprofil-termsand-conditionspetit">
          <img
            src="../../assets/Terms_and_Conditions.png"
            alt="TermsandConditionsI1110"
            class="carteprofil-termsand-conditions"
          />
        </div>
        <span class="carteprofil-text10 CommonBody">
          <span>CDI / 46-55K €</span>
        </span>
      </div>
      <div class="carteprofil-motscl">
        <div class="carteprofil-frame8">
          <div class="carteprofil-pastillejaune">
            <span class="carteprofil-text12 CommonBodyPetit">
              <span>Symphony</span>
            </span>
          </div>
          <div class="carteprofil-pastillejaune1">
            <span class="carteprofil-text14 CommonBodyPetit">
              <span>JavaScript</span>
            </span>
          </div>
          <div class="carteprofil-pastillejaune2">
            <span class="carteprofil-text16 CommonBodyPetit">
              <span>PHP</span>
            </span>
          </div>
        </div>
        <div class="carteprofil-frame10">
          <div class="carteprofil-pastillegrise">
            <span class="carteprofil-text18 CommonBodyPetit">
              <span>tech for good</span>
            </span>
          </div>
          <div class="carteprofil-pastillegrise1">
            <span class="carteprofil-text20 CommonBodyPetit">
              <span>horaires fléxibles</span>
            </span>
          </div>
          <div class="carteprofil-pastillegrise2">
            <span class="carteprofil-text22 CommonBodyPetit">
              <span>BCorp</span>
            </span>
          </div>
        </div>
      </div>
    </div>
    <div class="carteprofil-pieddecarte">
      <div class="carteprofil-pied">
        <span class="carteprofil-text24 CommonCaption">
          <span>Publié : 22/05/2023</span>
        </span>
        <div class="carteprofil-notation">
          <span class="carteprofil-text26">7</span>
          <div class="carteprofil-bookmark-outlinepetit">
            <img
              src="../../assets/bookmark_inactive.png"
              alt="BookmarkOutlineI1110"
              class="carteprofil-bookmark-outline1"
            />
          </div>
        </div>
      </div>
      <div class="carteprofil-ct-adtail" @click="showDetails()">
        <div class="carteprofil-bouton">
          <span class="carteprofil-text27"><span>Détail</span></span>
        </div>
      </div>
    </div>
    <ErrorPopup :show="showError" :handleErrorClose="handleErrorClose"></ErrorPopup>
    <ConfirmationPopup :show="showWarning" :handleConfirmationClose="handleConfirmationClose" :handleConfirmationAction="handleConfirmationAction"></ConfirmationPopup>
  </div>
  <DetailedProfileDialogue v-if="showProfileDetails" :id="profileId" :onClose="handlePopupClose"></DetailedProfileDialogue>  
</template>

<script>
import { getUserCredits } from '../../getUsersCredits';
import { refreshToken } from "../../authenticate.js";
import DetailedProfileDialogue from '../popups/DetailedProfileDialogue.vue'
import ErrorPopup from "../popups/ErrorPopup.vue"
import ConfirmationPopup from "../popups/ConfirmationPopup.vue"
const requireProfileImage = require.context("../../assets", true, /\.(png|jpe?g|svg)$/);
export default {
  name: "Carteprofil",
  components:{
    DetailedProfileDialogue,
    ErrorPopup,
    ConfirmationPopup
  },
  data(){
    return{
      isAuthenticated: localStorage.getItem("accessToken") !== null,
      showProfileDetails:false,
      showError:false,
      showWarning:false,
    }
  },
  computed: {
    profileImageUrl() {
      if (!this.isAuthenticated) {
        return requireProfileImage("./profile_photo_hide.png");
      }
      const profile = this.$store.getters.getProfileById(this.profileId);
      const imageKey = profile && profile.imageUrl ? `./${profile.imageUrl}` : "./profile_photo_hide.png";
      return requireProfileImage.keys().includes(imageKey)
        ? requireProfileImage(imageKey)
        : requireProfileImage("./profile_photo_hide.png");
    },
    profileName() {
      const profile = this.$store.getters.getProfileById(this.profileId);
      return profile && profile.name ? profile.name : "Prénom NOM";
    },
    hasSpecificImageName() {
      const profile = this.$store.getters.getProfileById(this.profileId);
      console.log(profile.imageUrl);
      return profile && profile.imageUrl && profile.imageUrl.includes("hide");
      // Replace 'specific-name' with the criterion you are checking for
    },
  },
  props: {
    profileId: {
      type: Number,
      required: true,
    },
    isNominativeMode: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    handlePopupClose() {
      this.showProfileDetails = !this.showProfileDetails;
    },
    handleErrorClose(){
      this.showError = !this.showError;
    },
    handleConfirmationClose(){
      this.showWarning = !this.showWarning;
    },
    handleConfirmationAction(payload){
      if(payload.checkBoxChecked ){
        localStorage.setItem("showConfirmationPopup",false);
      }
      if(payload.action === 'opt1'){
        this.handleConfirmationClose();
      }
      if(payload.action === 'opt2'){
        this.handleConfirmationClose();
        this.showProfileDetails = !this.showProfileDetails;
      }
    },
    addSkill(skill) {
      if (skill && !this.skillsPrimary.includes(skill)) {
        this.skillsPrimary.push(skill);
      }
    },
    async saveAction() {
      const canSave = await this.checkToken();
      if(canSave){
        //Implement save api
      }
    },
    async handleActiveNominative(){
      const isLoggedIn = await this.checkToken();
      if(isLoggedIn){
        //Implement Active Nominative Option
      }
    },
    async showDetails(){
      const validToken = await this.checkToken();
      const credits = await getUserCredits();
      const userWantsWarning = localStorage.getItem("showConfirmationPopup");
      if(validToken && credits > 0 && userWantsWarning !== 'false'){
          this.showWarning = !this.showWarning;
      }
      else if(validToken && credits > 0 && userWantsWarning === 'false'){
          this.showProfileDetails = !this.showProfileDetails;
      }
      else if(validToken && credits <= 0){
          this.showError = !this.showError;
      }
    },
    async checkToken() {
      try {
        const result = await refreshToken();
        if (result) {
          return result;
        } else {
          this.$router.push('/login')
          return false;
        }
      } catch (error) {
        return false;
      }
    },
  },

};
</script>

<style scoped>
.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  /* Adjust the gap between items as needed */
  justify-content: center;
}

.skill-item--primary {
  background-color: var(--dl-color-primary-jaune);
  /* Your color */
  padding: 4px 10px;
  border-radius: 50px;
  /* Other styles for the skill item */
}

.skill-item--secondary {
  background-color: var(--dl-color-gray-clear);
  /* Your color */
  padding: 4px 10px;
  border-radius: 50px;
  /* Other styles for the skill item */
}
.hasExtraMargin {
  padding-top: 12px;
}
.carteprofil-container {
  width: 100%;
  display: flex;
  overflow: auto;
  min-height: 100vh;
  align-items: center;
  flex-direction: column;
}

.carteprofil-carteprofil {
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

.carteprofil-essentiel {
  gap: 18px;
  display: flex;
  flex-grow: 1;
  align-items: center;
  flex-direction: column;
}

.carteprofil-entete {
  gap: 80px;
  width: 368px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: flex-end;
}

.carteprofil-photoprofil {
  margin-top: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  /* Set a specific height and width if needed */
  height: 100px;
  /* Example height */
  width: 100px;
  /* Example width */
}

.carteprofil-photo {
  position: absolute;
  margin-bottom: 16px;
}

.carteprofil-cache {
  top: 0px;
  left: 2.5px;
  width: 115px;
  height: 116px;
  position: absolute;
}

.carteprofil-persongrand {
  top: 18px;
  left: 19.5px;
  width: 81px;
  height: 81px;
  position: absolute;
}

.carteprofil-bookmark-outline-grand {
  width: 44px;
  height: 44px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.carteprofil-cache1:hover,.carteprofil-bookmark-outline-grand:hover,.carteprofil-ct-adtail:hover {
  cursor: pointer;
}

.carteprofil-bookmark-outline {
  top: 0px;
  left: 0px;
  width: 44px;
  height: 44px;
  position: absolute;
}

.carteprofil-prnom-nom {
  width: 373px;
  height: 38px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
  background-color: rgba(255, 255, 255, 1);
}

.carteprofil-text {
  color: rgba(0, 0, 0, 1);
  width: 373px;
  height: auto;
  position: absolute;
  text-align: center;
  line-height: normal;
}

.carteprofil-cache1 {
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

.carteprofil-text02 {
  top: 6px;
  left: 72px;
  color: var(--dl-color-gray_feedback-warning);
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-profession {
  gap: 81px;
  width: 373px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
}

.carteprofil-text04 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-exprience-loc {
  gap: 18px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.carteprofil-exprience {
  gap: 8px;
  display: flex;
  align-items: center;
}

.carteprofil-briefcasepetit {
  width: 21px;
  height: 21px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.carteprofil-briefcase {
  top: 0px;
  left: 0px;
  width: 21px;
  height: 21px;
  position: absolute;
}

.carteprofil-text06 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-localisation {
  gap: 8px;
  display: flex;
  align-items: center;
}

.carteprofil-locationpetit {
  width: 21px;
  height: 21px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.carteprofil-location {
  top: 0px;
  left: 0px;
  width: 21px;
  height: 21px;
  position: absolute;
}

.carteprofil-text08 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-contrat-salaire {
  gap: 8px;
  display: flex;
  align-items: center;
}

.carteprofil-termsand-conditionspetit {
  width: 21px;
  height: 21px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.carteprofil-termsand-conditions {
  top: 0px;
  left: 0px;
  width: 21px;
  height: 21px;
  position: absolute;
}

.carteprofil-text10 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-motscl {
  gap: 12px;
  width: 373px;
  display: flex;
  flex-grow: 1;
  align-items: center;
  flex-shrink: 0;
  flex-direction: column;
}

.carteprofil-frame8 {
  gap: 12px;
  display: flex;
  overflow: hidden;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: center;
}

.carteprofil-pastillejaune {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-primary-jaune);
}

.carteprofil-text12 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-pastillejaune1 {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-primary-jaune);
}

.carteprofil-text14 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-pastillejaune2 {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-primary-jaune);
}

.carteprofil-text16 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-frame10 {
  gap: 12px;
  display: flex;
  overflow: hidden;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: center;
}

.carteprofil-pastillegrise {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-gray-clear);
}

.carteprofil-text18 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-pastillegrise1 {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-gray-clear);
}

.carteprofil-text20 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-pastillegrise2 {
  gap: 6px;
  display: flex;
  padding: 4px 10px 4px 15px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: var(--dl-color-gray-clear);
}

.carteprofil-text22 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 21px;
}

.carteprofil-pieddecarte {
  gap: 18px;
  display: flex;
  align-items: center;
  flex-direction: column;
}

.carteprofil-pied {
  gap: 6px;
  width: 365px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
}

.carteprofil-text24 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.carteprofil-notation {
  width: 34px;
  height: 21px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 1;
}

.carteprofil-text26 {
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

.carteprofil-bookmark-outlinepetit {
  top: 0px;
  left: 0px;
  width: 21px;
  height: 21px;
  display: flex;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 0;
}

.carteprofil-bookmark-outline1 {
  top: 0px;
  left: 0px;
  width: 21px;
  height: 21px;
  position: absolute;
}

.carteprofil-ct-adtail {
  gap: 225px;
  width: 373px;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.carteprofil-bouton {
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

.carteprofil-text27 {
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
</style>
