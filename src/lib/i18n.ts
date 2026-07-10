"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      brand: "Athukorala Group (PVT) LTD.",
      tagline: "Pitigala Sri Lanka",
      search: "Search plantations, reports, diseases...",
      notifications: "Notifications",
      nav: {
        overview: "Overview",
        disease: "Disease Detection",
        weather: "Weather Analysis",
        map: "Plantation Map",
        yield: "Yield Prediction",
        "yield-loss": "Yield Loss",
        harvest: "Harvest Timing",
        risk: "Risk Assessment",
        fertilizer: "Fertilizer Plan",
        treatment: "Treatment Guide",
        notifications: "Notifications",
        reports: "Reports",
      },
      group: { monitor: "Monitor", predict: "Predict", advise: "Advise", manage: "Manage" },
    },
  },
  si: {
    translation: {
      brand: "Athukorala Group (PVT) LTD.",
      tagline: "පිටිගල ශ්‍රී ලංකා",
      search: "වතු, වාර්තා, රෝග සොයන්න...",
      notifications: "දැනුම්දීම්",
      nav: {
        overview: "දළ විශ්ලේෂණය",
        disease: "රෝග හඳුනාගැනීම",
        weather: "කාලගුණ විශ්ලේෂණය",
        map: "වතු සිතියම",
        yield: "අස්වැන්න පුරෝකථනය",
        "yield-loss": "අස්වැන්න අලාභය",
        harvest: "නෙළුම් කාලය",
        risk: "අවදානම් තක්සේරුව",
        fertilizer: "පොහොර සැලැස්ම",
        treatment: "ප්‍රතිකාර මාර්ගෝපදේශය",
        notifications: "දැනුම්දීම්",
        reports: "වාර්තා",
      },
      group: { monitor: "නිරීක්ෂණය", predict: "පුරෝකථනය", advise: "උපදෙස්", manage: "කළමනාකරණය" },
    },
  },
  ta: {
    translation: {
      brand: "Athukorala Group (PVT) LTD.",
      tagline: "பிடிகல இலங்கை",
      search: "தோட்டங்கள், அறிக்கைகள், நோய்களைத் தேடுங்கள்...",
      notifications: "அறிவிப்புகள்",
      nav: {
        overview: "மேலோட்டம்",
        disease: "நோய் கண்டறிதல்",
        weather: "வானிலை பகுப்பாய்வு",
        map: "தோட்ட வரைபடம்",
        yield: "விளைச்சல் முன்னறிவிப்பு",
        "yield-loss": "விளைச்சல் இழப்பு",
        harvest: "அறுவடை நேரம்",
        risk: "இடர் மதிப்பீடு",
        fertilizer: "உர திட்டம்",
        treatment: "சிகிச்சை வழிகாட்டி",
        notifications: "அறிவிப்புகள்",
        reports: "அறிக்கைகள்",
      },
      group: { monitor: "கண்காணிப்பு", predict: "முன்னறிவிப்பு", advise: "ஆலோசனை", manage: "நிர்வாகம்" },
    },
  },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
}

export default i18n;
