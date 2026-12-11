import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Faq from "../views/Faq.vue";
import i18n from "../i18n";
import { LANGUAGES, pathFor } from "../data/site";

const views = { home: Home, faq: Faq };

// One route per language and page: /, /faq, /sk, /sk/faq, ...
// Route names are `<page>-<lang>` (home-en, faq-sk, ...).
const routes = LANGUAGES.flatMap(({ code }) =>
  Object.entries(views).map(([page, component]) => ({
    path: pathFor(code, page),
    name: `${page}-${code}`,
    component,
    meta: { lang: code, page },
  }))
);

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      // Wait a moment so sections that load data (map) have their final height.
      return new Promise((resolve) => {
        setTimeout(() => resolve({ el: to.hash, behavior: "smooth" }), 500);
      });
    }
    return { top: 0 };
  },
});

router.beforeEach((to) => {
  if (to.meta.lang) {
    i18n.global.locale.value = to.meta.lang;
  }
});

export default router;
