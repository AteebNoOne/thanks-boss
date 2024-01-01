<template>
    <div>
      <div v-if="loading" class="loading-container">
        <div class="loading-spinner"></div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'VerifyingStripe',
    data() {
      return {
        loading: true,
        status:true
      };
    },
    methods: {
      simulateLoading() {
        setTimeout(() => {
          this.loading = false;
          this.$store.dispatch('setPaymentSuccess', this.status);
          this.$router.push("/subscriptionStage5");
        }, 10);
      },
    },
    created() {
      this.simulateLoading();
    },
  };
  </script>
  
  <style scoped>
  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
  
  .loading-spinner {
    border: 8px solid #f3f3f3;
    border-top: 8px solid #3498db;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  </style>
  