<template>
    <HeaderBreadcrumb />
    <div class="card-container mycontainer--bg mycontainer--ellipsis">
        <div class="card-base card--base">
            <div>
                <img src="@/assets/Group.png" alt="" class="" />
                <h5 class="mb-4 title" style="margin-top: 26px">Créez votre compte</h5>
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
                        <input type="email" id="email" v-model="formData.email" required
                            placeholder="exemple@thanks-boss.com">
                    </div>
                    <div class="bg-white d-flex">
                        <label for="password" class="mx-4">Mot de passe:</label>
                        <input type="password" id="password" v-model="formData.password" required
                            placeholder="Motdepasse12345">
                    </div>
                    <div class="bg-white d-flex">
                        <label for="password2" class="mx-4">Confirmer</label>
                        <input type="password" id="password2" v-model="formData.password2" required
                            placeholder="Motdepasse12345">
                    </div>
                    <p style="font-size: 14px; font-weight: 300; text-align: left;">En créant un compte ou en vous
                        connectant, vous
                        comprenez et acceptez les
                        <a class="underline u-colour-black" href="https://www.thanks-boss.com/cgu">conditions
                            d'utilisation</a>
                        de
                        Thanks-Boss. Vous confirmez également avoir pris connaissance de notre <span>politique relative aux
                            cookies</span> et de
                        notre <a class="underline u-colour-black"
                            href="https://www.thanks-boss.com/politique-confidentialite">politique de confidentialité.</a>
                    </p>

                    <div class="mt-3 d-flex">
                        <button type="button" class="cancel-button">Annuler</button>
                        <button type="submit" class="register-button">Continuer</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
  
  
  
<script>
import './register.css';
import axios from "@/services/axios.js";
import HeaderBreadcrumb from '@/components/subscription/HeaderBreadcrumb.vue';
import { mapMutations } from 'vuex'
import { mapActions } from 'vuex';
import { googleOneTap } from 'vue3-google-login';
import { decodeCredential } from 'vue3-google-login';
export default {
    name: 'SubscriptionStage11',
    data() {
        return {
            formData: {
                email: '',
                password: '',
                password2: '',
                type_user: 'recruiter'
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
    created() {
        this.setActiveBreadcrumb('Créer votre compte');
    },
    methods: {
        ...mapMutations(['setActiveBreadcrumb']),
        ...mapActions(['updateRegistrationData']),
        submitForm() {
            this.updateRegistrationData(this.formData);
            // Navigate to the next view, e.g., using Vue Router
            this.$router.push('/SubscriptionStage12');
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
                const initialRegistrationData = {
                    email: registrationData.email,
                    password: prePassword,
                    password2: prePassword,
                    type_user: "recruiter"
                };
                console.log("initialRegistrationData", initialRegistrationData);
                this.updateRegistrationData(initialRegistrationData);
            // Navigate to the next view, e.g., using Vue Router
            this.$router.push('/SubscriptionStage12');
            }
            catch (error) {
                if (error.response.data) {
                        console.error('Register failed:', error.response.data);
                    }
                    if (error.response.data.email.includes("Un objet account avec ce champ email existe déjà.")) {
                        console.log("Email already registered")
                    }
            }
        }
    },
    components: {
        HeaderBreadcrumb
    }
};
</script>
  
  
<style scoped>
/* Set active */
.breadcrumb-item:first-child a {
    text-decoration: none;
    border-bottom: 3px solid #FBDE2F;
}

.card--base {
    width: 664px;
    height: 925.8px;
    padding: 58px 10px;
    margin-top: 20px;
    margin-bottom: 110px;
}

.mycontainer--ellipsis {
    /* Last value e.g. 700 is vertical to move ellipsis */
    background-position: 0px 362px, 1246px 530px;
}
</style>
  
  