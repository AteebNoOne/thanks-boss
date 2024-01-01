<template>
  <div>
    <div v-if="!paidFor">
      <h1>Subscribe to Thanks-Boss Monthly - {{ product.price }} USD</h1>

      <p>{{ product.description }}</p>

    </div>

    <div v-if="paidFor">
      <h1>Noice, you successfully subscribed to Thanks-Boss monthly</h1>
    </div>

    <div ref="paypal"></div>
  </div>
</template>

<script>

export default {
  name: "Paypal",

  data: function() {
    return {
      loaded: false,
      paidFor: false,
      product: {
        price: 118.8,
        description: "Thanks boss monthly",
        img: ""
      }
    };
  },
  mounted: function() {
    const script = document.createElement("script");
    script.src = "https://www.paypal.com/sdk/js?client-id=" + process.env.VUE_APP_PAYPAL_TEST_CLIENT_ID;

    script.addEventListener("load", this.setLoaded);
    document.body.appendChild(script);
  },
  methods: {
    setLoaded: function() {
      this.loaded = true;
      window.paypal
        .Buttons({
          createOrder: (data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  description: this.product.description,
                  amount: {
                    currency_code: "USD",
                    value: this.product.price
                  }
                }
              ]
            });
          },
          onApprove: async (data, actions) => {
            const order = await actions.order.capture();
            this.paidFor = true;
            console.log(order);
          },
          onError: err => {
            console.log(err);
          }
        })
        .render(this.$refs.paypal);
    }
  }
};
</script>