const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const otpStore = new Map();

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post('/api/send-otp', (req, res) => {
  const { phone } = req.body || {};

  if (!phone) {
    return res.status(400).json({ success: false, message: 'Phone number is required.' });
  }

  const code = generateCode();
  otpStore.set(phone, { code, createdAt: Date.now() });

  console.log(`OTP for ${phone}: ${code}`);

  return res.json({ success: true, message: 'OTP sent successfully.', code });
});

app.post('/api/verify-otp', (req, res) => {
  const { phone, code } = req.body || {};

  if (!phone || !code) {
    return res.status(400).json({ success: false, message: 'Phone number and code are required.' });
  }

  const record = otpStore.get(phone);
  if (!record) {
    return res.status(400).json({ success: false, message: 'No OTP was requested for this number.' });
  }

  if (record.code !== code) {
    return res.status(400).json({ success: false, message: 'OTP is incorrect.' });
  }

  otpStore.delete(phone);
  return res.json({ success: true, message: 'OTP verified successfully.' });
});

app.get('/', (req, res) => {
  res.send('T-REX OTP service is running.');
});

app.listen(port, () => {
  console.log(`OTP server running on port ${port}`);
});
