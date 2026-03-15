const express = require("express");

const app = express();
app.use(express.json());

// serve frontend
app.use(express.static("public"));

let products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" }
];

function authorize(allowedRoles) {
    return (req, res, next) => {
        const role = req.get("role");
        if (!role) {
            return res.status(403).json({ error: "Role not provided" });
        }
        if (!allowedRoles.includes(role)) {
            return res.status(403).json({ error: "Access Denied" });
        }
        next();
    };
}

// get all products
app.get("/products", authorize(["USER", "ADMIN"]), (req, res) => {
    res.json(products);
});

// create product (ADMIN only)
app.post("/products", authorize(["ADMIN"]), (req, res) => {
    const product = {
        id: products.length + 1,
        name: req.body.name
    };
    products.push(product);
    res.json(product);
});

// delete product
app.delete("/products/:id", authorize(["ADMIN"]), (req, res) => {
    const id = Number(req.params.id);
    products = products.filter(p => p.id !== id);
    res.json({ message: "Product Deleted" });
});
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});