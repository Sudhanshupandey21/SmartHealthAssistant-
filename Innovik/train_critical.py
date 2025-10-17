import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib, os

os.makedirs("models", exist_ok=True)

# 1️⃣ Load dataset
df = pd.read_csv("critical_disease_dataset.csv")

# 2️⃣ Define columns
symptom_cols = [f"Symptom{i}" for i in range(1, 11)]
target_col = "Disease"

# 3️⃣ Encode
le_symptom = LabelEncoder()
le_disease = LabelEncoder()

for col in symptom_cols:
    df[col] = le_symptom.fit_transform(df[col].astype(str))

df[target_col] = le_disease.fit_transform(df[target_col])

# 4️⃣ Train/Test split + model training
X = df[symptom_cols]
y = df[target_col]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)

# 5️⃣ Save
joblib.dump(model, "models/critical_model.pkl")
joblib.dump(le_symptom, "models/le_symptom_critical.pkl")
joblib.dump(le_disease, "models/le_disease_critical.pkl")

print("✅ Critical model trained and saved successfully!")
