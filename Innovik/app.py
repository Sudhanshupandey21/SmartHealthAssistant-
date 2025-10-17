from flask import Flask, request, jsonify
from fuzzywuzzy import process
import pandas as pd
from flask_cors import CORS
import uuid  # 👈 for unique session IDs

app = Flask(__name__)
CORS(app)

# -----------------------------
# 🔹 Dataset Load
# -----------------------------
basic_dataset = pd.read_csv("basic_disease_dataset.csv")
critical_dataset = pd.read_csv("critical_disease_dataset.csv")

symptom_cols = [col for col in basic_dataset.columns if col.lower().startswith("symptom")]

# -----------------------------
# 🔹 Hindi → English Dictionary
# -----------------------------
hindi_to_english = {
    "bukhar": "fever",
    "sir dard": "headache",
    "sar dard": "headache",
    "khasi": "cough",
    "gala dard": "sore throat",
    "thakan": "fatigue",
    "naak behna": "runny nose",
    "chakkar": "dizziness",
    "pet dard": "abdominal pain",
    "ulti": "vomiting",
    "dast": "diarrhea",
    "kamjori": "weakness",
    "pasina": "sweating",
    "gala kharab": "sore throat",
    "seene me jalan": "heartburn",
    "saans lene me dikkat": "shortness of breath",
    "sardi": "cold",
    "jhukam": "cold"
}

# -----------------------------
# 🔹 Critical Symptom Keywords
# -----------------------------
critical_symptoms = {
    "chest pain", "shortness of breath", "severe headache", "unconsciousness",
    "chest tightness", "sudden vision loss", "seizure", "fainting",
    "rapid heartbeat", "blood in vomit"
}

# -----------------------------
# 🔹 Clean & Match Symptoms
# -----------------------------
def clean_symptoms(symptoms, dataset):
    all_symptoms = sum([dataset[col].dropna().unique().tolist() for col in symptom_cols], [])
    cleaned = []
    for s in symptoms:
        s = s.lower().strip()
        if s in hindi_to_english:
            s = hindi_to_english[s]
        match, score = process.extractOne(s, all_symptoms)
        cleaned.append(match if score > 70 else "none")
    return cleaned

# -----------------------------
# 🔹 Predict Disease
# -----------------------------
def predict_from_dataset(user_symptoms, dataset):
    dataset["match_score"] = dataset[symptom_cols].apply(
        lambda row: len(set(row.dropna().str.lower()) & set(user_symptoms)), axis=1
    )
    top = dataset.sort_values(
        by=["match_score", "Probability (%)", "Previous Cases"],
        ascending=[False, False, False]
    ).drop_duplicates(subset=["Disease"]).head(3)

    results = []
    for _, row in top.iterrows():
        results.append({
            "disease": row["Disease"],
            "match_score": int(row["match_score"]),
            "probability": f"{row.get('Probability (%)', 0):.2f}%",
            "reported_cases": int(row.get("Previous Cases", 0)),
            "suggestion": row.get("Suggestion", "No suggestion available")
        })
    return results

# -----------------------------
# 🔹 Flask Route - Predict
# -----------------------------
@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    print("🧩 Received data:", data)

    name = data.get("name", "Unknown User")
    symptoms = data.get("symptoms", [])

    if isinstance(symptoms, str):
        symptoms = [s.strip() for s in symptoms.split(",") if s.strip()]

    if not symptoms:
        return jsonify({"error": "Please provide symptoms."}), 400

    cleaned = [hindi_to_english.get(s.lower().strip(), s.lower().strip()) for s in symptoms]
    is_critical = any(s in critical_symptoms for s in cleaned)
    mode = "critical" if is_critical else "basic"
    dataset = critical_dataset if is_critical else basic_dataset
    cleaned_final = clean_symptoms(cleaned, dataset)
    valid_symptoms = [s for s in cleaned_final if s != "none"]

    # 🔹 Always create session_id
    session_id = str(uuid.uuid4())

    # ⚠️ If invalid symptoms → still return session_id
    if len(valid_symptoms) < 1:
        return jsonify({
            "session_id": session_id,
            "user": name,
            "mode": "basic",
            "matched_symptoms": symptoms,
            "top_predictions": [{
                "disease": "Unknown Condition",
                "match_score": 0,
                "probability": "N/A",
                "reported_cases": 0,
                "suggestion": "Please enter valid symptoms for accurate results."
            }]
        }), 200

    # ✅ Predict
    top_predictions = predict_from_dataset(valid_symptoms, dataset)

    # ✅ Return response with unique session_id
    return jsonify({
        "session_id": session_id,
        "user": name,
        "mode": mode,
        "matched_symptoms": valid_symptoms,
        "top_predictions": top_predictions
    })

# -----------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5001)
