<template>
  <div class="nav-recruteurconnect-container">
    <div class="nav-recruteurconnect-nav-recruteurconnect">
      <div class="nav-recruteurconnect-nav">
        <div class="nav-recruteurconnect-itemsnav">
          
          <a href="/">
            <img
              src="../../assets/logo.png"
              alt="logoTBretenu1I1110"
              class="nav-recruteurconnect-logo-t-bretenu1"
            />
          </a>
          <!-- Loop through nav items -->
          <ol class="nav-recruteurconnect-itemsnav nav" v-if="user">
            <li
              v-for="(item, index) in navItems"
              :key="index"
              class="nav-recruteurconnect-item"
              :class="{ 'special-style': item.text === activeBreadcrumb }"
            >
              <a :href="item.href" class="u-colour-black">
                {{ item.text }}
              </a>
            </li>
          </ol>
          <ol class="nav-recruteurconnect-itemsnav nav" v-else>
            <li
              v-for="(item, index) in navItemsNotConnected"
              :key="index"
              class="nav-recruteurconnect-item"
              :class="{ 'special-style': item.text === activeBreadcrumb }"
            >
              <a :href="item.href" class="u-colour-black">
                {{ item.text }}
              </a>
            </li>
          </ol>

        </div>
        <div class="nav-recruteurconnect-connexion">
          <div
            v-if="user"
            class="nav-recruteurconnect-compteentreprise1"
            @click="toggleDropdown"
          >
            <img
              src="../../assets/nav/Vector.png"
              alt="PersongrandI1110"
              class="nav-recruteurconnect-persongrand1"
            />
            <div class="dropdown">
              <img
                src="../../assets/nav/CollapseArrow.png"
                alt="CollapseArrowI1110"
              />
              <div
                class="dropdown-content"
                v-show="showDropdown"
                @mouseleave="toggleDropdown"
              >
                <!--  -->
                <ol class="no-bullets bottom-border">
                  <li
                    v-for="(item, index) in dropDownItemsTop"
                    :key="index"
                    class=""
                    
                  >
                  <!-- :class="{ 'special-style': item.text === activeBreadcrumb }" -->
                    <a :href="item.href" class="">
                      {{ item.text }}
                    </a>
                  </li>
                </ol>
                <!-- <ul class="no-bullets" style="margin-top: 8px">
                  <li><a href="/BusinessAccountSettings">Compte entreprise</a></li>
                  <li><a href="" @click="onAction">Formule souscrite</a></li>
                  <li><a href="">Données d’identification</a></li>
                  <li><a href="">Déconnexion</a></li>
                </ul> -->
                <ol class="no-bullets" style="margin-top: 8px">
                  <li
                    v-for="(item, index) in dropDownItemsBottom"
                    :key="index"
                    class=""
                    
                  >
                  <!--:class="{ 'special-style': item.text === activeBreadcrumb }"  -->
                    <a
                      :href="item.href"
                      class=""
                      @click.prevent="handleItemClick(item)"
                      
                    >
                      {{ item.text }}
                    </a>
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <div v-else>
            <CustomButton
              :ButtonName="'login'"
              :ButtonText="'Se connecter'"
              :ButtonType="'dark'"
              @click="gotoLogin"
            ></CustomButton>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import { mapGetters } from "vuex";
import CustomButton from "../../components/inputs/CustomButton.vue";
export default {
  name: "Profile",
  components: {
    CustomButton,
  },
  data() {
    return {
      user: localStorage.getItem("accessToken"),
      navItems: [
        { text: "Concept", href: "https://www.thanks-boss.com/recruteur" },
        { text: "Profils", href: "Recherche" },
        { text: "Poster un job", href: "/PostJob" },
        { text: "Notre ADN", href: "#" },
        { text: "Tarifs", href: "/Tarifs" },
      ],
      navItemsNotConnected: [
        { text: "Concept", href: "https://www.thanks-boss.com/recruteur" },
        { text: "Notre ADN", href: "#" },
        { text: "Tarifs", href: "/Tarifs" },
      ],
      dropDownItemsTop: [
        { text: "Favoris", href: "/favorites" },
        { text: "Jobs publiés", href: "/JobsPublished" },
        { text: "Alertes", href: "/alerts" },
      ],
      dropDownItemsBottom: [
        { text: "Compte entreprise", href: "/BusinessAccountSettings" },
        { text: "Formule souscrite", href: "" },
        { text: "Données d’identification", href: "" },

        { text: "Déconnexion", href: "#" },
      ],
      showDropdown: false, // new data property to control dropdown visibility
    };
  },
  methods: {
    toggleDropdown() {
      this.showDropdown = !this.showDropdown;
    },
    onAction() {
      this.$router.push(this.subscriptionLink);
    },
    gotoLogin() {
      this.$router.push("/login");
    },
    handleItemClick(item) {
      if (item.text === "Formule souscrite") {
        this.onAction();
       } else if(item.text === "Déconnexion") {
        this.logout();
      } else {
        this.$router.push(item.href);
      }
    },

    logout() {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
window.location.reload();
    },
  },
  computed: {
    ...mapState(["activeBreadcrumb"]),
    ...mapGetters(["subscriptionLink"]),
  },
};
</script>

<style scoped>
li a {
  color: black;
  text-decoration: none;
}

.bottom-border {
  border-bottom: 1px solid black;
  padding-bottom: 110px;
}

.no-bullets li:not(:last-child) {
  margin-bottom: 10px;
}

.no-bullets {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.bottom-border li:last-child {
  margin-bottom: 8px;
}

.dropdown {
  position: absolute;
  top: 20px;
  right: 62px;
  display: inline-block;
  z-index: 10;
}

.dropdown-content {
  position: absolute;
  min-width: 286px;
  font-size: 18px;
  padding: 11px 20px;
  z-index: 1;
  top: 54px;
  right: 0;
  border-radius: 0px 0px 5px 5px;
  background: #fff;
  box-shadow: 0px 0px 14px 4px rgba(119, 93, 93, 0.12);
}

.special-style a {
  text-decoration: none;
  border-bottom: 3px solid #fbde2f;
}
.no-bullets li a:hover {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F; /* Change the color as needed */
}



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
