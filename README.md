# ❤️ Heart Failure ML Risk Predictor
APP LINK :https://heart-failure-ml-risk-predicter.vercel.app/

### An Explainable Clinical Risk Prediction System Using Machine Learning

**Heart Failure ML Risk Predictor** is a machine learning project designed to predict the risk of heart failure using clinical and demographic patient data. The project demonstrates a complete machine learning workflow, from **data preprocessing and exploratory data analysis (EDA) to model training, evaluation, explainability, and deployment**.

> ⚠️ **Disclaimer:** This project is intended for educational and research purposes only. It is not a medical diagnostic tool and should not be used to make clinical decisions.

---

## 📌 Project Overview

Heart failure is a serious cardiovascular condition that can significantly affect a patient's health and quality of life. Early identification of patients who may be at higher risk can support further clinical assessment.

This project applies machine learning techniques to analyze patient information and generate a heart-failure risk prediction.

The system focuses on:

* 📊 Data preprocessing
* 🔍 Exploratory Data Analysis
* 🤖 Machine Learning model development
* 📈 Model evaluation
* 🧠 Explainable AI
* 🌐 Prediction interface / deployment
* 📋 Clinical risk visualization

---

## 🎯 Objectives

The main objectives of this project are:

1. Build a machine learning model for heart failure risk prediction.
2. Perform data cleaning and preprocessing.
3. Analyze important patterns and relationships in the dataset.
4. Compare different machine learning algorithms.
5. Evaluate models using appropriate performance metrics.
6. Identify important features influencing predictions.
7. Provide an easy-to-use prediction interface.
8. Demonstrate an end-to-end ML project suitable for academic and portfolio use.

---

## 🧠 Machine Learning Workflow

```text
Patient Dataset
      ↓
Data Cleaning
      ↓
Data Preprocessing
      ↓
Exploratory Data Analysis
      ↓
Feature Engineering
      ↓
Train / Test Split
      ↓
Model Training
      ↓
Model Evaluation
      ↓
Explainable AI
      ↓
Risk Prediction
      ↓
Deployment
```

---

## 📂 Project Structure

```text
heart-failure-ML-Risk-predicter/
│
├── data/
│   └── heart_failure_clinical_records.csv
│
├── notebooks/
│   ├── 01_data_preprocessing.ipynb
│   ├── 02_exploratory_data_analysis.ipynb
│   ├── 03_model_training.ipynb
│   └── 04_model_evaluation.ipynb
│
├── src/
│   ├── preprocessing.py
│   ├── train_model.py
│   ├── predict.py
│   └── evaluation.py
│
├── models/
│   └── heart_failure_model.pkl
│
├── app/
│   └── app.py
│
├── results/
│   ├── confusion_matrix.png
│   ├── feature_importance.png
│   └── model_comparison.png
│
├── requirements.txt
├── README.md
└── LICENSE
```

---

## 📊 Dataset

The project uses clinical patient information containing features such as:

| Feature                  | Description                           |
| ------------------------ | ------------------------------------- |
| Age                      | Age of the patient                    |
| Anaemia                  | Whether the patient has anaemia       |
| Creatinine Phosphokinase | Level of CPK enzyme                   |
| Diabetes                 | Diabetes condition                    |
| Ejection Fraction        | Percentage of blood leaving the heart |
| High Blood Pressure      | Hypertension condition                |
| Platelets                | Platelet count                        |
| Serum Creatinine         | Serum creatinine level                |
| Serum Sodium             | Serum sodium level                    |
| Sex                      | Patient sex                           |
| Smoking                  | Smoking status                        |
| Time                     | Follow-up period                      |
| Death Event              | Target variable                       |

The target variable represents whether a death event occurred during the follow-up period.

---

## 🔧 Technologies Used

### Programming Language

* Python

### Data Processing

* Pandas
* NumPy

### Data Visualization

* Matplotlib
* Seaborn

### Machine Learning

* Scikit-learn

### Explainable AI

* Feature Importance
* SHAP / model interpretability techniques

### Deployment

* Streamlit

### Development Tools

* Jupyter Notebook
* VS Code
* Git
* GitHub

---

## 🤖 Machine Learning Models

The project can compare multiple classification algorithms, including:

* Logistic Regression
* Decision Tree
* Random Forest
* K-Nearest Neighbors
* Support Vector Machine
* Gradient Boosting

The best-performing model can then be selected based on evaluation metrics.

---

## 📈 Model Evaluation

The models can be evaluated using:

* Accuracy
* Precision
* Recall
* F1-Score
* ROC-AUC
* Confusion Matrix

Example:

```text
Accuracy
Precision
Recall
F1-Score
ROC-AUC
```

For a medical-risk prediction project, **recall, precision, F1-score, and ROC-AUC should be considered along with accuracy**, rather than relying on accuracy alone.

---

## 🧠 Explainable AI

A major component of this project is explainability.

Instead of only displaying:

```text
Prediction: High Risk
```

the system can provide information about which patient features contributed most strongly to the prediction.

Example:

```text
Prediction: Higher Risk

Important Factors:
✓ Age
✓ Ejection Fraction
✓ Serum Creatinine
✓ Serum Sodium
✓ Diabetes
```

This makes the project more transparent and demonstrates how machine learning predictions can be interpreted.

---

## 🌐 Application

The final application can provide a simple interface where users enter patient information.

Example:

```text
Age:                 65
Ejection Fraction:   30
Serum Creatinine:    1.8
Serum Sodium:        135
Diabetes:            Yes
High Blood Pressure: Yes
Smoking:             No
```

The application then produces a model-based risk prediction.

```text
-----------------------------------
      HEART FAILURE RISK
-----------------------------------

Prediction: Higher Risk

Model Confidence: XX%

Important Factors:
• Ejection Fraction
• Age
• Serum Creatinine

-----------------------------------
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/heart-failure-ML-Risk-predicter.git
```

### 2. Navigate to the project

```bash
cd heart-failure-ML-Risk-predicter
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the environment

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

---

## ▶️ Run the Application

If using Streamlit:

```bash
streamlit run app/app.py
```

The application will open in your browser.

---

## 📌 Example Prediction

```text
Input Patient Data
        ↓
Preprocessing
        ↓
Trained ML Model
        ↓
Risk Prediction
        ↓
Explainable Results
```

Possible output:

```text
Prediction: Higher Risk

Risk Probability: 72%

Top Contributing Features:
1. Ejection Fraction
2. Serum Creatinine
3. Age
4. Serum Sodium
```

---

## 📊 Expected Project Results

The project aims to demonstrate:

* Complete ML pipeline implementation
* Effective clinical data preprocessing
* Meaningful exploratory analysis
* Comparison of multiple ML algorithms
* Reliable model evaluation
* Explainable predictions
* User-friendly deployment

Actual performance values should be reported from the trained models rather than hard-coded into the README.

---

## 🔮 Future Enhancements

Future versions could include:

* 🧠 Advanced Explainable AI using SHAP
* 📊 Interactive dashboards
* 🔐 Secure patient-data handling
* ☁️ Cloud deployment
* 📱 Mobile-friendly interface
* 🏥 Integration with clinical information systems
* 📈 Model monitoring
* 🔄 Automated model retraining
* 🧪 External dataset validation

---

## 🎓 Academic Value

This project demonstrates knowledge of:

* Machine Learning
* Classification
* Data Preprocessing
* Exploratory Data Analysis
* Feature Engineering
* Model Evaluation
* Explainable AI
* Python Programming
* Data Visualization
* Model Deployment

It can be used as an **academic mini-project, major project, portfolio project, or GitHub ML project**.

---

## 👨‍💻 Author

**Your Name**

GitHub: `https://github.com/your-username`

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

---

## ⚠️ Disclaimer

This project is developed for **educational and research purposes only**. Predictions generated by this system should not be considered medical advice, diagnosis, or treatment recommendations. Any real-world clinical application requires appropriate medical validation, regulatory review, and professional oversight.

---

### ❤️ Heart Failure ML Risk Predictor

**Dataset → Preprocessing → EDA → Machine Learning → Evaluation → Explainability → Deployment**
