const { Router } = require('express');
const pool = require('../db/pool');

const userRouter = Router();

userRouter.get('/', async (req, res) => {
    try {
          const result = await pool.query(
            'SELECT * FROM users ORDER BY id'
        );

        res.render("user", {
            users: result.rows
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

module.exports = userRouter;