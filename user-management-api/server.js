const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const userRoutes=require('./routes/users');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.status(200).json({message:'User Created API'})
});
app.use('/api/users',userRoutes)


const PORT = process.env.PORT || 2003;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
