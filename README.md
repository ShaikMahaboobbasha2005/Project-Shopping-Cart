# 🛒 Shopping Cart

A simple **Shopping Cart application logic** built using JavaScript.

This project allows users to display products, add products to a cart, remove products, add multiple items at once, display the cart, and calculate the total price.

This project was built independently to practice the JavaScript concepts I learned while following **Colt Steele's The Web Developer Bootcamp**.

## ✨ Features

* 📦 Display all available products
* ➕ Add products to the cart
* 🚫 Prevent duplicate products from being added
* ❌ Remove products from the cart
* 🔍 Handle invalid product IDs
* 🛒 Display all products currently in the cart
* 📭 Show a message when the cart is empty
* ➕ Add multiple products at once
* 💰 Calculate the total price of items in the cart

## 🛠️ Built With

* JavaScript

## 📚 Concepts Practiced

This project helped me practice:

* Arrays
* Objects
* Functions
* `forEach()`
* `find()`
* `filter()`
* `reduce()`
* Rest Parameters
* Object Destructuring
* Conditional Statements
* Template Literals
* Array Manipulation

## ⚙️ How It Works

### Display Products

The available products are stored in an array of objects.

Each product contains:

* Product ID
* Name
* Price
* Category

The `displayProducts()` function displays all available products.

### Add to Cart

Products can be added using their product ID:

```javascript id="3194vv"
addToCart(2);
```

The function checks whether:

* The product exists
* The product is already present in the cart

### Remove from Cart

A product can be removed using its product ID:

```javascript id="l2a3bb"
removeFromCart(3);
```

If the product is not found in the cart, an appropriate message is displayed.

### Add Multiple Products

Multiple products can be added at once:

```javascript id="75dm7b"
addMultipleItems(1, 3, 5);
```

This functionality uses **rest parameters**.

### Display Cart

The products currently in the cart can be displayed using:

```javascript id="1c7zyq"
displayCart();
```

### Calculate Total

The total price of all items in the cart is calculated using the `reduce()` method:

```javascript id="84j23k"
getTotal();
```

## 📂 Project Structure

```text id="p3jk91"
Shopping-Cart/
│
├── index.js
└── README.md
```

## 🎯 Purpose

The main purpose of this project was to practice JavaScript by building the shopping cart logic independently.

I used different JavaScript array methods such as `find()`, `filter()`, and `reduce()` to manage products and calculate the cart total.

## 🚀 Future Improvements

Possible improvements for this project:

* Add quantity support for products
* Increase or decrease product quantity
* Remove all products from the cart
* Search for products
* Filter products by category
* Add Local Storage
* Build a user interface using HTML and CSS
* Convert it into a fully interactive shopping cart application

## 🎓 Learning Journey

This project is part of my JavaScript learning journey while following **Colt Steele's The Web Developer Bootcamp**.

More projects and improvements coming soon! 🚀
