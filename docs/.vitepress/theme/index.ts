import "./main.css";
import "@govtechsg/sgds-web-component";
import Layout from "./Layout.vue";
import RotatingTitle from "./RotatingTitle.vue";
import CardsBlock from "./CardsBlock.vue";
import LandingAnimation from "./LandingAnimation.vue";

export default {
  Layout,
  enhanceApp({ app }) {
    app.component("RotatingTitle", RotatingTitle);
    app.component("CardsBlock", CardsBlock);
    app.component("LandingAnimation", LandingAnimation);
  },
};
