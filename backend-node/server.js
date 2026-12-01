import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import argon2 from "argon2"
import session from "express-session"
import MongoStore from "connect-mongo"
import "dotenv/config"

const app = express();
const PORT = 6969;
var db = "mongodb://localhost:27017/proba-it";
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: db,    }),
    cookie:{
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 3600000
}
}
))



mongoose.connect(db).then(async () =>{
    const info = await mongoose.connection.db
    .listCollections({ name: "users" })
    .next();

// console.dir(info?.options, { depth: null });
// }).catch((e) =>{
//     console.log(e);
 })

const userSchema = new mongoose.Schema({
    name: 
    {
    type: String,
    required: true
    },
    phone: String,
    email: {
    type: String,
    required: true
    },
    password_hash: {
    type: String,
    required: true
    },
    createdAt: {
    type: Date,
    required: true,
    default: Date.now,
},

})
// model pt cautare de documente
const userModel = new mongoose.model('users', userSchema);




app.post("/auth/register", async (req, res) =>{
    try{

    
    const email = req.body?.email;


    if (typeof email !== "string" || email.trim() === "") {
        return res.status(400).send("Emailul trebuie să fie un text ne-gol");
    }

    // validatorul pt email
    const existingUser = await userModel.findOne({
        email: req.body.email
    });
    if (existingUser){
        console.log("Emailul exista deja!");
        res.status(409).send("Email ul exista deja!");
        return;
    }
    const password = req.body.parola;

    if (typeof password !== "string" || password.length < 6){
        res.status(400).send("Parola trebuie sa aiba minim 6 caratere!")
        return;
    }
    
    const password_hash = await argon2.hash(password);

    await userModel.create({
        email: req.body.email,
        password_hash: password_hash,
        name: req.body.name,
        phone: req.body.phone,
        




    });

    res.status(201).send("Cont creat cu succes!")
    }
    catch(error){
        
        if (error.code === 11000 && error.keyPattern?.email === 1){
            return res.status(409).send("Exista deja un cont cu email-ul introdus!");
        }
        if (error.name === "ValidationError"){
            return res.status(400).send("Datele utilizatorului sunt invalide");
        }
        
        return res.status(500).send("Contul nu a putut fi creat");

            
}
    }
)
app.post("/auth/login", async (req, res) =>{

    try{
    const password = req.body?.parola;
    const email = req.body?.email;
    if ((typeof email !== "string" || email.trim() ==="") || (typeof password !=="string" || password === ""))
            return res.status(400).send("Datele introduse sunt invalide");
    
    const User = await userModel.findOne({
        email: req.body.email
    });
    if (!User){
        return res.status(401).send("Email sau parola incorecte.");
    }
    const user_validate = await argon2.verify(User.password_hash, password);
    if(user_validate){
        req.session.regenerate((error) => {
            if (error){
                return res.status(500).send("Sesiunea nu a putut fi inițializată");
            }
            req.session.userId = User._id.toString();
        req.session.save((error => {
            if(error){
                 return res.status(500).send("Sesiunea nu a putut fi inițializată");
            
            }
            return res.status(200).send("Te ai logat cu succes!");
        }));
    });
    }
    else{
        return res.status(401).send("Email sau parola incorecte.");
    }

    }
    catch(error){
        if (error.name === "ValidationError"){
            return res.status(400).send("Datele introduse sunt invalide.");
        }
        return res.status(500).send("Nu a fost reusita logarea");

    }
}
)
app.get("/users/me", async (req,res) =>{
    try{
    const userId = req.session.userId;
    if(!userId){
        return res.status(401).send("eroare");
    }
    const User = await userModel.findById({_id: userId});
    if(!User){
        return res.status(401).send("eroare");
    }
    return res.status(200).json({
        name : User.name,
        email : User.email,
        phone: User.phone,

    })
    }
    catch(error){
        return res.status(500).send("eroare");
    }

}) 
app.post("/auth/logout", async (req,res) =>{
     try{
        req.session.destroy(error =>{
            if (error){
                return res.status(500).send("eroare la logout");
            }
        res.clearCookie("connect.sid", {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            secure: false
        });   
        return res.status(200).send("Te ai delogat cu succes!");        

        })


     }
     catch(error){
        if (error){
            return res.status(500).send("eroare la logout");

        }

     }
})


app.listen(PORT, () =>{
    console.log("backend activ...");
    
})

