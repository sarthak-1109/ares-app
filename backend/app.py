from flask import Flask, jsonify
from business import get_data

app = Flask(__name__)

@app.route("/api", methods=["GET"])
def api():
    return jsonify({"data": get_data()})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
