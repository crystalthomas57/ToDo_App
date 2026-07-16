#!/usr/bin/env python3 

# querying a MySQL database from a web interface using Flask as the backend.
from flask import Flask, request, jsonify, render_template
import mysql.connector as sqlconn

# By default, browsers block JavaScript running on one domain 
# (e.g., http://localhost:5500) from making requests to another domain 
# (e.g., http://127.0.0.1:5000).This is called the same-origin policy.
# If you want your frontend to talk to your backend from a different origin, 
# you need to enable CORS
from flask_cors import CORS

app = Flask(__name__)

@app.after_request
def apply_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, OPTIONS"
    response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response

CORS(app)

CORS(app, resources={r"/*": {"origins": "*"}}, methods=["GET"])
    
# important Function that connects to database
def get_db_connection():
    return sqlconn.connect(
        host="localhost",
        user="appuser",
        password="password",
        database="CrystalsPracticeDB"
    )
# @app.route('/') is a decorator that tells Flask:
# "When the user accesses / (the home page), 
# run the function right below this."
# def index(): is the function that will run when the / route is requested.
# render_template('index.html') tells Flask to:
# Look in your templates/ folder for a file called index.html.
# Render it and send it back as the HTTP response to the browser.
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/query', methods=['POST'])
def query():
    data = request.get_json()
    task = data.get('task')

    if not task:
        return jsonify({'error': 'Task is required'}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO tasks (task) VALUES (%s)", (task,))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({'message': 'Task added successfully'}), 201