import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import argon2 from "argon2"
import session from "express-session"
import MongoStore from "connect-mongo"
import multer from "multer"
import { randomUUID } from "node:crypto"
import { mkdirSync } from "node:fs"
import { unlink } from "node:fs/promises"
import { fileURLToPath } from "node:url"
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

// Videoclipurile sunt salvate pe disc; MongoDB pastreaza doar adresa lor.
const videoDirectory = fileURLToPath(new URL("./uploads/videos/", import.meta.url));
mkdirSync(videoDirectory, { recursive: true });

const videoExtensions = new Map([
    ["video/mp4", ".mp4"],
    ["video/webm", ".webm"]
]);

const uploadVideo = multer({
    storage: multer.diskStorage({
        destination: videoDirectory,
        filename: (req, file, callback) => {
            callback(null, randomUUID() + videoExtensions.get(file.mimetype));
        }
    }),
    limits: {
        fileSize: 50 * 1024 * 1024,
        files: 1
    },
    fileFilter: (req, file, callback) => {
        if (!videoExtensions.has(file.mimetype)) {
            const error = new Error("Sunt acceptate doar videoclipuri MP4 sau WebM.");
            error.code = "UNSUPPORTED_VIDEO_TYPE";
            return callback(error);
        }
        callback(null, true);
    }
});

function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).send("Trebuie să fii autentificat.");
    }
    next();
}

function receiveVideo(req, res, next) {
    uploadVideo.single("video")(req, res, error => {
        if (!error) return next();

        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).send("Videoclipul poate avea maximum 50 MB.");
        }
        if (error.code === "UNSUPPORTED_VIDEO_TYPE") {
            return res.status(415).send(error.message);
        }
        if (error instanceof multer.MulterError) {
            return res.status(400).send("Trimite un singur videoclip în câmpul video și verifică datele formularului.");
        }
        return res.status(500).send("Videoclipul nu a putut fi încărcat.");
    });
}

async function removeUploadedVideo(file) {
    if (!file) return;
    try {
        await unlink(file.path);
    } catch (error) {
        if (error.code !== "ENOENT") {
            console.error("Fișierul unei postări nesalvate nu a putut fi șters.");
        }
    }
}

// Ruta publica permite redarea videoclipurilor si pe viitoarea pagina Search.
app.use("/media/videos", express.static(videoDirectory));



mongoose.connect(db).then(async () =>{
    const info = await mongoose.connection.db
    .listCollections({ name: "users" })
    .next();

// console.dir(info?.options, { depth: null });
// }).catch((e) =>{
//     console.log(e);
 })
// schema pentru users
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
// schema pentru colectia vlogs
const vlogSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    },
    tags: {
        type: [String],
        required: true,
        default: []
    },
    authorId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    videoUrl: {
        type: String
    },
    likedBy: {
    type: [mongoose.Schema.Types.ObjectId],
    default: []
}
    

})
// model pt cautare de documente in colectia users
const userModel = new mongoose.model('users', userSchema);

const vlogModel = new mongoose.model('vlogs', vlogSchema);

// endpoint uri pentru colectia user
// endpoint register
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
// endpoint login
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
// endpoint profil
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
// endpoint logout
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
// endpont uri pentru colectia vlogs
// endpoint create vlog
app.post("/vlogs/create", requireAuth, receiveVideo, async (req, res) => {
    let postCreated = false;
    try {
        const userId = req.session.userId;
        const name = req.body?.name;
        const description = req.body?.description;
        let tags = req.body?.tags;

        // FormData trimite tags ca text JSON. Cererile JSON existente raman acceptate.
        if (req.is("multipart/form-data")) {
            try {
                tags = JSON.parse(tags);
            } catch {
                return res.status(400).send("Lista de taguri este invalidă.");
            }
        }

        if (typeof name !== "string" || name.trim() === "") {
            return res.status(400).send("Numele este obligatoriu.");
        }
        if (typeof description !== "string" || description.trim() === "") {
            return res.status(400).send("Descrierea este obligatorie.");
        }
        if (
            !Array.isArray(tags) ||
            !tags.every(tag => typeof tag === "string" && tag.trim() !== "")
        ) {
            return res.status(400).send("Tagurile trebuie să fie o listă de texte ne-goale.");
        }

        const cleanTags = tags.map(tag => tag.trim());
        if (new Set(cleanTags).size !== cleanTags.length) {
            return res.status(400).send("Tagurile nu trebuie să se repete.");
        }

        await vlogModel.create({
            name: name.trim(),
            description: description.trim(),
            tags: cleanTags,
            authorId: userId,
            videoUrl: req.file ? `/media/videos/${req.file.filename}` : undefined
        });
        postCreated = true;
        return res.status(201).send("Postare efectuata cu succes!");
    } catch (error) {
        if (error.name === "ValidationError" || error.code === 121) {
            return res.status(400).send("Datele introduse sunt invalide.");
        }
        return res.status(500).send("Postarea nu a putut fi efectuată.");
    } finally {
        // Un upload respins nu trebuie sa lase un fisier fara postare in baza de date.
        if (!postCreated) {
            await removeUploadedVideo(req.file);
        }
    }
});
// endpoint uri pentru logica cu like uri
// endpoint preluare postari pentru pagina profl
app.get("/users/me/vlogs", async (req,res) =>{
    try{
        const userId = req.session.userId;
        if (!userId) {
            return res.status(401).send("Trebuie să fii autentificat.");
        }
        const vlogs = await vlogModel.find({ authorId: userId });
        
        const responseVlogs = [];

        for (const vlog of vlogs) {
            const likedBy = vlog.likedBy ?? [];

            const likesCount = likedBy.length;

            const isLiked = Boolean(userId) &&
            likedBy.some(id => id.toString() === userId);

            const postareRaspuns = {
                _id: vlog._id,
                name: vlog.name,
                description: vlog.description,
                tags: vlog.tags,
                authorId: vlog.authorId,
                videoUrl: vlog.videoUrl,
                isLiked : isLiked,
                likesCount: likesCount

                
            };

    
        responseVlogs.push(postareRaspuns);
}


        return res.status(200).json(responseVlogs);

    }
    catch(error){
        if(error){
            return res.status(500).send("Nu s au putut incarca postarile.");
        }
        

    }
})
// endpoint pentru a da like de catre un utilizator logat
app.put("/vlogs/:id/like", requireAuth, async (req, res) => {
    try {
        const userId = req.session.userId;
        const vlogId = req.params.id;

        // Verifica formatul ID-ului postarii.
        if(!mongoose.isObjectIdOrHexString(vlogId)){
            return res.status(400).send("Nu s a putut verifica id ul postarii.");
        }
        const daLike = await vlogModel.findByIdAndUpdate(
            vlogId,
            {
            $addToSet: {
                likedBy: userId
            },
        },
        {
            returnDocument: "after",
            runValidators: true
            }
        
        );
        if (daLike){
            let likesCount = daLike.likedBy.length;
            return res.status(200).json({
                likesCount: likesCount,
                isLiked: true
            });

        }
        else {
            return res.status(404).send("Postarea nu exista.");
        }
    }
    catch (error) {
        return res.status(500).send("Like-ul nu a putut fi salvat.");
    }
});
// enpoint stergere like dat de un anume utilizator logat
app.delete("/vlogs/:id/like", requireAuth, async (req, res) => {
    try {
        const userId = req.session.userId;
        const vlogId = req.params.id;

        // Verifica formatul ID-ului postarii.
        if(!mongoose.isObjectIdOrHexString(vlogId)){
            return res.status(400).send("Nu s a putut verifica id ul postarii.");
        }
        const daLike = await vlogModel.findByIdAndUpdate(
            vlogId,
            {
            $pull: {
                likedBy: userId
            },
        },
        {
            returnDocument: "after",
            runValidators: true
            }
        
        );
        if (daLike){
            let likesCount = daLike.likedBy.length;
            return res.status(200).json({
                likesCount: likesCount,
                isLiked: false
            });

        }
        else {
            return res.status(404).send("Postarea nu exista.");
        }
    }
    catch (error) {
        return res.status(500).send("Like-ul nu a putut fi eliminat.");
    }
});

// Endpoint public pentru listarea și filtrarea postărilor după taguri
app.get("/vlogs", async (req, res) => {
    try {
        const userId = req.session.userId;
        const receivedTags = req.query.tags;

        let selectedTags = [];

        if (receivedTags !== undefined) {
            selectedTags = Array.isArray(receivedTags)
                ? receivedTags
                : [receivedTags];

            if (!selectedTags.every(tag =>
                typeof tag === "string" && tag.trim() !== ""
            )) {
                return res.status(400).send(
                    "Tagurile trebuie să fie stringuri care nu sunt goale."
                );
            }

            selectedTags = selectedTags.map(tag => tag.trim());
        }

        let filtru = {};

        if (selectedTags.length > 0) {
            filtru = {
                tags: {
                    $in: selectedTags
                }
            };
        }

        const vlogs = await vlogModel.find(filtru);
        const responseVlogs = [];

        for (const vlog of vlogs) {
            const likedBy = vlog.likedBy ?? [];

            const likesCount = likedBy.length;

            const isLiked = Boolean(userId) &&
                likedBy.some(id => id.toString() === userId);

            const postareRaspuns = {
                _id: vlog._id,
                name: vlog.name,
                description: vlog.description,
                tags: vlog.tags,
                authorId: vlog.authorId,
                videoUrl: vlog.videoUrl,
                isLiked: isLiked,
                likesCount: likesCount
            };

            responseVlogs.push(postareRaspuns);
        }

        return res.status(200).json(responseVlogs);
    }
    catch (error) {
        return res.status(500).send("Postările nu au putut fi încărcate.");
    }
});




// Endpoint public pentru taguri unice și căutare după nume
app.get("/tags", async (req, res) => {
    try {
        const search = req.query.q;

        if (search !== undefined && typeof search !== "string") {
            return res.status(400).send("Textul căutat trebuie să fie un string.");
        }

        const tags = await vlogModel.distinct("tags");
        const searchText = (search ?? "").trim().toLowerCase();

        let responseTags = tags;

        if (searchText !== "") {
            responseTags = tags.filter(tag =>
                tag.toLowerCase().includes(searchText)
            );
        }

        return res.status(200).json(responseTags);
    }
    catch (error) {
        return res.status(500).send("Tagurile nu au putut fi încărcate.");
    }
});

// Endpoint public pentru primele 3 postări după numărul de like-uri
app.get("/vlogs/top", async (req, res) => {
    try {
        const userId = req.session.userId;
        const vlogs = await vlogModel.find();

        const responseVlogs = [];

        for (const vlog of vlogs) {
            const likedBy = vlog.likedBy ?? [];

            const likesCount = likedBy.length;

            const isLiked = Boolean(userId) &&
                likedBy.some(id => id.toString() === userId);

            const postareRaspuns = {
                _id: vlog._id,
                name: vlog.name,
                description: vlog.description,
                tags: vlog.tags,
                authorId: vlog.authorId,
                videoUrl: vlog.videoUrl,
                isLiked: isLiked,
                likesCount: likesCount
            };

            responseVlogs.push(postareRaspuns);
        }

        responseVlogs.sort((a, b) => b.likesCount - a.likesCount);

        const topVlogs = responseVlogs.slice(0, 3);

        return res.status(200).json(topVlogs);
    }
    catch (error) {
        return res.status(500).send(
            "Clasamentul postărilor nu a putut fi încărcat."
        );
    }
});

// Endpoint public pentru detaliile unei singure postări(nu e folosit in proiect)
app.get("/vlogs/:id", async (req, res) => {
    try {
        const userId = req.session.userId;
        const vlogId = req.params.id;

        if (!mongoose.isObjectIdOrHexString(vlogId)) {
            return res.status(400).send("ID-ul postării nu este valid.");
        }

        const vlog = await vlogModel.findById(vlogId);

        if (!vlog) {
            return res.status(404).send("Postarea nu există.");
        }

        const likedBy = vlog.likedBy ?? [];

        const likesCount = likedBy.length;

        const isLiked = Boolean(userId) &&
            likedBy.some(id => id.toString() === userId);

        const postareRaspuns = {
            _id: vlog._id,
            name: vlog.name,
            description: vlog.description,
            tags: vlog.tags,
            authorId: vlog.authorId,
            videoUrl: vlog.videoUrl,
            isLiked: isLiked,
            likesCount: likesCount
        };

        return res.status(200).json(postareRaspuns);
    }
    catch (error) {
        return res.status(500).send("Postarea nu a putut fi încărcată.");
    }
});

app.listen(PORT, () =>{
    console.log("backend activ...");
    
})

