import sqlite3

try:
    conn = sqlite3.connect('app.db')
    cursor = conn.cursor()
    cursor.execute("ALTER TABLE profiles ADD COLUMN health_goal VARCHAR(255);")
    conn.commit()
    print("Column health_goal added successfully.")
except Exception as e:
    print(f"Error: {e}")
finally:
    conn.close()
