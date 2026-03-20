# Gig Insurance Project

## Architecture & Structure Overview
Welcome to the Gig Insurance comprehensive repository! This monorepo encapsulates the full enterprise architecture for the Delivery Worker Income Protection Platform.

```
gig-insurance-project/
├── frontend/     # React.js SPA (Vite, Tailwind, Components/Pages)
├── backend/      # Spring Boot Java REST APIs (Controllers, Services, Entities)
├── ai-model/     # Python ML Models for dynamic Premium & Risk calculations
└── docs/         # Architecture notes and API documentation
```

## 1. Project Requirement Explanation
Delivery partners are the backbone of the quick-commerce and food delivery ecosystem. However, their income is directly tied to their active working hours. When unexpected, exogenous, and uncontrollable disruptions occur—such as extreme weather, natural disasters, or civic issues—they are unable to work. 
This project serves as a parametric insurance platform that automatically detects these widespread disruptions and instantly compensates delivery partners for their lost income.

## 2. Persona-Based Scenarios
**Persona:** Raju, a 28-year-old delivery partner in Vijayawada.
- **Scenario:** Raju buys the Weekly Premium plan for ₹30. A cyclone causes intense flooding. The delivery platforms halt operations. 
- **Action/Resolution:** Our platform's API detects the "Floods" condition. Since Raju's plan is active, the system automatically triggers a claim and deposits ₹500 into his wallet to compensate for the lost day without human intervention.

## 3. Application Workflow
1. **Enrollment**: Subscribes to the Weekly Premium Plan via the React Frontend.
2. **Monitoring**: The Spring Boot backend schedules chron jobs to monitor third-party data oracles.
3. **Trigger Event**: A severe disruption matches predefined parametric conditions.
4. **Verification**: Backend cross-references location and active plan status against PostgreSQL database.
5. **Payout**: An automated claim is processed via payment gateway integrations.

## 4. How the Weekly Premium Model Works
- **Micro-premiums**: Partners pay a small amount (e.g., ₹30 to ₹50).
- **Auto-deduction**: Seamlessly auto-deducts from their weekly earnings ledger.
- **Coverage Window**: Exactly 7 days.

## 5. Parametric Triggers
- **Heavy Rain & Floods**: (OpenWeatherMap, IMD).
- **Extreme Heat**: Temperatures > 45°C.
- **Pollution**: Severe/hazardous AQI levels.
- **Curfews & Strikes**: Verified local news aggregators.

## 6. Why Web/Mobile?
- **Mobile-First Approach**: Delivery partners spend 100% of working hours on mobile devices.
- **PWA (Progressive Web App)**: The frontend is architected to be downloadable as a PWA, ensuring a lightweight footprint.

## 7. AI/ML Utilization (See `/ai-model`)
- **Dynamic Risk Assessment**: Python ML algorithms analyze historical weather patterns.
- **Hyper-local Forecasting**: AI models predict the likelihood of localized flooding.
- **Anomaly Detection**: NLP models scan news for early indicators of strikes.

## 8. Premium Calculation & Fraud Detection
- **Calculation**: Actuarial algorithms apply Geolocation Risk and Seasonality factors (`ai-model/premium_model.py`).
- **Fraud**: Validated by re-verifying worker GPS pings and checking upstream delivery platform syncs to ensure zero active deliveries.

## 10. Tech Stack
- **Frontend**: React.js, Tailwind CSS, Axios, React Router.
- **Backend**: Java 17, Spring Boot, Spring Security (JWT), Spring Data JPA, PostgreSQL.
- **AI/ML**: Python 3.10, Pandas, Scikit-Learn.
- **Infrastructure**: Docker, AWS (EC2/RDS planned).

## 11. Development Plan
- **Phase 1**: Initial Directory Structure scaffolding and Boilerplate (Completed).
- **Phase 2**: Implement core Spring Boot APIs for policy creation and automated trigger scheduling.
- **Phase 3**: Connect React Frontend with JWT Authentication and real-time WebSocket updates.
- **Phase 4**: Integrate Python Model via a microservice (Flask/FastAPI) to the Spring Boot core.