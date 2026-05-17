# 🏭 Supply Chain Management System
### Full-Stack Web Application — Node.js + Express + MySQL

> A complete Enterprise Supply Chain Management web application with a Node.js/Express backend and MySQL database. Built as part of a BSc Computer Science (Hons) dissertation at the University of Wolverhampton.

---

## 📸 Features

- 📦 **Inventory Management** — Add, view, search, and delete products
- 🧾 **Order Management** — Create and track orders with status (Pending / Processing / Delivered)
- 🤝 **Supplier Management** — Add and manage supplier records
- 📊 **Analytics Dashboard** — Live charts showing products, orders, suppliers, and demand forecast
- ⚠️ **Low Stock Alerts** — Automatically flags products below 20 units
- 📄 **Export** — Download inventory as PDF or CSV
- 🌙 **Dark Mode** — Toggle between light and dark themes
- 🔍 **Search** — Filter products instantly
- 🗄️ **MySQL Backend** — All data stored permanently in a MySQL database

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, JavaScript (ES6) |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Charts | Chart.js |
| PDF Export | jsPDF |
| DB Driver | mysql2 |

---


## 📁 Project Structure

```
myfinalproject/
├── index.html          # Frontend (HTML + CSS + JavaScript in one file)
├── server.js           # Node.js/Express backend server
├── db.js               # MySQL database connection
├── .env                # Environment variables (credentials)
├── package.json        # Node.js dependencies
└── README.md           # This file
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Add a new product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Create a new order |
| GET | `/api/suppliers` | Get all suppliers |
| POST | `/api/suppliers` | Add a new supplier |
| GET | `/api/test` | Test database connection |

---

## 🗄️ Database Schema

### Products
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Auto-increment ID |
| name | VARCHAR(100) | Product name |
| quantity | INT | Stock quantity |
| supplier | VARCHAR(100) | Supplier name |

### Orders
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Auto-increment ID |
| product_name | VARCHAR(100) | Product ordered |
| quantity | INT | Quantity ordered |
| status | VARCHAR(50) | Pending / Processing / Delivered |
| order_date | TIMESTAMP | Auto-recorded date |

### Suppliers
| Column | Type | Description |
|--------|------|-------------|
| id | INT (PK) | Auto-increment ID |
| name | VARCHAR(100) | Supplier company name |
| email | VARCHAR(100) | Contact email |
| phone | VARCHAR(20) | Contact phone |
| product_supplied | VARCHAR(100) | Type of products supplied |

---

## 🧪 Testing the API

You can test the API directly in your browser or using a tool like Postman:

```
# Test database connection
http://localhost:3000/api/test

# View all products
http://localhost:3000/api/products

# View all orders
http://localhost:3000/api/orders

# View all suppliers
http://localhost:3000/api/suppliers
```

---



## 📚 Academic Context

This project was developed as part of a **BSc Computer Science (Hons)** dissertation at the **University of Wolverhampton**.

- **Student:** Sonu Kumar Sah (ID: 2354945)
- **Supervisor:** Alix Bergeret
- **Reader:** Lawrence krukrubo
- **Topic:** Supply Chain Management App Development
- **Year:** 2026

The project evolved from a front-end only prototype using localStorage to a full-stack application with a Node.js/Express backend and MySQL database, demonstrating the practical implementation of backend integration in a real-world web application.

---

## 🚀 Future Enhancements

- [ ] User authentication with JWT tokens
- [ ] Role-based access (Admin / Supplier / Viewer)
- [ ] Cloud deployment (AWS / Heroku / Railway)
- [ ] Real-time updates with WebSockets
- [ ] Advanced analytics with date filtering
- [ ] REST API documentation with Swagger
- [ ] Mobile app using React Native

---

## 📄 License

This project is for academic purposes only.

---

## 👤 Author

**Sonu Kumar Sah**
- GitHub: [@sonusah77](https://github.com/sonusah77)
- University of Wolverhampton — BSc Computer Science (Hons)

---

> ⭐ If you found this project helpful, please give it a star on GitHub!
