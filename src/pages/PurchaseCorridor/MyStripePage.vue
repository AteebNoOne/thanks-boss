<template>
    <div>
      <stripe-checkout
        ref="checkoutRef"
        mode="subscription"
        :pk="publishableKey"
        :line-items="lineItems"
        :success-url="successURL"
        :cancel-url="cancelURL"
        @loading="v => loading = v"
      />
      <button @click="submit">Subscribe!</button>
    </div>
  </template>
  
  <script>
  import { VueStripeCheckout as StripeCheckout } from '@vue-stripe/vue-stripe';
  export default {
    name: 'myStripe',
    components: {
      StripeCheckout,
    },
    data () {
      this.publishableKey = "pk_test_51OHnf7B8B0ayZ5yQWvIkB3EdZoMGG1fUeYf2YvJcwSvhNP3TFpWTcVLoXmQfKvx2eIbHQ53M7ZOX6lWohGlgGGqr002uW9hjak";
      return {
        loading: false,
        lineItems: [
          {
            price: 'price_1OPLouB8B0ayZ5yQbQ4qZvCq', // The id of the recurring price you created in your Stripe dashboard
            quantity: 1,
          },
        ],
        successURL: 'http://localhost:8080/',
        cancelURL: 'http://localhost:8080/login',
      };
    },
    methods: {
      submit () {
        // You will be redirected to Stripe's secure checkout page
        this.$refs.checkoutRef.redirectToCheckout();
      },
    },
  };
  </script>