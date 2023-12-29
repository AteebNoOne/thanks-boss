<template>
    <ExpandableDialogue :scope="scope" :title="title" :description="description" :onSide="true"></ExpandableDialogue>
</template>
<script>
import ExpandableDialogue from "./ExpandableDialogue"
export default {
  name: "InfoExpandable",
  components:{
    ExpandableDialogue
  },
  data(){
    return{
        scope:"information",
        title:"7 crédits disponibles.",
        description:"<strong>Pour rappel :</strong> les crédits vous permettent de visualiser les profils en mode nominatif (vous avez alors l’accès aux données personnelles des candidats: nom, données de contact). </br>Une consultation “nominative” d’un profil identifié lors d’une recherche = 5 crédits ; </br>Celle d’un profil ayant postulé à votre annonce = 2 crédits. </br><strong>Pour augmenter le nombre de crédits à votre disposition, modifiez les paramètres de votre formule :</strong>"
    }
  }
};
</script>