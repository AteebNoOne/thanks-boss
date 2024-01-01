import SubscriptionStage11 from "@/pages/PurchaseCorridor/SubscriptionStage11.vue";
import SubscriptionStage12 from "@/pages/PurchaseCorridor/SubscriptionStage12.vue";
import SubscriptionStage2 from "@/pages/PurchaseCorridor/SubscriptionStage2.vue";
import SubscriptionStage2bis from "@/pages/PurchaseCorridor/SubscriptionStage2bis.vue";
import SubscriptionStage31 from "@/pages/PurchaseCorridor/SubscriptionStage31.vue";
import SubscriptionStage32 from "@/pages/PurchaseCorridor/SubscriptionStage32.vue";
import SubscriptionStage4 from "@/pages/PurchaseCorridor/SubscriptionStage4.vue";
import SubscriptionStage5 from "@/pages/PurchaseCorridor/SubscriptionStage5.vue";
import store from "@/store";

const purchaseCorridorRoute = [
  // Purchase Corridor
  {
    path: "/subscriptionStage11",
    name: "subscriptionStage11",
    component: SubscriptionStage11,
  },
  {
    path: "/subscriptionStage12",
    name: "subscriptionStage12",
    component: SubscriptionStage12,
  },
  {
    path: "/subscriptionStage2",
    name: "subscriptionStage2",
    component: SubscriptionStage2,
  },
  {
    path: "/subscriptionStage2bis",
    name: "subscriptionStage2bis",
    component: SubscriptionStage2bis,
  },
  {
    path: "/subscriptionStage31",
    name: "SubscriptionStage31",
    component: SubscriptionStage31,
  },
  {
    path: "/subscriptionStage32",
    name: "SubscriptionStage32",
    component: SubscriptionStage32,
  },
  {
    path: "/subscriptionStage4",
    name: "SubscriptionStage4",
    component: SubscriptionStage4,
  },
  {
    path: "/subscriptionStage5",
    name: "SubscriptionStage5",
    component: SubscriptionStage5,
    beforeEnter: (to, from, next) => {
      if (store.state.paymentSuccess) {
        next();
      } else {
        next("/");
      }
    },
  },
];

export default purchaseCorridorRoute;
