const mongoose = require('mongoose');
const connectDB = async()=>{
    try{
        mongoose.connect(process.env.DB_URI).then(()=> console.log('database connected'));

    }catch(err){
        console.log(err.message);
        
    }
}


module.exports = connectDB;
