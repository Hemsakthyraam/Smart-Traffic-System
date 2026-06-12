import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score 
import joblib

df = pd.read_csv("traffic_dataset_500.csv")

X = df[["time", "day", "weather", "vehicle_count"]]

y = df["congestion"]

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X, y)

joblib.dump(model, "traffic_model.pkl")
print(accuracy_score(y, model.predict(X)))
print("Model trained successfully")