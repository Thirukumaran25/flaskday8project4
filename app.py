from flask import Flask, jsonify, render_template
import random

app = Flask(__name__)

user_count = 105

@app.route('/')
def index():
    return render_template('index.html', title="Live User Count")

@app.route('/api/users/count')
def get_user_count():
    global user_count
    user_count += random.choice([0, 1]) 
    return jsonify({"count": user_count})

if __name__ == '__main__':
    app.run(debug=True)
