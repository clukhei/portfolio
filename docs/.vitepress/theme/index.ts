import "./main.css";
import "@govtechsg/sgds-web-component";
import Layout from "./Layout.vue";
import RotatingTitle from "./RotatingTitle.vue";
import CardsBlock from "./CardsBlock.vue";
import LandingAnimation from "./LandingAnimation.vue";
import AboutSection from "./AboutSection.vue";
import HorizontalScroll from "./HorizontalScroll.vue";
import ArticlesSection from "./ArticlesSection.vue";
import ContactSection from "./ContactSection.vue";
import SkillsSection from "./SkillsSection.vue";

export default {
  Layout,
  enhanceApp({ app }) {
    app.component("RotatingTitle", RotatingTitle);
    app.component("CardsBlock", CardsBlock);
    app.component("LandingAnimation", LandingAnimation);
    app.component("AboutSection", AboutSection);
    app.component("HorizontalScroll", HorizontalScroll);
    app.component("ArticlesSection", ArticlesSection);
    app.component("ContactSection", ContactSection);
    app.component("SkillsSection", SkillsSection);
  },
};
