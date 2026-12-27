const mongoose = require('mongoose');

const configDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("DB Connected")
    }
    catch(error){
            console.log("DB not connected:", error.message)
            process.exit(1)
    }
}

module.exports = {configDB};