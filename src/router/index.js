import { createRouter, createWebHistory } from "vue-router";
import Register from "@/pages/RegisterLogin/Register";
import Login from "@/pages/RegisterLogin/Login";
import Success from "@/pages/PurchaseCorridor/Success.vue";
import purchaseCorridorRoute from "@/router/purchaseCorridorRoute";
import Paypal from "@/pages/PurchaseCorridor/Paypal.vue";
import Home from "@/pages/Home/Home.vue";
import Contact from "@/pages/Contact/Contact";
import FormuleStarter from "@/pages/SubscribeFormula/CasFormuleStarter/FormuleStarter.vue";
import FormuleStarterManage from "@/pages/SubscribeFormula/CasFormuleStarter/FormuleStarterManage.vue";
import FormuleDouble from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/FormuleDouble.vue";
import FormuleDoubleManage from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/FormuleDoubleManage.vue";
import ConfigureCustom from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/ConfigureCustom.vue";
import ConfigureCustomSummary from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/ConfigureCustomSummary.vue";
import Terminate from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/Terminate.vue";
import TerminateOne from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/TerminateOne.vue";
import TerminateOneBis from "@/pages/SubscribeFormula/CasDoubleFormulePackProPlusCustom/TerminateOneBis.vue";
import BusinessAccountSettings from "@/pages/BusinessAccount/BusinessAccountSettings.vue";
import PostJob from "@/pages/PostJob/PostJob.vue";
import PopupTest from "@/pages/Tests/PopupTest.vue";
import NotFoundPage from "@/pages/Tests/NotFoundPage.vue";
import Recherche from "@/pages/Recherche/Recherche.vue";

import Favorites from "@/pages/Preferences/Favorites.vue";
import JobsPublished from "@/pages/Preferences/JobsPublished.vue";
import Alerts from "@/pages/Preferences/Alerts.vue";
import DetailedProfileDialogue from "@/components/popups/DetailedProfileDialogue.vue";
import Tarifs from "@/pages/Tarifs/Tarifs.vue";
import VerifyingStripe from "@/pages/PurchaseCorridor/VerifyingStripe.vue";
import store from "@/store";

const routes = [
    // Tarifs
  {
    path: "/Tarifs",
    name: "Tarifs",
    component: Tarifs,
  },
  // Page not found
  {
    path: "/:pathMatch(.*)*",
    name: "NotFoundPage",
    component: NotFoundPage,
    meta: { isNotFoundPage: true },
  },

  // Alerts
  {
    path: "/Alerts",
    name: "Alerts",
    component: Alerts,
    meta: { requiresAuth: true },
  },

  // JobsPublished
  {
    path: "/JobsPublished",
    name: "JobsPublished",
    component: JobsPublished,
    meta: { requiresAuth: true },
  },
  // Favorite
  {
    path: "/Favorites",
    name: "Favorites",
    component: Favorites,
    meta: { requiresAuth: true },
  },
  // PostJob
  {
    path: "/PostJob",
    name: "PostJob",
    component: PostJob,
    meta: { requiresAuth: true },
  },
  // BusinessAccountSettings
  {
    path: "/BusinessAccountSettings",
    name: "BusinessAccountSettings",
    component: BusinessAccountSettings,
    meta: { requiresAuth: true },
  },
  // TerminateOneBis
  {
    path: "/TerminateOneBis",
    name: "TerminateOneBis",
    component: TerminateOneBis,
    meta: { requiresAuth: true },
  },
  // TerminateOne
  {
    path: "/TerminateOne",
    name: "TerminateOne",
    component: TerminateOne,
    meta: { requiresAuth: true },
  },
  // Terminate
  {
    path: "/Terminate",
    name: "Terminate",
    component: Terminate,
  },
  // ConfigureCustomSummary
  {
    path: "/ConfigureCustomSummary",
    name: "ConfigureCustomSummary",
    component: ConfigureCustomSummary,
    meta: { requiresAuth: true },
  },
  // ConfigureCustom
  {
    path: "/ConfigureCustom",
    name: "ConfigureCustom",
    component: ConfigureCustom,
    meta: { requiresAuth: true },
  },
  // FormuleDoubleManage
  {
    path: "/FormuleDoubleManage",
    name: "FormuleDoubleManage",
    component: FormuleDoubleManage,
    meta: { requiresAuth: true },
  },
  // Starter/manage formula
  {
    path: "/FormuleDouble",
    name: "FormuleDouble",
    component: FormuleDouble,
    meta: { requiresAuth: true },
  },
  // Starter/manage formula
  {
    path: "/FormuleStarterManage",
    name: "FormuleStarterManage",
    component: FormuleStarterManage,
    meta: { requiresAuth: true },
  },
  //
  {
    path: "/FormuleStarter",
    name: "FormuleStarter",
    component: FormuleStarter,
    meta: { requiresAuth: true },
  },
  //
  {
    path: "/Contact",
    name: "contact",
    component: Contact,
  },
  // home
  {
    path: "/",
    name: "home",
    component: Home,
  },
  // auth
  {
    path: "/register",
    name: "register",
    component: Register,
  },
  {
    path: "/login",
    name: "login",
    component: Login,
  },
  {
    path: "/popup",
    name: "PopupTest",
    component: PopupTest,
  },
  {
    path: "/recherche",
    name: "Recherche",
    component: Recherche,
  },
  {
    path: "/candidate",
    name: "DetailedProfileDialogue",
    component: DetailedProfileDialogue,
  },
  {
    path: "/success",
    name: "success",
    component: Success,
  },
  {
    path: "/paypal",
    name: "paypal",
    component: Paypal,
  },
  {
    path: "/VerifyingStripe",
    name: "verifying_stripe",
    component: VerifyingStripe,
  },
  
  // use purchaseCorridorRoute,
  ...purchaseCorridorRoute,
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 };
  },
});

router.beforeEach((to, from, next) => {
  console.log("Navigation guard triggered");
  
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    console.log("Checking authentication for protected route");
    
    const isAuthenticated = localStorage.getItem("accessToken") !== null;

    if (!isAuthenticated) {
      console.log("User not authenticated. Redirecting to login");
      next({ name: "login" });
    } else {
      console.log("User authenticated. Proceeding to the protected route");
      next();
    }
  } else {
    console.log("Route does not require authentication. Proceeding");
    next();
  }
});


export default router;
