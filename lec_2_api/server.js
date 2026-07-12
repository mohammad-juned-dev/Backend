const express = require("express")
const app = express()

app.get("/",(req,res)=>{
    console.log("first api / get");
    res.send("first api / get")
})

let users =[
    
  {
    "id": 16,
    "title": "Wireless Bluetooth Headphones",
    "price": 89.99,
    "description": "High-quality over-ear headphones with noise cancellation and 20-hour battery life.",
    "category": "electronics",
    "image": "https://example.com/headphones.png",
    "rating": {
      "rate": 4.5,
      "count": 350
    }
  },
  {
    "id": 28,
    "title": "Leather Writing Journal",
    "price": 25.50,
    "description": "Handcrafted leather journal with 200 pages of acid-free paper.",
    "category": "stationery",
    "image": "https://example.com/journal.png",
    "rating": {
      "rate": 4.8,
      "count": 120
    }
  },
   {
    "id": 1,
    "title": "Wireless Bluetooth Headphones",
    "price": 89.99,
    "description": "High-quality over-ear headphones with noise cancellation and 20-hour battery life.",
    "category": "electronics",
    "image": "https://example.com/headphones.png",
    "rating": {
      "rate": 4.5,
      "count": 350
    }
  },
  {
    "id": 2,
    "title": "Leather Writing Journal",
    "price": 25.50,
    "description": "Handcrafted leather journal with 200 pages of acid-free paper.",
    "category": "stationery",
    "image": "https://example.com/journal.png",
    "rating": {
      "rate": 4.8,
      "count": 120
    }
  },
   {
    "id": 13,
    "title": "Wireless Bluetooth Headphones",
    "price": 89.99,
    "description": "High-quality over-ear headphones with noise cancellation and 20-hour battery life.",
    "category": "electronics",
    "image": "https://example.com/headphones.png",
    "rating": {
      "rate": 4.5,
      "count": 350
    }
  },
  {
    "id": 20,
    "title": "Leather Writing Journal",
    "price": 25.50,
    "description": "Handcrafted leather journal with 200 pages of acid-free paper.",
    "category": "stationery",
    "image": "https://example.com/journal.png",
    "rating": {
      "rate": 4.8,
      "count": 120
    }
  },
   {
    "id": 18,
    "title": "Wireless Bluetooth Headphones",
    "price": 89.99,
    "description": "High-quality over-ear headphones with noise cancellation and 20-hour battery life.",
    "category": "electronics",
    "image": "https://example.com/headphones.png",
    "rating": {
      "rate": 4.5,
      "count": 350
    }
  },
  {
    "id": 21,
    "title": "Leather Writing Journal",
    "price": 25.50,
    "description": "Handcrafted leather journal with 200 pages of acid-free paper.",
    "category": "stationery",
    "image": "https://example.com/journal.png",
    "rating": {
      "rate": 4.8,
      "count": 120
    }
  }

]

app.get("/data",(req, res)=>{
    res.send(users)
})

app.listen(3000 , ()=>{
    console.log("srever is running");
})