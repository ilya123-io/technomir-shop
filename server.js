const { Pool } = require('pg');

// Подключение через единую строку URL, которую даст Render
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Пример обработки заказа для вашей формы
app.post('/order', async (req, res) => {
    const { name, phone, comment } = req.body;
    try {
        await pool.query(
            'INSERT INTO orders (name, phone, comment) VALUES ($1, $2, $3)',
            [name, phone, comment]
        );
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false });
    }
});