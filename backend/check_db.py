import os
import sqlite3
path = r'c:\Users\Varshith\Desktop\AuthentiHire\backend\database\authentihire.db'
print('exists', os.path.exists(path))
conn = sqlite3.connect(path)
c = conn.cursor()
c.execute("SELECT name FROM sqlite_master WHERE type='table'")
print('tables', c.fetchall())
c.execute('PRAGMA table_info(candidates)')
print('candidates schema', c.fetchall())
conn.close()
