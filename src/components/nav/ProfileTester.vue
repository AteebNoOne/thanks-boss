<template>
  <div class="nav-recruteurconnect-container">
    <div class="nav-recruteurconnect-nav-recruteurconnect">
      <div class="nav-recruteurconnect-nav">
        <div class="nav-recruteurconnect-itemsnav">
          <a href="/">
            <img src="../../assets/logo.png" alt="logoTBretenu1I1110" class="nav-recruteurconnect-logo-t-bretenu1" />
          </a>
          <!-- Loop through nav items -->
          <ol class="nav-recruteurconnect-itemsnav nav">
            <li v-for="(item, index) in navItems" :key="index" class="nav-recruteurconnect-item"
              :class="{ 'special-style': item.text === activeBreadcrumb }">
              <a :href="item.href" class="u-colour-black">
                {{ item.text }}
              </a>
            </li>
          </ol>
        </div>
        <div class="nav-recruteurconnect-connexion">
          <div class="nav-recruteurconnect-compteentreprise1">
            <CustomButton :ButtonName="'Tester'" :ButtonText="'Tester'" :ButtonType="'dark'" @click=""></CustomButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

  
<script>
import { mapState } from 'vuex';
import CustomButton from "../../components/inputs/CustomButton.vue";
export default {
  name: 'ProfileTester',
  components: {
    CustomButton,
  },
  data() {
    return {
      navItems: [
        { text: "Concept", href: "https://www.thanks-boss.com/recruteur" },
        { text: "Notre ADN", href: "#" },
        { text: "Tarifs", href: "/Tarifs" },
      ],
    };
  },
  methods: {
    // ... other methods
  },
  computed: {
    ...mapState(['activeBreadcrumb']),
  },
}
</script>

  
<style scoped>
/* .special-style a {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;

} */
.nav-recruteurconnect-item a:hover {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;
  line-height: 24px;
}

button {
  width: 100px;
  height: 41px;
  padding: 8px, 25px, 8px, 25px;
  border-radius: 50px;
  gap: 10px;
  background-color: black;
  color: white;
  font-size: 18px;
  border: none;
}

.sp
.nav {
  margin-left: 7px;
}

.nav-recruteurconnect-item {
  display: flex;
  align-items: center;
  color: rgba(0, 0, 0, 1);
  text-align: left;
  line-height: 140.9999966621399%;
  font-size: 24px;
  font-style: normal;
  font-family: Outfit;
  font-weight: 500;
  font-stretch: normal;
}
.nav-recruteurconnect-item a {
  text-decoration: none;
  margin-bottom: 0; /* Reduces space below the text */
  padding-bottom: 2px; /* Adjust this value as needed to bring the border closer */
}
.nav-recruteurconnect-item a {
  text-decoration: none;
}

.nav-recruteurconnect-container {
  width: 1440px;
  display: flex;

  margin: 0 auto;
  align-items: center;
  flex-direction: column;
  position: relative;
}

.nav-recruteurconnect-nav-recruteurconnect {
  gap: 10px;
  width: 100%;
  height: auto;
  display: flex;
  padding: 7px 54px;
  align-items: center;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  flex-direction: column;
  justify-content: space-between;
  background-color: rgba(255, 255, 255, 1);
  border-top-right-radius: 20px;
  border-top-left-radius: 20px;
}

.nav-recruteurconnect-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 72px;
}

.nav-recruteurconnect-itemsnav {
  display: flex;
  gap: 50px;
  align-items: center;
}

.nav-recruteurconnect-logo-t-bretenu1 {
  width: 184px;
}

.nav-recruteurconnect-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.nav-recruteurconnect-text06 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.nav-recruteurconnect-connexion {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.nav-recruteurconnect-compteentreprise1 {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.nav-recruteurconnect-persongrand1 {
  width: 30px;
  margin-right: 62px;
}

.nav-recruteurconnect-collapse-arrow2 {
  width: 45px;
  height: 44px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.nav-recruteurconnect-collapse-arrow3 {
  top: 0px;
  left: 0px;
  width: 44px;
  height: 44px;
  position: absolute;
}
</style>
  