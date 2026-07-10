<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# 🌱 Tea Plantation Monitoring System

A comprehensive web-based decision support platform designed to improve tea plantation management through intelligent disease detection, yield analysis, weather monitoring, and plantation insights. This system is developed specifically for **Athukorala Tea Factory – Pitigala Silanka**, supporting data-driven decision-making for tea cultivation in Sri Lanka.

---

## 📖 Overview

The Tea Plantation Monitoring System is a centralized platform that assists tea plantation management by combining computer vision, predictive analytics, environmental monitoring, and plantation management into a single solution.

The system enables users to detect tea leaf diseases, estimate tea yield and yield loss, monitor weather conditions, receive fertilizer and treatment recommendations, visualize plantation locations, and generate detailed analytical reports.

Designed with Sri Lankan tea cultivation practices in mind, the platform helps improve plantation productivity while reducing crop losses caused by diseases and environmental conditions.

---

# ✨ Features

## 🌿 Tea Leaf Disease Detection

- Upload tea leaf images for analysis
- Detect common tea leaf diseases
- Healthy leaf identification
- Confidence score for predictions
- Disease severity assessment
- Disease information and symptoms

---

## 📊 Yield Prediction

Estimate expected tea production using plantation and environmental data.

Factors considered include:

- Weather conditions
- Plantation location
- Tea variety
- Plantation age
- Disease severity
- Historical production trends

---

## 📉 Yield Loss Prediction

Estimate potential production losses based on plantation conditions.

Results include:

- Estimated yield loss (%)
- Expected production
- Predicted production
- Estimated production loss
- Financial impact estimation

---

## 🌦️ Weather Analysis

Monitor weather conditions affecting tea cultivation.

Includes:

- Temperature
- Rainfall
- Relative Humidity
- Wind Speed
- Weather Forecast
- Historical Weather Trends

---

## 🌱 Fertilizer Recommendation System

Receive fertilizer recommendations based on plantation conditions.

Recommendations consider:

- Soil condition
- Tea variety
- Plantation age
- Growth stage
- Nutrient requirements

Outputs include:

- Recommended fertilizer
- Recommended quantity
- Application schedule
- Additional notes

---

## 💡 Treatment & Management Recommendations

Provide practical guidance after disease identification.

Includes:

- Treatment recommendations
- Preventive measures
- Plantation management practices
- Recovery guidelines

---

## 📍 Location-Based Risk Assessment

Evaluate plantation risk according to different tea-growing regions in Sri Lanka.

Risk Levels:

- 🟢 Low
- 🟡 Medium
- 🔴 High

Assessment is based on:

- Weather conditions
- Historical disease occurrence
- Regional climate
- Environmental factors

---

## 🗺️ Interactive Plantation Map

Interactive visualization of plantation locations.

Features include:

- Plantation locations
- Regional information
- Disease hotspots
- Weather information
- Risk indicators

---

## 📈 Production Analytics Dashboard

Interactive dashboard providing plantation insights.

Visualizations include:

- Monthly production trends
- Yield analysis
- Disease distribution
- Weather trends
- Yield loss statistics
- Regional comparison
- Plantation performance

---

## 📅 Harvest Time Prediction

Recommend suitable harvesting periods using plantation and weather conditions.

Recommendations consider:

- Weather
- Plantation condition
- Tea variety
- Disease status

---

## 🔔 Notifications

Receive important plantation alerts.

Examples include:

- Weather alerts
- Disease risk alerts
- Fertilizer reminders
- Harvest reminders

---

## 📄 Downloadable Reports

Generate professional PDF reports containing:

- Disease analysis
- Yield prediction
- Yield loss estimation
- Weather summary
- Fertilizer recommendation
- Treatment recommendation
- Risk assessment
- Plantation summary

---

## 🌐 Multi-language Support

The platform supports:

- 🇬🇧 English
- 🇱🇰 Sinhala
- 🇱🇰 Tamil

---

# 🏗️ System Modules

- Disease Detection
- Yield Prediction
- Yield Loss Prediction
- Weather Analysis
- Fertilizer Recommendation
- Treatment Recommendation
- Plantation Risk Assessment
- Harvest Prediction
- Production Dashboard
- Plantation Mapping
- Report Generation
- Notification Management

---

# 📂 Project Structure

```
Tea-Plantation-Monitoring-System/
│
├── backend/
│
├── frontend/
│
├── datasets/
│   ├── tea_leaf_images/
│   ├── weather/
│   ├── production/
│   ├── yield_loss/
│   ├── fertilizer/
│   ├── soil/
│   ├── treatment/
│   └── plantation/
│
├── models/
│
├── uploads/
│
├── reports/
│
├── documentation/
│
├── README.md
│
└── LICENSE
```

---

# 📊 Datasets

The system utilizes multiple datasets, including:

- Tea Leaf Disease Images
- Weather Data
- Tea Production Records
- Yield Records
- Yield Loss Records
- Soil Data
- Fertilizer Information
- Plantation Information
- Tea Variety Information
- Disease Treatment Information
- Harvest Records
- Regional Risk Data

---

# 🛠️ Technology Stack

## Frontend

- Next.js
- TypeScript
- Tailwind CSS

## Backend

- Flask
- Python

## Database

- MySQL

## Machine Learning

- TensorFlow
- Keras
- Scikit-learn

## Data Processing

- Pandas
- NumPy

## Visualization

- Chart.js

## Maps

- Leaflet

## Report Generation

- jsPDF

---

# 🎯 Objectives

- Improve tea plantation monitoring
- Detect tea leaf diseases efficiently
- Estimate tea production
- Predict potential yield losses
- Assist fertilizer planning
- Support plantation management decisions
- Improve productivity
- Reduce plantation losses

---

# 🔒 Data Privacy

- Secure data handling
- Controlled access
- Image processing with protected storage
- Plantation information confidentiality

---

# 🚀 Future Enhancements

- Mobile application
- Drone image integration
- Satellite imagery support
- Soil sensor integration
- Automated weather station connectivity
- Advanced plantation analytics
- Supplier management
- Factory management dashboard

---

# 🤝 Acknowledgements

Special thanks to:

- Athukorala Group (PVT) LTD
- Supervisors and staff members
- Tea plantation professionals who contributed valuable domain knowledge

---

# 📜 License

This project was developed as part of an internship at Athukorala Group (PVT) LTD for educational and professional development purposes

---

🌿 Supporting Smarter Tea Plantation Management for Athukorala Group (PVT) LTD. ⭐
>>>>>>> 6f7786ef875c483d5b7ffad97e267fee8981c0a6
