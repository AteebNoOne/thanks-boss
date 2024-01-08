<template>
  <Profile />
  <Header title="Jobs publiés" image="post_a_job" />
  <div class="mycontainer--bg mycontainer--ellipsis">
    <div class="d-flex">
      <div>
        <SubMenu />
      </div>
      <div>
        <div class="jobs-published-container">
          <ExpandableDialogue :scope="scopeInformation" :title="titleInformation" :description="descriptionInformation"
            :onSide="true">
          </ExpandableDialogue>
          <ExpandableDialogue :scope="scopeWarning" :title="titleWarning" :description="descriptionWarning"
            :onSide="true">
          </ExpandableDialogue>
        </div>
        <div class="jobs-published-container">
          <div class="toggle-buttons-container">
            <ToggleButton :mode="'dark'" :name="'Tout'"></ToggleButton>
            <ToggleButton :mode="'standard'" :name="'Publié'"></ToggleButton>
            <ToggleButton :name="'Archivé'"></ToggleButton>
          </div>
          <div>
            <JobsPublishedCard v-for="(job, index) in jobData" :key="index" :picture="job.picture"
              :jobTitle="job.jobTitle" :jobReference="job.jobReference" :location="job.location" :contract="job.contract"
              :experience="job.experience" :date="job.date" />
            <JobsPublishedCard v-for="n in jobsPublishedCardCount" :key="n" />
            <SeeMoreButton :transparent="true" @click="addJobsPublishedCard"></SeeMoreButton>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import Profile from "@/components/nav/Profile.vue";
import SubMenu from "@/components/nav/SubMenu.vue";
import { mapMutations } from "vuex";
import ToggleButton from "@/components/inputs/ToggleButton.vue";
import JobsPublishedCard from "../../components/cards/JobsPublishedCard.vue";
import Header from "@/layout/Header.vue";
import ExpandableDialogue from '../../components/popups/ExpandableDialogue.vue'
import SeeMoreButton from "@/components/inputs/SeeMoreButton.vue";
import jobData from '@/components/popups/jobs.json';

export default {
  name: "JobsPublished",
  components: {
    Profile,
    SubMenu,
    ToggleButton,
    Header,
    ExpandableDialogue,
    SeeMoreButton,
    JobsPublishedCard,
  },
  methods: {
    addJobsPublishedCard() {
      this.jobsPublishedCardCount++;
    },
    ...mapMutations(["setActiveBreadcrumb"]),
  },
  created() {
    this.setActiveBreadcrumb("Jobs publiés");
  },
  data() {
    return {
      jobData,
      scopeInformation: "information",
      titleInformation: "7 crédits disponibles.",
      descriptionInformation: "<strong>Pour rappel :</strong> les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats : nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
      scopeWarning: "warning",
      titleWarning: "1 crédit disponible (crédit insuffisant pour consulter les profils en mode nominatif) ",
      descriptionWarning: "<strong>Pour rappel :</strong><br> Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; Celle d’un profil ayant postulé à votre annonce = 2 crédits. <strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>",
      jobsPublishedCardCount: 3, // Initial count of displayed cards
    }
  }
};
</script>

<style scoped>
.jobs-published-container {
  width: 979px;
  margin-bottom: 27px;
}

.mycontainer--bg {
  background-image: url("@/assets/visuel_TB_grand.png"),
    url("@/assets/Ellipse_0.png");
}

.mycontainer--ellipsis {
  background-position: 0px 0, 1246px 560px;
}

.toggle-buttons-container {
  display: flex;
  width: 100%;
  gap: 40px;
}

.toggle-buttons-container div {
  display: flex;
}

.toggle-button {
  gap: 10px;
}
</style>
