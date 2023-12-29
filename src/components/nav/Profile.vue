<template>
  <div class="nav-recruteurconnect-container">
    <div class="nav-recruteurconnect-nav-recruteurconnect">
      <div class="nav-recruteurconnect-nav">
        <div class="nav-recruteurconnect-itemsnav">
          <a href="/home">
          <img src="../../assets/logo.png" alt="logoTBretenu1I1110" class="nav-recruteurconnect-logo-t-bretenu1"  />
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
            <img src="../../assets/nav/Vector.png" alt="PersongrandI1110" class="nav-recruteurconnect-persongrand1" />
            <div class="nav-recruteurconnect-collapse-arrow2">
              <img src="../../assets/nav/CollapseArrow.png" alt="CollapseArrowI1110"
                class="nav-recruteurconnect-collapse-arrow3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
  
<script>
import { mapState } from 'vuex';
export default {
  name: 'Profile',
  data() {
    return {
      navItems: [
        { text: "Concept", href: "https://www.thanks-boss.com/recruteur" },
        { text: "Profils", href: "Recharche" },
        { text: "Poster un job", href: "/PostJob" },
        { text: "Notre ADN", href: "#" },
        { text: "Tarifs", href: "#" },
      ],
    };
  },
  computed: {
    ...mapState(['activeBreadcrumb']),
  },
}
</script>

  
<style scoped>
.special-style a {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;
}

.nav {
  margin-left: 234px;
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
}

.nav-recruteurconnect-container {
  width: 1440px;
  display: flex;
  overflow: auto;
  margin: 0 auto;
  align-items: center;
  flex-direction: column;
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
  gap: 216px;
  width: 1327px;
  height: 72px;
  display: flex;
  position: relative;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.nav-recruteurconnect-itemsnav {
  gap: 50px;
  top: 0px;
  left: 0px;
  width: 909px;
  height: 72px;
  display: flex;
  position: absolute;
  align-items: center;
  flex-shrink: 0;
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
  gap: 19px;
  top: 15.5px;
  left: 1229px;
  width: 91px;
  display: flex;
  position: absolute;
  align-items: center;
  justify-content: flex-end;
}

.nav-recruteurconnect-compteentreprise1 {
  gap: 2px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.nav-recruteurconnect-persongrand1 {
  width: 30px;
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
  