<template>
  <div class="d-flex justify-content-center" style="margin: 96px 10px 20px;">
    <img src="@/assets/logo.png" />
    <nav style="--bs-breadcrumb-divider: '>'" aria-label="breadcrumb">
      <ol class="breadcrumb">
        <li class="breadcrumb-item" :class="{ 'special-style': breadcrumb.text === activeBreadcrumb }"
          v-for="(breadcrumb, index) in breadcrumbs" :key="index">
          <a :href="breadcrumb.href">{{ breadcrumb.text }}</a>
        </li>
      </ol>
    </nav>
  </div>
</template>

<script>
import { mapState } from 'vuex';
export default {
  name: "HeaderBreadcrumb",
  data() {
    console.log(process.env.VUE_APP_BASE_URL);
    return {
      breadcrumbs: [
        { text: "Créer votre compte", href: `${process.env.VUE_APP_BASE_URL}/subscriptionStage11` },
        { text: "> Informations utilisateur", href: `${process.env.VUE_APP_BASE_URL}/subscriptionStage12` },
        { text: "> Votre offre", href: `${process.env.VUE_APP_BASE_URL}/subscriptionStage2` },
        { text: "> Informations de paiement", href: `${process.env.VUE_APP_BASE_URL}/subscriptionStage31` },
        { text: "> Résumé de la commande", href: `${process.env.VUE_APP_BASE_URL}/subscriptionStage4` }
      ]
    }
  },
  computed: {
    ...mapState(['activeBreadcrumb']),
  },

};
</script>

<style scoped>
nav {
  font-size: 18px;
  margin-top: 16px;
  margin-left: 26px;
}

/* Set active */
.special-style a {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;
}

.breadcrumb-item+.breadcrumb-item::before {
  float: left;

  color: var(--bs-breadcrumb-divider-color);
  content: var(--bs-breadcrumb-divider, "/");

}

.breadcrumb-item + .breadcrumb-item::before {
  content: none;
  margin-left: 40px;
}

.breadcrumb-item + .breadcrumb-item {
    padding-left: 20px;
}

img {
  width: 184px;
}

a {
  color: #000000;
  text-decoration: none;
}
</style>
