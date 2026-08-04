from flask import Flask, jsonify
from flask_cors import CORS
import sqlite3

app=Flask(__name__)
CORS(app)

def db_baglantisi():
    conn= sqlite3.connect("datascout.db")
    conn.row_factory=sqlite3.Row
    return conn
@app.route('/api/latest', methods=['GET'])
def get_latest():
    conn  = db_baglantisi()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM piyasa_gecmisi ORDER BY id DESC LIMIT 1")
    row =cursor.fetchone()
    conn.cursor()

    if row:
        return jsonify(dict(row))
    return jsonify({"error":"Veri bulunamadi"}), 444

@app.route('/api/history', methods=['GET'])
def get_history():
    conn = db_baglantisi()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM (SELECT * FROM piyasa_gecmisi ORDER BY id DESC LIMIT 30) ORDER BY id ASC")
    rows = cursor.fetchall()
    conn.close()

    data = [dict(row) for row in rows]
    return jsonify(data)

if __name__ == '__main__':
    print("DataScout API 5000 portunda çalışıyor...")
    app.run(debug=True, port=5000)
