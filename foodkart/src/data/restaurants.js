export const restaurants = [
    {
        id: 1,
        name: "Burger King",
        rating: 4.2,
        cuisine: "Burgers, Fast Food",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "25-30 min",
        offer: "60% OFF up to ₹120",
        menu: [
            { id: 101, name: "Whopper Burger", price: 299, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60", category: "Burgers" },
            { id: 102, name: "Cheeseburger", price: 199, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60", category: "Burgers" },
            { id: 103, name: "Chicken Fries", price: 149, image: "https://images.unsplash.com/photo-1562967914-6c82c6ca25fe?w=500&auto=format&fit=crop&q=60", category: "Sides" },
            { id: 104, name: "Crispy Veg Wrap", price: 129, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&auto=format&fit=crop&q=60", category: "Wraps" },
            { id: 105, name: "Chocolate Shake", price: 159, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60", category: "Beverages" }
        ]
    },
    {
        id: 2,
        name: "Pizza Hut",
        rating: 4.5,
        cuisine: "Pizza, Italian",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "30-40 min",
        offer: "FREE Delivery on orders above ₹499",
        menu: [
            { id: 201, name: "Margherita Pizza", price: 399, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 202, name: "Pepperoni Feast", price: 549, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 203, name: "Garlic Breadsticks", price: 129, image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=60", category: "Sides" },
            { id: 204, name: "Veggie Supreme", price: 479, image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=500&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 205, name: "Pepsi 500ml", price: 60, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60", category: "Beverages" }
        ]
    },
    {
        id: 3,
        name: "Sushi Zen",
        rating: 4.8,
        cuisine: "Japanese, Sushi",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "40-50 min",
        offer: "Flat ₹100 OFF per order",
        menu: [
            { id: 301, name: "Salmon Nigiri", price: 450, image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&auto=format&fit=crop&q=60", category: "Sushi" },
            { id: 302, name: "California Roll", price: 350, image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=500&auto=format&fit=crop&q=60", category: "Sushi" },
            { id: 303, name: "Miso Soup", price: 120, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&auto=format&fit=crop&q=60", category: "Soups" },
            { id: 304, name: "Tempura Prawns", price: 380, image: "https://images.unsplash.com/photo-1590577976322-3d231fa7f41c?w=500&auto=format&fit=crop&q=60", category: "Starters" },
            { id: 305, name: "Green Tea Ice Cream", price: 180, image: "https://images.unsplash.com/photo-1505394033343-e381396eb0ac?w=500&auto=format&fit=crop&q=60", category: "Desserts" }
        ]
    },
    {
        id: 4,
        name: "Taco Bell",
        rating: 4.0,
        cuisine: "Mexican, Tacos",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "20-25 min",
        offer: "Buy 1 Get 1 on Soft Tacos",
        menu: [
            { id: 401, name: "Soft Taco", price: 99, image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=500&auto=format&fit=crop&q=60", category: "Tacos" },
            { id: 402, name: "Cheesy Quesadilla", price: 179, image: "https://images.unsplash.com/photo-1599974599969-9274ddda960f?w=500&auto=format&fit=crop&q=60", category: "Mexican" },
            { id: 403, name: "Loaded Nachos", price: 249, image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=60", category: "Mexican" },
            { id: 404, name: "Burrito Supreme", price: 299, image: "https://images.unsplash.com/photo-1584031036380-3fb6f2d51880?w=500&auto=format&fit=crop&q=60", category: "Mexican" },
            { id: 405, name: "Cinnamon Twists", price: 89, image: "https://images.unsplash.com/photo-1616031036659-dc34d7541e2e?w=500&auto=format&fit=crop&q=60", category: "Desserts" }
        ]
    },
    {
        id: 5,
        name: "The Curry House",
        rating: 4.6,
        cuisine: "Indian, Curry",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "35-45 min",
        offer: "Free Dessert on orders above ₹800",
        menu: [
            { id: 501, name: "Butter Chicken", price: 420, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=60", category: "Main Course" },
            { id: 502, name: "Paneer Tikka", price: 320, image: "https://images.unsplash.com/photo-1567184109191-37a6423993ef?w=500&auto=format&fit=crop&q=60", category: "Starters" },
            { id: 503, name: "Garlic Naan", price: 60, image: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=500&auto=format&fit=crop&q=60", category: "Breads" },
            { id: 504, name: "Dal Makhani", price: 280, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=60", category: "Main Course" },
            { id: 505, name: "Gulab Jamun", price: 99, image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=500&auto=format&fit=crop&q=60", category: "Desserts" }
        ]
    },
    {
        id: 6,
        name: "Starbucks",
        rating: 4.4,
        cuisine: "Coffee, Bakery",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&auto=format&fit=crop&q=60",
        deliveryTime: "15-20 min",
        offer: "Flat ₹50 OFF on Coffee",
        menu: [
            { id: 601, name: "Java Chip Frappuccino", price: 345, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=60", category: "Beverages" },
            { id: 602, name: "Cappuccino", price: 235, image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60", category: "Beverages" },
            { id: 603, name: "Blueberry Muffin", price: 185, image: "https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?w=500&auto=format&fit=crop&q=60", category: "Bakery" },
            { id: 604, name: "Paneer Puff", price: 165, image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=60", category: "Bakery" },
            { id: 605, name: "Iced Caramel Macchiato", price: 315, image: "https://images.unsplash.com/photo-1594631252845-29fc4e90c50d?w=500&auto=format&fit=crop&q=60", category: "Beverages" }
        ]
    }
];
