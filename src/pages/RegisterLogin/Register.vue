<template>
  <RecruiterRegistrationPopup @updateTypeUser="setTypeUser" />
  <div class="card-container mycontainer mycontainerbg mycontainer--ellipsis">
    <div class="card-base card--base">
      <div>
        <h5 class="mb-4 title">Offre “Starter”</h5>
        <p>Bénéficiez de crédits gratuits pour tester la plateforme ! </p>
        <p v-if="errorDetails" class="text-danger">{{ errorDetails }}</p>
        <p v-if="successDetails" class="text-danger">{{ successDetails }}</p>
        <div @click="signUpWithGoogle" class="google-container" style="cursor: pointer;">
          <img src="@/assets/Google.png" alt="Google icon">
          <div class="google-text">
            <span style="font-weight: 600;">S'inscrire via Google</span>
          </div>
        </div>
        <p class="mb-3">- ou -</p>
        <form @submit.prevent="submitForm" class="form">
          <div class="bg-white d-flex">
            <label for="email" class="mx-4">Email:</label>
            <input type="email" id="email" v-model="formData.email" required placeholder="exemple@thanks-boss.com">
          </div>
          <div class="bg-white d-flex">
            <label for="password" class="mx-4">Mot de passe:</label>
            <input type="password" id="password" v-model="formData.password" required placeholder="Motdepasse12345">
          </div>
          <div class="bg-white d-flex">
            <label for="password2" class="mx-4">Confirmer</label>
            <input type="password" id="password2" v-model="formData.password2" required placeholder="Motdepasse12345">
          </div>
          <p style="font-size: 14px; font-weight: 300; text-align: left;">En créant un compte ou en vous connectant, vous
            comprenez et acceptez les
            <a class="underline u-colour-black" href="https://www.thanks-boss.com/cgu">conditions d'utilisation</a>
            de
            Thanks-Boss. Vous confirmez également avoir pris connaissance de notre <span>politique relative aux
              cookies</span> et de
            notre <a class="underline u-colour-black"
              href="https://www.thanks-boss.com/politique-confidentialite">politique de confidentialité.</a>
          </p>

          <div class="mt-3 d-flex">
            <button type="button" class="cancel-button">Annuler</button>
            <button type="submit" class="register-button">Tester !</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>



<script>

import axios from "@/services/axios.js";
import { googleOneTap } from 'vue3-google-login';
import { decodeCredential } from 'vue3-google-login';
import RecruiterRegistrationPopup from '@/components/popups/RecruiterRegistrationPopup.vue';

export default {
  name: 'Register',
  components: {
    RecruiterRegistrationPopup,
  },
  data() {
    return {
      formData: {
        email: '',
        password: '',
        password2: '',
        type_user: ''
      },
      mockUsers: [
        { id: 1, username: 'user1', email: 'user1@example.com' },
        { id: 2, username: 'user2', email: 'user2@example.com' },
        { id: 3, username: 'user3', email: 'user3@example.com' }
      ],
      errorDetails: null,
      successDetails: null
    };
  },

  methods: {
    setTypeUser(type_user) {
      this.formData.type_user = type_user;
      console.log("object",this.formData.type_user );
    },
    submitForm() {
      console.log('Form submitted. Mock Users:', this.mockUsers);
      console.log("Type on classic", this.formData.type_user);
      axios.post('user/register/', this.formData)
        .then(response => {
           console.log('Registration successful:', response.data);
           console.log(this.formData.type);
           console.log("Type on classic", this.formData.type_user);
           this.$router.push("/")
        })
        .catch(error => {
          console.error('Registration failed:', error.response.data);
        });
    },
    async signUpWithGoogle() {
      this.errorDetails = null;
      this.successDetails = null;
      try {
        const response = await googleOneTap({
          clientId: '499109195466-3cgb1ucg8oon8ncdemjpveuqkv7n0i61.apps.googleusercontent.com',
          context: 'signup'
        });

        let registrationData = decodeCredential(response.credential);

        let random_string = "X7g@1#bQ9!Km&4zP3t44";
        let prePassword = registrationData.sub + random_string;

        const finalSubmit = {
          email: registrationData.email,
          password: prePassword,
          password2: prePassword,
          type_user: this.formData.type_user
        };

        console.log("Final:",finalSubmit);

        axios.post('user/register/', finalSubmit)
          .then(response => {
             console.log('Register successful:', response.data);
            this.successDetails = "Register successful";
            console.log("On google regster", finalSubmit.type_user);
          })
          .catch(error => {
            if (error.response.data) {
              console.error('Register failed:', error.response.data);
            }
            if (error.response.data.email.includes("Un objet account avec ce champ email existe déjà.")) {
              console.log("Email already registered")
              this.errorDetails = "Email already registered";
            }
          });

      } catch (error) {
        console.error('Google Register Failed:', error);
        this.errorDetails = "Google Register Failed";
      }
    }
  }
};
</script>


<style scoped>
.card--base {
  width: 719px;
  height: 905.82px;
  padding: 70px 10px;
  margin-top: 110px;
  margin-bottom: 110px;
  margin-left: auto;
  margin-right: auto;
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 922px;
}
</style>

