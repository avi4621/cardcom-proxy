// index.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import axios from 'axios';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/cardcom', async (req, res) => {
  try {
    const response = await axios.post(
      'https://secure.cardcom.co.il/Interface/LowProfileAPI.aspx',
      req.body,
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    res.status(200).send(response.data);
  } catch (error) {
    console.error('Error forwarding to Cardcom:', error.message);
    res.status(500).send({ error: 'Cardcom proxy error', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
