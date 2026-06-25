from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:3456"])


@app.get("/api/health")
def health():
    return jsonify({"status": "ok"})


@app.get("/api/message")
def message():
    return jsonify({"message": "Hello from Flask!"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=4567, debug=True)
