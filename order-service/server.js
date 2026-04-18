const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.post('/create-order', async (req, res) => {
    console.log("Order Received:", req.body);
    try {
        // Inter-service communication: Order -> Payment
        // Using service name 'payment-service' defined in docker-compose
        const paymentResponse = await axios.post('http://payment-service:4000/process-payment', {
            amount: req.body.amount
        });

        res.json({
            status: "Order Success",
            orderId: Math.floor(Math.random() * 1000),
            paymentStatus: paymentResponse.data.status
        });
    } catch (error) {
        res.status(500).json({ status: "Payment Service Down" });
    }
});

app.listen(3000, () => console.log('Order Service running on port 3000'));