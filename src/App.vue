<template>
  <div id="app">
    <div class="mycontainer">
        <router-view />
        <Footer v-if="showFooter" />
    </div>
  </div>
</template>

<script>
import Footer from './layout/Footer.vue'
import { useRoute } from 'vue-router';
import { computed } from 'vue';
export default {
  name: "app",
  components: {
    Footer
  },
  setup() {
    const route = useRoute();
    const showFooter = computed(() => !route.meta.isNotFoundPage);

    return { showFooter };
  }
};

document.addEventListener('DOMContentLoaded', function () {
  // select box
  var selectElements = document.querySelectorAll('.sélectionnez');

  selectElements.forEach(function (selectElement) {
    // Function to set color based on selected option
    function setColorBasedOnOption() {
      var selectedOption = selectElement.options[selectElement.selectedIndex];
      if (selectedOption.classList.contains('custom-option')) {
        selectElement.style.color = 'black';
      } else {
        selectElement.style.color = '#979797'; // Reset to default color for non-custom options
      }
    }

    // Set color on page load
    setColorBasedOnOption();

    // Set color on selection change
    selectElement.addEventListener('change', setColorBasedOnOption);

    // Additional code to ensure custom options are always black
    var customOptions = selectElement.querySelectorAll('.custom-option');
    customOptions.forEach(function (option) {
      option.style.color = 'black';
    });
  });

   
  //  auto expand text area
  const textareas = document.querySelectorAll('.auto-expand');
    textareas.forEach(textarea => {
        textarea.addEventListener('input', autoExpand);
    });

    function autoExpand(e) {
        e.target.style.height = 'inherit'; // Reset height to recalculate
        const computed = window.getComputedStyle(e.target);
        // Calculate the height
        const height = e.target.scrollHeight
                       + parseInt(computed.getPropertyValue('border-top-width'))
                       + parseInt(computed.getPropertyValue('border-bottom-width'));

        e.target.style.height = height + 'px';
    }
});


</script>

<style>
#app {
  margin: 0 auto;
  font-family: "Outfit", sans-serif;
  max-width: 1440px;

}

/* Global input types */
/* Text field */
.inner-input {
  border: none;
  outline: none;
  font-size: 18px;
  width: 100%;
  flex: 1;
}

.inner-input::placeholder {
  color: #979797;
}

/* selectione select box. Block start with <div class="custom-select"> */
.sélectionnez {
  width: 100%;
  background-color: white;
  border: none;
  border-radius: 4px;
  appearance: none;
  background: url('@/assets/payment-corridor/triangle.png') no-repeat;
  background-position: right 10px center;
  background-size: 21px;
  color: #979797;
  font-size: 18px;
  padding-left: 10px;
  
}

.custom-select {
  width: 100%;

}

.custom-option {
  color: black;
}

.select--padding {
  padding: 12px 20px 12px 10px !important;
}


/* Texarea */
.textarea {
  border: none;
  resize: none;
  overflow: hidden;
  height: auto;
}


/* Chips, see component */

/* Checkbox */
/* Hide the default checkbox */

.custom-checkbox {
  display: flex;
  align-items: top;
  margin-top: 2px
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
.custom-checkbox input[type="checkbox"]:checked+.checkmark::after {
  content: '';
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

/* End */

a {
  cursor: pointer;
}

.card-base {
  background-color: #F5F5F5;
  text-align: center;
  font-size: 18px;
  box-shadow: 0px 0px 14px 4px #0000001F;
  border-radius: 20px;
  border: 1px solid #C4C4C4;
  padding: 10px;
}

/* Yellow container and image */

.yellow-container {
  display: flex;
  align-items: center;
  justify-content: start;
  position: relative;
  background: #FBDE2F;
  height: 169px;
  padding-left: 30px;
  margin-bottom: 86px
}

.header-title {
  font-size: 48px;
  margin-bottom: 0;
  font-weight: 700;
}

.header-image {
  position: absolute;
  right: 90px;
  bottom: -26px;
}

/* Utility classes */
.u-no-underline {
  text-decoration: none
}

.u-underline {
  text-decoration: underline;
}

.u-colour-purple {
  color: #5173D7;
}

.u-colour-black {
  color: #000000;
}
.u-colour-white {
  color: #fff;
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 100;
  src: url("@/assets/fonts/static/Outfit-Thin.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 600;
  src: url("@/assets/fonts/static/Outfit-SemiBold.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 400;
  src: url("@/assets/fonts/static/Outfit-Regular.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 500;
  src: url("@/assets/fonts/static/Outfit-Medium.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 300;
  src: url("@/assets/fonts/static/Outfit-Light.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 200;
  src: url("@/assets/fonts/static/Outfit-ExtraLight.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 800;
  src: url("@/assets/fonts/static/Outfit-ExtraBold.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 700;
  src: url("@/assets/fonts/static/Outfit-Bold.ttf") format("truetype");
}

@font-face {
  font-family: "Outfit";
  font-style: normal;
  font-weight: 900;
  src: url("@/assets/fonts/static/Outfit-Black.ttf") format("truetype");
}

:root {
  --dl-color-gray-500: #595959;
  --dl-color-gray-700: #999999;
  --dl-color-gray-900: #D9D9D9;
  --dl-color-gray-dark: rgba(151, 151, 151, 1);
  --dl-size-size-large: 144px;
  --dl-size-size-small: 48px;
  --dl-color-danger-300: #A22020;
  --dl-color-danger-500: #BF2626;
  --dl-color-danger-700: #E14747;
  --dl-color-gray-black: #000000;
  --dl-color-gray-clear: rgba(229, 229, 229, 1);
  --dl-color-gray-light: rgba(245, 245, 245, 1);
  --dl-color-gray-white: #FFFFFF;
  --dl-size-size-medium: 96px;
  --dl-size-size-xlarge: 192px;
  --dl-size-size-xsmall: 16px;
  --dl-space-space-unit: 16px;
  --dl-color-gray-medium: rgba(196, 196, 196, 1);
  --dl-color-primary-100: #003EB3;
  --dl-color-primary-300: #0074F0;
  --dl-color-primary-500: #14A9FF;
  --dl-color-primary-700: #85DCFF;
  --dl-color-success-300: #199033;
  --dl-color-success-500: #32A94C;
  --dl-color-success-700: #4CC366;
  --dl-size-size-xxlarge: 288px;
  --dl-size-size-maxwidth: 1400px;
  --dl-color-primary-jaune: rgba(251, 222, 47, 1);
  --dl-radius-radius-round: 50%;
  --dl-space-space-halfunit: 8px;
  --dl-space-space-sixunits: 96px;
  --dl-space-space-twounits: 32px;
  --dl-radius-radius-radius2: 2px;
  --dl-radius-radius-radius4: 4px;
  --dl-radius-radius-radius8: 8px;
  --dl-space-space-fiveunits: 80px;
  --dl-space-space-fourunits: 64px;
  --dl-space-space-threeunits: 48px;
  --dl-color-gray_feedback-error: rgba(184, 5, 28, 1);
  --dl-color-gray_feedback-warning: rgba(255, 102, 0, 1);
  --dl-space-space-oneandhalfunits: 24px;
  --dl-color-gray_feedback-information: rgba(80, 114, 214, 1);
  --dl-color-gray_feedback-confirmation: rgba(52, 198, 119, 1);
}

.button {
  color: var(--dl-color-gray-black);
  display: inline-block;
  padding: 0.5rem 1rem;
  border-color: var(--dl-color-gray-black);
  border-width: 1px;
  border-radius: 4px;
  background-color: var(--dl-color-gray-white);
}

.input {
  color: var(--dl-color-gray-black);
  cursor: auto;
  padding: 0.5rem 1rem;
  border-color: var(--dl-color-gray-black);
  border-width: 1px;
  border-radius: 4px;
  background-color: var(--dl-color-gray-white);
}

.textarea {
  color: var(--dl-color-gray-black);
  cursor: auto;
  padding: 0.5rem;
  border-color: var(--dl-color-gray-black);
  border-width: 1px;
  border-radius: 4px;
  background-color: var(--dl-color-gray-white);
}

.list {
  width: 100%;
  margin: 1em 0px 1em 0px;
  display: block;
  padding: 0px 0px 0px 1.5rem;
  list-style-type: none;
  list-style-position: outside;
}

.list-item {
  display: list-item;
}

.teleport-show {
  display: flex !important;
  transform: none !important;
}

.DesktopSubtitlefin {
  font-size: 30px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.Heading {
  font-size: 32px;
  font-family: Inter;
  font-weight: 700;
  line-height: 1.15;
  text-transform: none;
  text-decoration: none;
}

.CommonBodyPetit {
  font-size: 16px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.Content {
  font-size: 16px;
  font-family: Inter;
  font-weight: 400;
  line-height: 1.15;
  text-transform: none;
  text-decoration: none;
}

.DesktopSubtitlegras {
  font-size: 30px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.CommonCaption {
  font-size: 14px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.DesktopTitel2 {
  font-size: 48px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.CommonBodyStrong {
  font-size: 18px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 600px;
  font-stretch: normal;
}

.CommonCaptionstrong {
  font-size: 14px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.MobileSubtitlegras {
  font-size: 27px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.MobileSubtitlefin {
  font-size: 27px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.DesktopTitle1 {
  font-size: 62px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.MobileTitle3 {
  font-size: 31px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.MobileTitle2 {
  font-size: 34px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.Liennormal {
  font-size: 18px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.DesktopTitel3 {
  font-size: 38px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.Liengras {
  font-size: 18px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 600px;
  font-stretch: normal;
}

.CommonBodyPetitGras {
  font-size: 16px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.MobileBodyGrandStrong {
  font-size: 21px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.Lienpetit {
  font-size: 16px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.CommonBodyGrandGras {
  font-size: 24px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500px;
  font-stretch: normal;
}

.CommonBody {
  font-size: 18px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.MobileTitle1 {
  font-size: 44px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 700px;
  font-stretch: normal;
}

.CommonBodyGrand {
  font-size: 24px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}

.MobileBodyGrand {
  font-size: 21px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 300px;
  font-stretch: normal;
}
</style>
