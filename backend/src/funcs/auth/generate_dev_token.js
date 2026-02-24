import jwt from "jsonwebtoken";

const payload = {
    admin_id: 1,
    nation_id: "ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1",
};

const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "7d",
});

console.log(token);
