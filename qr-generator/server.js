const express = require('express');
const QRCode = require('qrcode');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Generate QR Code as base64 image
app.post('/generate', async (req, res) => {
  const { text, color, bgColor, size, errorLevel } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Text or URL is required' });
  }

  try {
    const options = {
      errorCorrectionLevel: errorLevel || 'M',
      type: 'image/png',
      quality: 0.95,
      margin: 2,
      color: {
        dark: color || '#000000',
        light: bgColor || '#FFFFFF',
      },
      width: parseInt(size) || 300,
    };

    const qrDataUrl = await QRCode.toDataURL(text.trim(), options);
    res.json({ success: true, qr: qrDataUrl, text: text.trim() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate QR code: ' + err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ QR Generator running at http://localhost:${PORT}`);
});
