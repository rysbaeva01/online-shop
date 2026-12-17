
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
import sqlite3
import json
import hashlib
import secrets
import os

ROOT = Path(__file__).resolve().parent

# On Render, set DB_PATH=/var/data/shop.db
DB = Path(os.environ.get("DB_PATH", str(ROOT / "shop.db")))


def connect_db():
    DB.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def initialize_database():
    sql = (ROOT / "database.sql").read_text(encoding="utf-8")
    with connect_db() as conn:
        conn.executescript(sql)


def hash_password(password):
    salt = secrets.token_bytes(16)
    hashed = hashlib.pbkdf2_hmac(
        "sha256", password.encode(), salt, 200000
    )
    return salt.hex() + ":" + hashed.hex()


class ShopHandler(SimpleHTTPRequestHandler):

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header(
            "Access-Control-Allow-Origin",
            "https://rysbaeva01.github.io"
        )
        self.send_header(
            "Access-Control-Allow-Methods",
            "GET, POST, OPTIONS"
        )
        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        )
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def send_json(self, status, data):
        response = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()
        self.wfile.write(response)

    def read_json(self):
        length = int(self.headers.get("Content-Length", 0))

        if length <= 0 or length > 1000000:
            raise ValueError("Invalid request size")

        return json.loads(
            self.rfile.read(length).decode("utf-8")
        )

    def do_GET(self):
        path = urlparse(self.path).path

        if path == "/api/health":
            return self.send_json(200, {"status": "ok"})

        if path == "/api/products":
            with connect_db() as conn:
                products = conn.execute(
                    "SELECT * FROM products ORDER BY id"
                ).fetchall()

            return self.send_json(200, {
                "products": [dict(p) for p in products]
            })

        return self.send_json(404, {
            "error": "Endpoint not found"
        })

    def do_POST(self):
        path = urlparse(self.path).path

        try:
            data = self.read_json()

            if path == "/api/register":
                return self.register_user(data)

            if path == "/api/orders":
                return self.create_order(data)

            return self.send_json(404, {
                "error": "Endpoint not found"
            })

        except (ValueError, json.JSONDecodeError):
            return self.send_json(400, {
                "error": "Invalid data"
            })

        except (sqlite3.Error, KeyError, TypeError):
            return self.send_json(500, {
                "error": "Server or database error"
            })

    def register_user(self, data):
        name = str(data.get("name", "")).strip()
        phone = str(data.get("phone", "")).strip()
        address = str(data.get("address", "")).strip()
        password = str(data.get("password", ""))

        if len(name) < 2 or not phone or not address:
            return self.send_json(400, {
                "error": "Please complete all fields"
            })

        if len(password) < 8:
            return self.send_json(400, {
                "error": "Password must contain at least 8 characters"
            })

        password_hash = hash_password(password)

        with connect_db() as conn:
            cursor = conn.execute("""
                INSERT INTO users
                (name, phone, address, password_hash)
                VALUES (?, ?, ?, ?)
            """, (name, phone, address, password_hash))

            user_id = cursor.lastrowid

        return self.send_json(201, {
            "message": "Registration successful",
            "user_id": user_id
        })

    def create_order(self, data):
        customer = data.get("customer", {})
        items = data.get("items", [])

        if not isinstance(customer, dict) or not isinstance(items, list):
            return self.send_json(400, {
                "error": "Invalid order data"
            })

        name = str(customer.get("name", "")).strip()
        phone = str(customer.get("phone", "")).strip()
        address = str(customer.get("address", "")).strip()

        if len(name) < 2 or not phone or not address or not items:
            return self.send_json(400, {
                "error": "Complete customer details and add products"
            })

        with connect_db() as conn:
            cursor = conn.execute("""
                INSERT INTO users
                (name, phone, address, password_hash)
                VALUES (?, ?, ?, ?)
            """, (name, phone, address, "guest-checkout"))

            user_id = cursor.lastrowid
            order_ids = []

            for item in items:
                product_id = int(item["product_id"])
                quantity = int(item["quantity"])

                if quantity < 1 or quantity > 99:
                    return self.send_json(400, {
                        "error": "Invalid quantity"
                    })

                product = conn.execute(
                    "SELECT id FROM products WHERE id = ?",
                    (product_id,)
                ).fetchone()

                if not product:
                    return self.send_json(400, {
                        "error": "Product does not exist"
                    })

                cursor = conn.execute("""
                    INSERT INTO orders
                    (user_id, product_id, quantity)
                    VALUES (?, ?, ?)
                """, (user_id, product_id, quantity))

                order_ids.append(cursor.lastrowid)

        return self.send_json(201, {
            "message": "Order successfully placed",
            "order_ids": order_ids,
            "user_id": user_id
        })


if __name__ == "__main__":
    initialize_database()

    port = int(os.environ.get("PORT", 8000))

    server = ThreadingHTTPServer(
        ("0.0.0.0", port),
        ShopHandler
    )

    print(f"TechStore server started on port {port}")
    server.serve_forever()
