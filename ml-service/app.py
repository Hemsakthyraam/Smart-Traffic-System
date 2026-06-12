from flask import Flask, request, jsonify
import joblib

app = Flask(__name__)

model = joblib.load("traffic_model.pkl")

@app.route("/")
def home():
    return "Traffic ML Service Running"

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    prediction = model.predict([[
        data["time"],
        data["day"],
        data["weather"],
        data["vehicleCount"]
    ]])

    return jsonify({
        "congestion": prediction[0]
    })

if __name__ == "__main__":
    app.run(debug=True, port=8000)