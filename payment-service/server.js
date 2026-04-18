const express = require('express');
const app = express();

app.use(express.json());

// This is the internal endpoint called by the Order Service
app.post('/process-payment', (req, res) => {
    const { amount } = req.body;
    console.log(`[Payment] Received request to process $${amount}`);

    // Simulate a bit of processing delay (1 second)
    setTimeout(() => {
        // Logic: If amount is over $1000, "decline" it for demo variety
        if (amount > 1000) {
            return res.status(400).json({ 
                status: "Declined", 
                reason: "Insufficient Funds" 
            });
        }

        console.log(`[Payment] Transaction authorized for $${amount}`);
        res.json({ 
            status: "Authorized", 
            transactionId: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}` 
        });
    }, 1000); 
});

const PORT = 4000;
app.listen(PORT, () => {
    console.log(`✅ Payment Service live on port ${PORT}`);
});