<div align="center">

# 🚦 TrafficFlow AI
### Metro Interstate Traffic Volume Prediction System

**An end-to-end machine learning web application for predicting hourly traffic volume from weather, temporal, and calendar information.**

![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-Frontend-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite&logoColor=white)
![scikit--learn](https://img.shields.io/badge/scikit--learn-ML-F7931E?logo=scikitlearn&logoColor=white)
![License](https://img.shields.io/badge/License-Not_specified-lightgrey)

</div>

---

## 📌 Overview

**TrafficFlow AI** predicts the expected **hourly traffic volume** on the Metro Interstate corridor using an offline-trained machine learning regression model. Instead of requiring users to understand the underlying data pipeline, the application provides an interactive interface where they can enter weather, date, time, and holiday details and receive a traffic-volume estimate.

The project brings together a data mining workflow, a saved **Random Forest Regressor** pipeline, a **FastAPI** prediction service, and a responsive **React** frontend. It is designed as a demonstration of how a trained data science model can become an accessible web application.

> **Scope:** Predictions are based on patterns learned from the historical Metro Interstate Traffic Volume dataset. This is **not** a live sensor feed, live traffic monitor, route planner, or a guarantee of current road conditions.

## ✨ Features

- **Hourly traffic-volume estimation** from user-provided conditions
- **Weather-aware predictions** using temperature, rainfall, snowfall, cloud coverage, and weather category
- **Time-aware feature engineering** using hour, month, weekday, and cyclical time encoding
- **Holiday and weekend awareness**
- **Input validation** with Pydantic on the backend
- **Traffic-level indication** in the user interface
- **Responsive React interface** with interactive prediction and reset controls
- **REST API** for consuming the prediction model
- **Model status and health endpoint** for backend checks
- **Saved model inference** — no retraining required to run the web application

![TrafficFlow AI Home Page](screenshots/01-home-page.png)
![Traffic Prediction Form](screenshots/02-prediction-form.png)
![Traffic Prediction Insights](screenshots/03-insights.png)


## 📊 Dataset and prediction inputs

**Dataset:** Metro Interstate Traffic Volume dataset, containing historical observations of hourly traffic volume together with weather and calendar information.

The web API accepts:

| Field | Description |
|---|---|
| `date_time` | Date and time for the requested prediction |
| `temp` | Temperature in **Kelvin** |
| `rain_1h` | Rainfall in the previous hour |
| `snow_1h` | Snowfall in the previous hour |
| `clouds_all` | Cloud cover percentage (0–100) |
| `weather_main` | Weather category such as clear, clouds, rain, snow, or thunderstorm |
| `is_holiday` | `1` for a holiday, otherwise `0` |

The backend turns these inputs into **27 model features**, including weather indicator columns, rain/snow flags, weekend information, date-time components, and cyclical sine/cosine encodings for hour and month. These features are passed to the saved model pipeline in the expected column order.

## 🧠 Machine learning workflow

The project follows a practical supervised-learning workflow:

1. **Data understanding** — inspect historical traffic, weather, and temporal variables.
2. **Data preparation** — address data quality issues and prepare model-ready values.
3. **Feature engineering** — derive calendar, weather-indicator, and cyclical time features.
4. **Model development** — train and compare regression approaches.
5. **Model selection** — use time-series cross-validation to compare predictive performance.
6. **Model evaluation** — assess the selected model on held-out test data.
7. **Model packaging and serving** — save the trained pipeline with Joblib and expose predictions through FastAPI.
8. **Application integration** — connect a React user interface to the prediction API.

### Models evaluated

- Linear Regression
- K-Nearest Neighbors Regressor
- Decision Tree Regressor
- Random Forest Regressor
- Gradient Boosting Regressor

### 🏆 Selected model: Random Forest Regressor

The final model was selected based on **time-series cross-validation RMSE**, following hyperparameter tuning.

| Evaluation metric | Reported result |
|---|---:|
| Cross-validation RMSE | **441.11** |
| Test MAE | **249.42** |
| Test RMSE | **413.72** |
| Test R² | **0.9559** |

**Interpretation:** The reported test R² indicates that the fitted model explained approximately **95.59%** of the variation in the held-out test target values. The error metrics are expressed in traffic-volume units. Actual performance on future or out-of-distribution conditions can differ from these historical test results.


### Technology stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS, Axios, Lucide React, Motion, Recharts |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Machine learning | scikit-learn, Pandas, NumPy, Joblib |
| Version control | Git, GitHub |


## 📚 Acknowledgment

This project uses the **Metro Interstate Traffic Volume** historical dataset as its prediction problem and demonstrates an end-to-end machine learning application, from data mining and model evaluation to API-driven web inference.

---

<div align="center">

**TrafficFlow AI — Turning historical traffic patterns into accessible predictions.**

</div>
