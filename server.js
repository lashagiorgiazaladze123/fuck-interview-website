const express = require('express');
const crypto = require('crypto');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use(express.static('build'));

// PayPal webhook verification
function verifyPayPalWebhook(body, headers) {
  // In production, you'd verify the webhook signature with PayPal
  // For now, we'll just check if it's a payment completion event
  return body.event_type === 'PAYMENT.CAPTURE.COMPLETED';
}

// Webhook endpoint for PayPal
app.post('/webhook/paypal', (req, res) => {
  try {
    const body = req.body;
    const headers = req.headers;
    
    // Verify webhook (simplified for demo)
    if (!verifyPayPalWebhook(body, headers)) {
      return res.status(400).json({ error: 'Invalid webhook' });
    }
    
    // Extract payment details
    const paymentId = body.resource.id;
    const amount = body.resource.amount.value;
    const currency = body.resource.amount.currency_code;
    const payerEmail = body.resource.payer.email_address;
    
    console.log(`Payment received: ${amount} ${currency} from ${payerEmail}`);
    
    // Check if it's the correct amount ($5)
    if (amount === '5.00' && currency === 'USD') {
      // Trigger automatic download
      console.log('Payment confirmed! Triggering download...');
      
      // In a real implementation, you would:
      // 1. Send download link via email
      // 2. Generate a unique download token
      // 3. Log the transaction
      
      // For now, we'll just log it
      console.log(`Download triggered for payment ${paymentId}`);
    }
    
    res.status(200).json({ status: 'success' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Download endpoint (protected)
app.get('/download/pro/:token', (req, res) => {
  const { token } = req.params;
  
  // In production, verify the token and check if payment was made
  // For now, we'll just serve the file
  
  const filePath = path.join(__dirname, 'public', 'fuck_interview_pro.exe');
  res.download(filePath, 'fuck_interview_pro.exe');
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('PayPal webhook endpoint: /webhook/paypal');
}); 