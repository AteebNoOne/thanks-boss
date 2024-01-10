<template>
  <div class="" style="margin-left: 32px; margin-right: 60px;">
    <h4 class="sub-menu-title">
      Préférences
    </h4>
    <ol class="">
      <li class="list-group-item list"
        v-for="(breadcrumb, index) in preferencesItems" :key="index">
        <a :href="breadcrumb.href">{{ breadcrumb.text }}</a>
      </li>
    </ol>

    <h4 class="sub-menu-title">
      Paramètres
    </h4>
    <ol class="">
      <li class="list-group-item list"
        v-for="(breadcrumb, index) in settingsItems" :key="index">
        <a :href="breadcrumb.href"
           @click="breadcrumb.text === 'Formule souscrite' ? onAction() : null"
           @click.prevent="handleItemClick(breadcrumb)"
           >
           
          {{ breadcrumb.text }}
          
        </a>
      </li>
    </ol>
  </div>
</template>
  
<script>
import { mapGetters } from 'vuex';
import { mapState } from 'vuex';
export default {
  name: "SubMenu",
  data() {
    return {
      // Define your breadcrumb items here
      preferencesItems: [
        { text: "Favoris", href: "/favorites" },
        { text: "Jobs publiés", href: "/JobsPublished" },
        { text: "Alertes", href: "/alerts" }
      ],
      settingsItems: [
        { text: "Compte entreprise", href: "#" },
        { text: "Formule souscrite", href: "#" },
        { text: "Données d’identification", href: "#" },
        { text: "Se déconnecter", href: "#" }
      ]
    }
  },
  computed: {
    // ...mapState(['activeBreadcrumb']),
    ...mapGetters(['subscriptionLink'])
  },
  methods: {
    onAction() {
      this.$router.push(this.subscriptionLink);
    },
    handleItemClick(item) {
      if (item.text === "Formule souscrite") {
        this.onAction();
       } else if(item.text === "Compte entreprise") {
        this.$router.push("/BusinessAccountSettings");
      } else if(item.text === "Se déconnecter") {
        this.logout();
      }
    },
    logout() {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.location.reload();
    },
  }

};
</script>
  
<style scoped>
/* Set active */
/* .special-style a {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;
} */

.list-group-item a:hover {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;

}
.sub-menu-title:nth-of-type(2) {
  margin-top: 60px;
}

.sub-menu-title {
  font-weight: 500;
  font-size: 30px;
  margin-bottom: 24px;
}

.list {
  font-size: 24px;
  margin-bottom: 30px;
  line-height: 0.8;
}

ol {
  padding-left: 0 !important;
}

a {
  color: black;
  text-decoration: none;
}
</style>
  