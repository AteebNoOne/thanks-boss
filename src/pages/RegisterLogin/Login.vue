<template>
  <div class="card-container mycontainer mycontainerbg mycontainer--ellipsis">
    <div class="card-base card--base">
      <div>
        <img src="@/assets/Group.png" alt="" class="mt-5 pt-2" />
        <h5 class="mt-4 title">Ravi de vous revoir !</h5>
        <p v-if="errorDetails" class="text-danger">{{ errorDetails }}</p>
        <div @click="signInWithGoogle" class="google-container" style="cursor: pointer;">
          <img src="@/assets/Google.png" alt="Google icon">
          <div class="google-text">
            <span style="font-weight: 600;">Se connecter via Google</span>
          </div>
        </div>
        <p>- ou - </p>
        <form @submit.prevent="submitForm" class="form mt-3">
          <div class="mb-3 bg-white d-flex">
            <label for="email" class="mx-4">Email:</label>
            <input type="text" id="email" v-model="formData.email" required placeholder="exemple@thanks-boss.com">
          </div>
          <div class="mb-3 bg-white d-flex">
            <label for="password" class="mx-4">Mot de passe</label>
            <input type="password" id="password" v-model="formData.password" required placeholder="Motdepasse12345">
          </div>
          <div class="my-3 d-flex">
            <button type="button" class="cancel-button">Annuler</button>
            <button type="submit" class="register-button">Se connecter</button>
          </div>
          <p class="underline mb-2 font-size-16">Mot de passe oublié ?</p>
          <p class="font-size-16">Vous débutez sur Thanks-Boss ? <a class="underline u-colour-black" href="/register">S’inscrire
            </a>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { decodeCredential } from 'vue3-google-login';
import { googleOneTap } from 'vue3-google-login';
import axios from "@/services/axios.js";
import { useRouter } from 'vue-router'; // Import useRouter

const errorDetails = ref(null); // Declare errorDetails as a ref
const googleLoggedIn = ref(false);
const user = ref(null);
const router = useRouter(); // Use the useRouter hook to access the router instance

const signInWithGoogle = async () => {
  errorDetails.value = null;
  try {
    const response = await googleOneTap({
      clientId: '499109195466-3cgb1ucg8oon8ncdemjpveuqkv7n0i61.apps.googleusercontent.com',
      context: 'signin'
    });

    console.log(response)
    user.value = decodeCredential(response.credential);
    let regData = decodeCredential(response.credential);
    // console.log(regData);
    let random_string = "X7g@1#bQ9!Km&4zP3t44";
    let prePassword = regData.sub + random_string;

    axios.post('user/api-token/', {
      email: regData.email, password: prePassword
    })
      .then(response => {
        console.log('Login successful:', response.data);
        // googleLoggedIn.value = true;
        localStorage.setItem("accessToken",response.data.access);
        localStorage.setItem("refreshToken",response.data.refresh);
          router.push("/");
      })
      .catch(error => {
        if (error.response && error.response.data) {
          console.error('Login failed:', error.response.data);
          if (error.response.data.detail === "No active account found with the given credentials") {
            errorDetails.value = "This google account is not registered";
          }
        }
      });

  } catch (error) {
    console.error('Google Sign-In Failed:', error);
  }

};

</script>


<script>
import './styles.css';
import axios from "@/services/axios.js";
export default {
  name: 'Login',
  data() {
    return {
      formData: {
        email: '',
        password: '',
      },
    };
  },
  methods: {
    submitForm() {
      axios.post('user/api-token/', this.formData)
        .then(response => {
          console.log('Login successful:', response.data);
          localStorage.setItem("accessToken",response.data.access);
          localStorage.setItem("refreshToken",response.data.refresh);
          this.$router.push("/")
        })
        .catch(error => {
          console.error('Login failed:', error.response.data);
        });
    }
  }
};
</script>

<style scoped>
.card-base {
  width: 614px;
  height: 779.8px;
  margin-top: 170px;
  margin-bottom: 110px;
  margin-left: auto;
  margin-right: auto;
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 362px, 1246px 728px;
}
</style>