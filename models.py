import sqlite3
import os
from werkzeug.security import generate_password_hash, check_password_hash

DB_NAME = 'database.db'

def get_db_connection():
    # Make sure we are creating DB in the correct directory relative to running process
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            mobile_number TEXT NOT NULL UNIQUE,
            state TEXT NOT NULL,
            district TEXT NOT NULL,
            password_hash TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

def register_user(full_name, mobile_number, state, district, password):
    conn = get_db_connection()
    try:
        password_hash = generate_password_hash(password)
        conn.execute('INSERT INTO users (full_name, mobile_number, state, district, password_hash) VALUES (?, ?, ?, ?, ?)',
                     (full_name, mobile_number, state, district, password_hash))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False # Mobile number exists
    finally:
        conn.close()

def authenticate_user(mobile_number, password):
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE mobile_number = ?', (mobile_number,)).fetchone()
    conn.close()
    if user and check_password_hash(user['password_hash'], password):
        return dict(user)
    return None

def get_user_by_mobile(mobile_number):
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE mobile_number = ?', (mobile_number,)).fetchone()
    conn.close()
    if user:
        return dict(user)
    return None

def update_password(mobile_number, new_password):
    conn = get_db_connection()
    try:
        password_hash = generate_password_hash(new_password)
        conn.execute('UPDATE users SET password_hash = ? WHERE mobile_number = ?', (password_hash, mobile_number))
        conn.commit()
        return True
    except sqlite3.Error:
        return False
    finally:
        conn.close()
