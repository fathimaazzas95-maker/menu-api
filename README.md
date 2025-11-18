
# 🍽️ Saffron Spoon — Restaurant Menu Display API

## 1. About the Restaurant

Saffron Spoon is a cozy fusion restaurant that blends authentic Indian flavors with modern global cuisine. Our dishes are crafted with fresh ingredients, aromatic spices, and a passion for taste. Whether you're craving comfort food or traditional classics, Saffron Spoon promises a warm and flavorful dining experience.

---

## 2. Project Description

This project is a Restaurant Menu Display API built using **Node.js** and **Express.js**, along with a simple frontend (HTML, CSS, JavaScript).
The API exposes three GET endpoints to fetch menu items, vegetarian items, and category details.
The frontend uses the **fetch()** API to dynamically display menu data on a webpage.

**Technologies Used:**

* Node.js
* Express.js
* HTML
* CSS
* JavaScript

---

## 3. Menu Categories Available

The menu includes items from the following categories:

* **Appetizer**
* **Main Course**
* **Dessert**

---

## 4. Project Structure

```
restaurant-menu-api/
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ script.js
├─ server.js
├─ .gitignore
└─ README.md
```

---

## 5. API Documentation

### **GET /menu**

* **Method:** GET
* **Description:** Returns all menu items available in the restaurant.
* **Sample Response:**

```json
[
  {
    "id": 1,
    "name": "Margherita Pizza",
    "category": "Main Course",
    "price": 350,
    "isVegetarian": true,
    "description": "Classic pizza with tomato, fresh basil and mozzarella."
  }
]
```

---

### **GET /menu/vegetarian**

* **Method:** GET
* **Description:** Returns only vegetarian menu items.
* **Sample Response:**

```json
[
  {
    "id": 3,
    "name": "Paneer Tikka",
    "category": "Appetizer",
    "price": 280,
    "isVegetarian": true,
    "description": "Grilled marinated paneer served with mint chutney."
  }
]
```

---

### **GET /menu/categories**

* **Method:** GET
* **Description:** Returns all unique menu categories along with the number of items in each category.
* **Sample Response:**

```json
{
  "categories": [
    { "name": "Appetizer", "itemCount": 2 },
    { "name": "Main Course", "itemCount": 3 },
    { "name": "Dessert", "itemCount": 1 }
  ]
}
```

---

## 6. Installation & Setup Instructions

### **1. Clone the Repository**

```bash
git clone YOUR_GITHUB_LINK_HERE
```

### **2. Navigate into the Project Directory**

```bash
cd restaurant-menu-api
```

### **3. Install Dependencies**

```bash
npm install
```

### **4. Start the Server**

```bash
node server.js
```

### **5. Access the Application**

| Component            | URL                                                                                |
| -------------------- | ---------------------------------------------------------------------------------- |
| Frontend Menu Page   | **[http://localhost:3000/](http://localhost:3000/)**                               |
| Full Menu API        | **[http://localhost:3000/menu](http://localhost:3000/menu)**                       |
| Vegetarian Items API | **[http://localhost:3000/menu/vegetarian](http://localhost:3000/menu/vegetarian)** |
| Categories API       | **[http://localhost:3000/menu/categories](http://localhost:3000/menu/categories)** |

---

## 7. Features

✔️ Node.js + Express REST API
✔️ 3 functional GET endpoints
✔️ Frontend page with dynamic data loading
✔️ Vegetarian items visually highlighted
✔️ Uses in-memory JavaScript array (no database)
✔️ Error handling for fetch requests
✔️ Clean UI with basic CSS styling

---

## 8. GitHub Repository Link

**GitHub:**  

---

## 9. Author Information

**Your Name**
Fathima Azza

