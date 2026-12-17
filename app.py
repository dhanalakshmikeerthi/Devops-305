
import streamlit as st
import pandas as pd
import joblib
from pathlib import Path

st.set_page_config(page_title="Loan Risk Management", page_icon="🏦")

st.title("Loan Risk Management System")
st.write("Enter loan applicant details to predict default risk.")

model_path = Path(__file__).parent / "loan_risk_model.pkl"

@st.cache_resource
def load_model():
    return joblib.load(model_path)

try:
    model = load_model()
except Exception as e:
    st.error(f"Could not load model: {e}")
    st.stop()

with st.form("loan_form"):
    income = st.number_input("Annual Income", min_value=0.0, value=100000.0)
    credit = st.number_input("Credit Amount", min_value=0.0, value=500000.0)
    annuity = st.number_input("Loan Annuity", min_value=0.0, value=30000.0)
    goods = st.number_input("Goods Price", min_value=0.0, value=450000.0)
    population = st.number_input("Region Population Relative", min_value=0.0, value=0.01, format="%.6f")
    birth = st.number_input("Days of Birth", value=-12000)
    employed = st.number_input("Days Employed", value=-1000)
    registration = st.number_input("Days Registration", value=-5000)
    idpublish = st.number_input("Days ID Published", value=-4000)
    carage = st.number_input("Own Car Age", min_value=0.0, value=5.0)
    children = st.number_input("Number of Children", min_value=0, value=1)
    ext1 = st.number_input("External Source 1", min_value=0.0, max_value=1.0, value=0.5)
    ext2 = st.number_input("External Source 2", min_value=0.0, max_value=1.0, value=0.5)
    ext3 = st.number_input("External Source 3", min_value=0.0, max_value=1.0, value=0.5)

    submitted = st.form_submit_button("Predict Loan Risk")

if submitted:
    features = pd.DataFrame([[
        income, credit, annuity, goods, population,
        birth, employed, registration, idpublish, carage,
        children, ext1, ext2, ext3
    ]], columns=[
        "AMT_INCOME_TOTAL", "AMT_CREDIT", "AMT_ANNUITY",
        "AMT_GOODS_PRICE", "REGION_POPULATION_RELATIVE",
        "DAYS_BIRTH", "DAYS_EMPLOYED", "DAYS_REGISTRATION",
        "DAYS_ID_PUBLISH", "OWN_CAR_AGE", "CNT_CHILDREN",
        "EXT_SOURCE_1", "EXT_SOURCE_2", "EXT_SOURCE_3"
    ])

    try:
        prediction = int(model.predict(features)[0])
        probability = float(model.predict_proba(features)[0][1])

        if prediction == 1:
            st.error("Prediction: Higher risk of loan default")
        else:
            st.success("Prediction: Lower risk of loan default")

        st.metric("Estimated Default Probability", f"{probability:.2%}")
    except Exception as e:
        st.error(f"Prediction failed: {e}")
