import express from 'express';
import { runDemo } from './dist/demo/runDemo.js';

const app = express();
const port = 8080;

app.get('/api/demo', async (req, res) => {
  try {
    const result = runDemo();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use(express.static('public'));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
