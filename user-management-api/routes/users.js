const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', async (req, res) => {
    const SqlQuery = 'SELECT * FROM users;';
    await db.all(SqlQuery, [], (error, result) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.json({ data: result });
    });
});

router.get('/:id', async (req, res) => {
    const UserId = req.params.id;
    const SqlQuery = `SELECT * FROM users WHERE id=?`;
    await db.get(SqlQuery, [UserId], (error, result) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(200).json({ Data: result });
    });
});


const validateUser=(payload)=>{
    const error=[]
    if(!payload.name || payload.name.trim().length===0){
        error.push('Name is Required')
    }

    if(!payload.email || payload.email.trim().length===0){
        error.push('Email is Required')
    }

    if(!payload.phone || payload.phone.trim().length==0){
        error.push('phone Number is Required')
    }

    if(!payload.company ||  !payload.street || !payload.city || !payload.zipcode || !payload.lat || !payload.lng) {
        error.push('Some address/company fields are required')
    }
    return error
}


router.post('/', async (req, res) => {
    const payload = req.body;
    const errors = validateUser(payload);
    if (errors.length > 0) {
        return res.status(400).json({ success: false, errors });
    }

    const params = [
        payload.name.trim(),
        payload.email.trim(),
        payload.phone.trim(),
        payload.company.trim(),
        payload.street.trim(),
        payload.city.trim(),
        payload.zipcode.trim(),
        Number(payload.lat),
        Number(payload.lng)
    ];

    const sql = `
      INSERT INTO users (name, email, phone, company, street, city, zipcode, lat, lng)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, params, async function (err) {
        if (err) {
            return res.status(500).json({ success: false, error: err.message });
        }

        const query=`SELECT * FROM users WHERE id=?`
        await db.get(query,[this.lastID],(err2,result2)=>{
            if(err2){
                res.status(500).json({error:err2.message})
            }
            res.status(201).json({
                success: true,
                message: 'User created successfully',
                data:result2,
                userId: this.lastID, 
            });
        });
    });
});


router.put('/:id', (req, res) => {
    const payload = req.body;
    
    const errors = validateUser(payload);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(', ') });
    }
    const sql = `
      UPDATE users 
      SET name = ?, email = ?, phone = ?, company = ?, street = ?, city = ?, zipcode = ?, lat = ?, lng = ?
      WHERE id = ?
    `;
  
    const params = [
      payload.name.trim(),
      payload.email.trim(),
      payload.phone.trim(),
      payload.company.trim(),
      payload.street.trim(),
      payload.city.trim(),
      payload.zipcode.trim(),
      Number(payload.lat),
      Number(payload.lng),
      req.params.id
    ];

    db.run(sql, params, function (err) {
      if (err) {
        if (err.message && err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Email already in use' });
        }
        return res.status(500).json({ error: err.message });
      }
  
      if (this.changes === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      const updatedUserSql = 'SELECT * FROM users WHERE id = ?';
      db.get(updatedUserSql, [req.params.id], (err2, row) => {
        if (err2) {
          return res.status(500).json({ error: err2.message });
        }
        res.json({ message: 'User updated', data: row });
      });
    });
  });


  router.delete('/:id', (req, res) => {
    const sql = 'DELETE FROM users WHERE id = ?';
  
    db.run(sql, [req.params.id], function (err) {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }
      if (this.changes === 0) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      res.json({ success: true, message: 'User deleted successfully' });
    });
  });
module.exports = router;