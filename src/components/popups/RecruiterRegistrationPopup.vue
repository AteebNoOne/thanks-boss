<template>
  <div class="modal-overlay" v-if="isVisible">
    <div class="notificationinscription-container">
      <div class="notificationinscription-notificationinscription">
        <a class="notificationinscription-croixpetit" @click="emitUserType('applicant')">
          <img src="../../assets/payment-corridor/petit.png" alt="MultiplyI4161"
            class="notificationinscription-multiply" />
        </a>
        <span class="notificationinscription-text CommonBodyGrandGras">
          <span>
            Vous êtes sur le point de vous inscrire à Thanks-Boss.
          </span>
        </span>
        <div class="notificationinscription-saisie">
          <div class="notificationinscription-warning">
            <img src="../../assets/payment-corridor/Warning.png" alt="WarningI4161"
              class="notificationinscription-warning1" />
          </div>
          <span class="notificationinscription-text2 CommonBody">
            <span>
              Pour éviter tout malentendu et profiter d&apos;un service
              correspondant à vos besoins, confirmez votre profil :
            </span>
          </span>
        </div>
        <div class="notificationinscription-cta">
          <a class="notificationinscription-recruteur u-no-underline" @click="emitUserType('recruiter')">
            <span class="notificationinscription-text4">
              <span>Recruteur</span>
            </span>
          </a>
          <a class="notificationinscription-candidat u-no-underline" href="#" @click="emitUserType('applicant')">
            <span class="notificationinscription-text6"><span>Candidat</span></span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RecruiterRegistrationPopup',
  data() {
    return {
      isVisible: true, // This controls the visibility
    };
  },
  methods: {
    emitUserType(type_user) {
      this.isVisible = false; // Hide the popup
      this.$emit('updateTypeUser', type_user); // Emit the event with the user type
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Exported */

.notificationinscription-container {
  width: 533px;
  display: flex;
  overflow: auto;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.notificationinscription-notificationinscription {
  gap: 20px;
  width: 100%;
  height: auto;
  display: flex;
  padding: 20px 30px 30px;
  align-items: flex-end;
  flex-shrink: 0;
  border-color: rgba(255, 102, 0, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 20px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.notificationinscription-croixpetit {
  width: 26px;
  height: 26px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.notificationinscription-multiply {
  top: 0px;
  left: 0px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.notificationinscription-text {
  color: var(--dl-color-gray_feedback-warning);
  height: auto;
  align-self: stretch;
  text-align: left;
  line-height: 140.9999966621399%;
}

.notificationinscription-saisie {
  gap: 10px;
  display: flex;
  align-self: stretch;
  align-items: flex-start;
  flex-shrink: 0;
}

.notificationinscription-warning {
  width: 26px;
  height: 26px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.notificationinscription-warning1 {
  top: 0px;
  left: 0px;
  width: 26px;
  height: 26px;
  position: absolute;
}

.notificationinscription-text2 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  flex-grow: 1;
  text-align: left;
  line-height: 140.9999966621399%;
}

.notificationinscription-cta {
  gap: 20px;
  width: 469px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: center;
}

.notificationinscription-recruteur {
  gap: 10px;
  display: flex;
  padding: 8px 25px;
  overflow: hidden;
  align-items: center;
  border-radius: 50px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.notificationinscription-text4 {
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

.notificationinscription-candidat {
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

.notificationinscription-text6 {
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
</style>
