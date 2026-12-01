import "./Profile.css";
import Navbar from "../../components/navbar/Navbar.jsx";
import grup2 from "../../assets/grup2.png"
import { useState } from "react";
import InputObraznic from "../../components/input/input.jsx";
export default function ProfilePage({ user, onLogout }) {
  async function handleCreatePost(e) {
  e.preventDefault();
  const tagList = tagsList
  .split(",")
  .map(tag => tag.trim())
  .filter(tag => tag !== "");

const tags = [...new Set(tagList)];
    try{

  setMessage('');
  setmessageType('');
  const response = await fetch("http://localhost:6969/vlogs/create", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name.trim(),
      description: description.trim(),
      tags: tags
    })
  });
  const responseText = await response.text();
  if (!response.ok) {
            setMessage(responseText);
            setmessageType("error");
            return;
        }
        setMessage(responseText);
        setmessageType("success");
  
      }
    catch(error){
      setMessage("Nu am putut comunica cu serverul. Încearcă din nou.");
      setmessageType("error");
    }
  // Pregătirea tagurilor
  // Cererea către backend, într-un try/catch
  // Actualizarea mesajului în funcție de răspuns
}

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [tagsList, setTagsList] = useState("");
  const [message,setMessage] = useState('');
  const [messageType, setmessageType] = useState('');
  return (
    <div className="profile-page">
      <Navbar user={user} onLogout={onLogout} />
      <img className="decor decor-profile" src = {grup2} alt = "" />
      <main className="profile-content">
        <section className="profile-card">
          <h2>Profilul meu</h2>
          <p>Email: {user.email}</p>
          <p>Nume: {user.name}</p>
          <p>Telefon: {user.phone}</p>

          
        </section>

        <section className="profile-vlogs">
          <div className="profile-vlogs-title">
            <button 
            type="button" 
            className="profile-create-post"
            command="show-modal"
            commandfor="create-post-dialog"
            >
              Create Post
            </button>
            <h2>Vlogurile mele</h2>
          </div>
          

          {/* Aici vom adăuga lista postărilor */}

        </section>
      </main>
      <dialog id="create-post-dialog" className="create-post-modal">
  <h2>Creează o postare</h2>
  <form onSubmit={handleCreatePost}>
  <InputObraznic value= {name} type="text" text={'Numele postarii'} image="" setThing={setName}/>
  <InputObraznic value= {description} type="text" text={'Descriere'} image="" setThing={setDescription}/>
  <InputObraznic value= {tagsList} type="text" text={'Tag-uri(adauga-le separate prin virgule)'} image="" setThing={setTagsList}/>
   <p className = {"form-message "+ messageType}>{message}</p>
  <div className="button-wrapper">
   
    <button  type="submit"  className="profile-post-vlog"> Post Vlog </button>
  </div>
  </form>
  

  
  

  <button
    className="create-post-close"
    type="button"
    command="close"
    commandfor="create-post-dialog"
  >
    x
  </button>
</dialog>
    </div>
  );
}
