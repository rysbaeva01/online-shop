
# TechStore – My Online Shop

**Student code:** [Your student code]

**My shop sells:** Electronic devices, computer accessories and gadgets.

---

## 1. My files

| File | Part | What it does |
|---|---|---|
| index.html | Frontend | Displays products, search, categories and shopping cart. |
| css/style.css | Frontend | Controls the design, colors and layout. |
| js/shop-api.js | Frontend | Loads products from the backend and sends orders. |
| register.html | Frontend | Contains the customer registration form. |
| js/register.js | Frontend | Sends registration information to the backend. |
| server.py | Backend | Processes requests and communicates with the database. |
| database.sql | Database | Creates tables and inserts my products. |
| shop.db | Database | Stores products, users and orders. |

## 2. Diagram

Screenshot: images/diagram.png

### My diagram in words

The frontend is the part of my shop that customers see and use. It sends requests to the backend when customers search for products, register or place orders.

The backend processes requests and communicates with the database using SQL queries.

The database returns rows to the backend. The backend sends a response to the frontend.

The three parts work together to make my online shop function.

## 3. Database

My database contains three tables: products, users and orders.

### Products table

Stores information about the eight products in my shop.

| Column | Type |
|---|---|
| id | INTEGER PRIMARY KEY |
| name | TEXT |
| category | TEXT |
| price | REAL |
| description | TEXT |
| image | TEXT |

### Users table

Stores customer information.

| Column | Type |
|---|---|
| id | INTEGER PRIMARY KEY |
| name | TEXT |
| phone | TEXT |
| address | TEXT |
| password_hash | TEXT |
| created_at | TEXT |

### Orders table

Stores customer purchases.

| Column | Type |
|---|---|
| id | INTEGER PRIMARY KEY |
| user_id | INTEGER |
| product_id | INTEGER |
| quantity | INTEGER |
| created_at | TEXT |

Screenshot: images/database.png

### Database questions

**1. What does each table store?**

The products table stores product names, categories, prices, descriptions and images. The users table stores customer information. The orders table stores purchases and connects customers with products.

**2. What is a primary key? Example from your tables.**

A primary key is a unique value that identifies each row in a table. For example, products.id identifies every product and users.id identifies every customer.

**3. How does the table orders connect users and products?**

The orders table uses two foreign keys. The user_id column connects to users.id, and the product_id column connects to products.id. Quantity shows how many products the customer ordered.

## 4. SQL queries

**1. Show all products**

```sql
SELECT * FROM products;
```

**2. Show products cheaper than $100**

```sql
SELECT * FROM products
WHERE price < 100;
```

**3. Show products from cheap to expensive**

```sql
SELECT * FROM products
ORDER BY price ASC;
```

**4. Add a new user**

```sql
INSERT INTO users
(name, phone, address, password_hash)
VALUES
('Alex', '123456789', 'Main Street', 'example_hash');
```

**5. Show all orders of user 1**

```sql
SELECT *
FROM orders
WHERE user_id = 1;
```

## 5. In my words

**1. What does the frontend of my shop do?**

The frontend is the visual part of my online shop. It displays eight electronic products with pictures, names, descriptions and prices. Customers can search for products, filter categories, add products to the cart and place orders.

**2. What does the backend of my shop do?**

The backend is the Python server. It receives requests from the frontend, processes customer registration, loads products from the database and saves orders.

**3. Why does my shop need a database?**

My shop needs a database to store product information, customer details and orders. The database keeps information permanently, even after the browser is closed.

**4. What happens when a user clicks Register? Write the steps.**

1. The user opens register.html.
2. The user enters their name, phone number, address and password.
3. The frontend checks the required fields.
4. JavaScript sends the information to the backend.
5. The backend validates the information and hashes the password.
6. The backend saves the user in the users table.
7. The backend sends a response to the frontend.
8. The user sees a registration success message.

**5. What was the most difficult part? How did I solve it?**

The most difficult part was connecting the frontend with the backend and database. I solved this by using JavaScript fetch() to send requests to the Python server. The server uses SQL queries to retrieve products and save customer information and orders.

---

## How to run my project

1. Install Python 3.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Run: python server.py
5. Open http://127.0.0.1:8000 in your browser.

The server automatically creates shop.db and inserts my eight products when it starts for the first time.

**Note:** This is a school project. It does not include real payment processing or a complete customer login system.
