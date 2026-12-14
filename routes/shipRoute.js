const { Router } = require('express');
const pool = require('../db/pool');

const shipRouter = Router();

shipRouter.get('/', async (req, res) => {
    try {
        const [shipsResult, usersResult, typesResult] = await Promise.all([
            pool.query('SELECT * FROM ships ORDER BY id'),
            pool.query('SELECT id, nama FROM users ORDER BY id'),
            pool.query('SELECT * FROM ship_types ORDER BY id')
        ]);

        res.render("ships", {
            ships: shipsResult.rows,
            users: usersResult.rows,
            shipTypes: typesResult.rows
        })

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

shipRouter.post('/', async (req, res) => {
    const { nama_kapal, user_id, ship_type_id } = req.body;

    try {
        await pool.query(
            'INSERT INTO ships (nama_kapal, user_id, ship_type_id) VALUES ($1, $2, $3)',
            [nama_kapal, user_id, ship_type_id]
        );

        res.redirect('/ships');
    } catch (error) {
        console.error('Could not add ship:', error.message);
        res.status(500).send(`Could not add ship: ${error.message}`);
    }
});

shipRouter.post('/:id/delete', async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query('DELETE FROM ships WHERE id = $1', [id]);
        res.redirect('/ships');
    } catch (error) {
        console.error('Could not delete ship:', error.message);
        res.status(500).send(`Could not delete ship: ${error.message}`);
    }
});

shipRouter.get("/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const ship = await pool.query(
            'SELECT * FROM ship_specifications WHERE ship_id = $1',
            [id]
        );

        console.log(ship.rows);

        res.render("ship", {
            ship_specifications: ship.rows
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

module.exports = shipRouter;
