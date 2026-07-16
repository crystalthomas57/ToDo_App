import mysql.connector import pymysql try: conn = mysql.connector.connect(
    host = "localhost",
    user = "crystalchanell",
    password = "password",
    database = "CrystaltestDB" cursor = conn.cursor() cursor.execute("INSERT INTO tasks (title, description, is_completed) VALUES (%s, %s, %s)", ("Task 1", "Description 1", False)) conn.commit() cursor.close()
) if conn.is_connected(): print("connected to database")
else: print("failed to connect to database")
except mysql.connector.Error as err: print(f "Error: (err)") finally: if conn.is_connected(): conn.close() print("connection is closed")