import { h } from "vue";

export const useIcons = () => {
  const CvIcon = () => h("img", { src: "/icons/cv.svg", class: "w-5 h-5" });
  const EmailIcon = () => h("img", { src: "/icons/email.svg", class: "w-5 h-5" });
  const LinkedInIcon = () => h("img", { src: "/icons/linkedin.svg", class: "w-5 h-5" });
  const TwitterIcon = () => h("img", { src: "/icons/twitter.svg", class: "w-5 h-5" });
  const LogoIcon = () => h("img", { src: "/icons/logo.svg", class: "w-5 h-5" });

  return {
    CvIcon,
    EmailIcon,
    LinkedInIcon,
    TwitterIcon,
    LogoIcon,
  };
};
