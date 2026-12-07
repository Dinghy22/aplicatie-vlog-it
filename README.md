# Vlog IT

Aplicație web pentru publicarea și descoperirea vlogurilor. Vizitatorii pot căuta postări după taguri și pot vedea videoclipurile și topul celor mai apreciate postări. Utilizatorii autentificați au acces la profil, pot crea postări și pot da sau retrage like-uri.

## Tehnologii și organizare

- **Frontend:** React, React Router, Vite și CSS.
- **Backend:** Node.js și Express.
- **Bază de date:** MongoDB, accesată prin Mongoose.
- **Autentificare:** Argon2 pentru parole; `express-session` și `connect-mongo` pentru sesiuni.
- **Upload video:** Multer și stocare locală a fișierelor.

```text
frontend/
  ProtectedRoute.jsx       # Controlul accesului la rutele protejate
  src/
    App.jsx                # Rute, utilizatorul curent și verificarea sesiunii
    components/            # Navbar, Footer, InputObraznic, LoadVlogs
    pages/                 # Landing, Home, SignUp, SignIn, Profile, Search
backend-node/
  server.js                # Configurare Express, modele și endpointuri
  uploads/videos/          # Fișiere video; folder creat automat
README.md
```

Backendul folosit de aplicația actuală este cel din `backend-node`. Nu este necesară pornirea unui backend Python.

## Rulare locală

### 1. Cerințe

- Node.js **22.12 sau mai nou** și npm. Proiectul a fost compilat cu Node.js 26.
- Un server MongoDB local pornit la `localhost:27017`.
- Opțional, MongoDB Compass pentru inspectarea bazei de date și `mongosh` pentru comenzile de configurare de mai jos.

Compass este doar o interfață pentru baza de date; serverul MongoDB trebuie să fie pornit separat.

### 2. Instalarea dependențelor

Din rădăcina proiectului:

```bash
cd backend-node
npm ci
cd ../frontend
npm ci
```

### 3. Configurarea backendului și a bazei de date

Creează fișierul `backend-node/.env` cu:

```dotenv
SESSION_SECRET=inlocuieste_cu_o_valoare_aleatoare_generata_local
```

Poți genera valoarea prin comanda următoare și apoi să o copiezi după `SESSION_SECRET=`:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

În [server.js](backend-node/server.js), variabila `db` conține conexiunea:

```text
mongodb://localhost:27017/proba-it
```

Aceasta este folosită atât de Mongoose, cât și de stocarea sesiunilor. În implementarea actuală, adresa bazei de date este definită în cod, nu citită din `.env`. Dacă folosești alt server MongoDB, modifică această variabilă.

Colecțiile folosite sunt `users`, `vlogs` și `sessions`. MongoDB creează baza de date și colecțiile la primele scrieri. Schemele Mongoose sunt definite în `server.js`; validările configurate separat în Compass nu sunt transferate automat prin Git.

Pentru o bază nouă, creează și **indexul unic pe email**, necesar pentru a preveni conturile cu aceeași adresă inclusiv la cereri simultane. În Compass, creează un index pe câmpul `email`, cu opțiunea `Unique`. Alternativ, cu `mongosh`:

```bash
mongosh "mongodb://localhost:27017/proba-it" --eval 'db.users.createIndex({ email: 1 }, { unique: true })'
```

Indexul este configurat separat de schema Mongoose. Pentru o colecție existentă, crearea lui necesită ca emailurile deja salvate să nu fie duplicate.

### 4. Pornirea aplicației

Cu MongoDB pornit, deschide două terminale în rădăcina proiectului.

**Terminalul pentru backend:**

```bash
cd backend-node
npm start
```

Serverul ascultă pe `http://localhost:6969`.

**Terminalul pentru frontend:**

```bash
cd frontend
npm run dev
```

Deschide `http://localhost:5173`. Dacă portul este ocupat, Vite afișează în terminal adresa folosită.

Nu este necesar un cont predefinit: creează unul din **Register**, apoi autentifică-te din **Login**. O bază nouă nu conține postări; acestea se adaugă din profil, prin **Create Post**.

### 5. Compilarea frontendului

Din `frontend`:

```bash
npm run build
```

Rezultatul este generat în `frontend/dist`. Pașii de pornire de mai sus folosesc serverul de dezvoltare Vite. Pentru publicarea versiunii compilate trebuie configurată separat servirea frontendului, redirecționarea rutelor React și accesul la `/api` și `/media`.

## Cum comunică frontendul cu backendul

Funcțiile React folosesc adrese relative, de exemplu `fetch("/api/users/me", ...)`. Proxy-ul din [vite.config.js](frontend/vite.config.js) trimite cererea către `http://localhost:6969/users/me`, eliminând prefixul `/api`. Cererile pentru `/media` sunt trimise către același backend, fără eliminarea prefixului.

Astfel, browserul accesează aplicația prin adresa frontendului. Nu este necesar să înlocuiesc în fiecare `fetch` adresa backendului când accesez frontendul de pe alt dispozitiv. În configurația de dezvoltare, Vite și backendul trebuie să ruleze pe aceeași mașină pentru ca ținta `localhost:6969` să funcționeze.

La autentificare, serverul verifică parola cu Argon2, regenerează sesiunea și salvează ID-ul utilizatorului în aceasta. Sesiunea este păstrată în MongoDB, iar browserul primește cookie-ul `connect.sid`, cu `httpOnly` și o durată configurată de o oră. Parola originală nu este salvată în baza de date.

`App.CheckSession` verifică sesiunea la încărcarea aplicației și după login. Cererile care folosesc sesiunea includ `credentials: "include"`. La logout, serverul distruge sesiunea și șterge cookie-ul, iar frontendul golește starea `user`. Configurația cookie-ului este pentru dezvoltare locală prin HTTP (`secure: false`).

## Paginile și componentele React

| Rută | Pagină | Acces |
| --- | --- | --- |
| `/` | `LandingPage` — prezentarea aplicației | Public |
| `/register` | `SignUpPage` — creare cont | Public |
| `/login` | `SignInPage` — autentificare | Public |
| `/search` | `SearchPage` — postări, căutare, filtre și top | Public; like-urile necesită autentificare |
| `/home` | `HomePage` — pagina de întâmpinare după login | Autentificat |
| `/profile` | `ProfilePage` — datele contului și postările proprii | Autentificat |

Am separat paginile de componentele comune pentru a refolosi aceeași afișare în mai multe locuri:

- **`App`** păstrează utilizatorul curent și funcțiile pentru sesiune și logout. Le transmite paginilor prin props, astfel încât navbarul și paginile să folosească aceeași stare de autentificare.
- **`ProtectedRoute`** așteaptă verificarea sesiunii, afișează eventualele erori și redirecționează utilizatorii nelogați către `/login`. Pentru utilizatorii autentificați afișează ruta copil prin `Outlet`. Backendul verifică separat sesiunea pentru operațiile protejate.
- **`Navbar`** afișează Search, Login și Register pentru vizitatori, respectiv Search, Profile și Logout pentru utilizatorii autentificați. `NavLink` permite marcarea paginii active.
- **`InputObraznic`** este un input comun pentru formulare. Primește valoarea și funcția de actualizare prin props; datele rămân în starea paginii care îl folosește. Imaginea este opțională, deci componenta poate fi folosită și în dialogul de creare a postărilor.
- **`LoadVlogs`** afișează cardurile și dialogul cu detaliile unei postări. Este reutilizată în profil, în lista principală de căutare și în top. Props precum `canLike`, `showTags` și `onLike` permit diferențele de comportament fără duplicarea întregii componente.
- **`Footer`** conține linkurile către Instagram, Facebook, YouTube și Twitch LSAC. Este inclus o singură dată în `App`, după conținutul paginii.

`useState` păstrează valorile formularelor, mesajele, postările și selecțiile. Actualizarea stării determină React să actualizeze afișarea. `useEffect` pornește încărcările necesare, inclusiv reîncărcarea postărilor când se schimbă filtrarea. `useCallback` păstrează referința funcțiilor între randări cât timp dependențele lor nu se schimbă; nu memorează răspunsurile serverului.

## Endpointuri și funcțiile care le apelează

Rutele din tabel sunt cele ale backendului. În frontend, cererile au în plus prefixul `/api`.

| Metodă și endpoint | Rol | Funcția din frontend |
| --- | --- | --- |
| `POST /auth/register` | Primește `name`, `phone`, `email`, `parola`; verifică emailul și parola de minimum 6 caractere, calculează hash-ul și creează contul. | `SignUpPage.handleSubmit`; verifică și confirmarea parolei înainte de cerere. |
| `POST /auth/login` | Primește `email` și `parola`, verifică datele și creează sesiunea autentificată. | `SignInPage.handleSubmit`; după succes apelează `onLogin` (`CheckSession`) și navighează la `/home`. |
| `GET /users/me` | Verifică sesiunea și returnează `name`, `email`, `phone` pentru contul curent. Fără sesiune validă răspunde cu `401`. | `App.CheckSession`; actualizează starea `user`. |
| `POST /auth/logout` | Distruge sesiunea și șterge cookie-ul. | `App.hadleLogout` (numele actual din cod), transmisă prin `onLogout`; `Navbar.handleLogoutClick` o apelează și, la succes, navighează la `/`. |
| `POST /vlogs/create` | Creează o postare pentru utilizatorul din sesiune, cu nume, descriere, taguri și opțional un videoclip. | `ProfilePage.handleCreatePost`; trimite `FormData`, afișează rezultatul și reîncarcă postările proprii. |
| `GET /users/me/vlogs` | Returnează postările utilizatorului autentificat, inclusiv `videoUrl`, `likesCount` și `isLiked`. | `ProfilePage.loadVlogs`, apelată la deschiderea profilului și după crearea unei postări. |
| `PUT /vlogs/:id/like` | Adaugă ID-ul utilizatorului în `likedBy` prin `$addToSet`, fără duplicate. Returnează `likesCount` și `isLiked: true`. | `SearchPage.handleLike`, când postarea nu este deja apreciată. |
| `DELETE /vlogs/:id/like` | Elimină ID-ul utilizatorului din `likedBy` prin `$pull`. Returnează `likesCount` și `isLiked: false`. | Aceeași funcție `SearchPage.handleLike`, când postarea este deja apreciată. |
| `GET /vlogs` | Returnează toate postările sau numai cele care conțin cel puțin unul dintre tagurile primite prin query. Include informațiile despre like-uri pentru sesiunea curentă. | `SearchPage.loadVlogs`; construiește query-ul din bara de căutare. |
| `GET /tags` | Returnează tagurile unice din postări. Parametrul opțional `q` permite căutarea în numele tagurilor. | `SearchPage.findTags`; în interfața actuală cere lista completă, fără `q`, pentru meniul Filters. |
| `GET /vlogs/top` | Calculează numărul de like-uri, sortează descrescător și returnează maximum trei postări. | `SearchPage.loadTopVlogs`, la încărcarea paginii și după like/unlike. |
| `GET /vlogs/:id` | Returnează o singură postare după ID; verifică formatul ID-ului și existența postării. | Disponibil în backend, dar fără apel separat în interfața actuală. Dialogul folosește obiectul deja încărcat în listă. |

În plus, `GET /media/videos/:filename` servește fișierele video. Este accesat automat de browser prin atributul `src` al elementelor `<video>`, nu printr-o funcție `fetch` separată.

Endpointurile de listare și detalii returnează JSON. Register, login, logout și creare postare returnează mesaje text, citite cu `response.text()`. În general, validările nereușite întorc `400`, lipsa autentificării `401`, emailul duplicat `409`, iar erorile interne `500`. Frontendul verifică răspunsul HTTP și afișează mesaje de succes sau eroare în formulare.

## Postări, căutare și like-uri

### Modelul datelor

În `users` sunt salvate numele, telefonul, emailul, `password_hash` și `createdAt`. În `vlogs` sunt salvate `name`, `description`, `tags`, `authorId`, opțional `videoUrl` și lista `likedBy`. Câmpurile `_id` și `__v` sunt gestionate automat de MongoDB, respectiv Mongoose.

Autorul unei postări este stabilit de backend din sesiune. `likesCount` se calculează din lungimea listei `likedBy`, iar `isLiked` indică dacă utilizatorul curent apare în aceasta. Aceste două valori sunt construite pentru răspunsul API, nu salvate ca numărătoare separate.

### Crearea și vizualizarea unei postări

Butonul **Create Post** deschide un element HTML `<dialog>` în pagina de profil. Formularul trimite `name`, `description`, `tags` și opțional fișierul din câmpul `video` folosind `FormData`. Lista de taguri este serializată cu `JSON.stringify`; backendul o transformă înapoi în array și o validează. Browserul stabilește automat antetul `Content-Type` pentru cererea multipart.

Multer acceptă un singur videoclip MP4 sau WebM, cu limita de `50 × 1024 × 1024` octeți. Fișierul primește un nume generat și este salvat în **`backend-node/uploads/videos/`**. MongoDB păstrează numai calea relativă, de exemplu `/media/videos/nume-generat.mp4`. Dacă salvarea postării eșuează după upload, backendul încearcă să elimine fișierul rămas.

`LoadVlogs` folosește videoclipul pentru previzualizarea de pe card. Apăsarea cardului deschide dialogul comun cu player, titlu, like-uri, taguri și descriere. Închiderea dialogului oprește redarea.

**Fișierele video și `.env` sunt excluse din Git.** La un checkout nou se pot crea conturi și postări noi. Pentru a transfera postări existente cu videoclipuri trebuie transferate atât datele MongoDB, cât și fișierele din `uploads/videos`, păstrând corespondența cu `videoUrl`.

### Căutarea și meniul Filters

Tagurile din bara de căutare se separă prin virgulă, de exemplu `gaming, fotbal`. `parseTags` elimină spațiile de la capete, intrările goale și duplicatele. `loadVlogs` trimite o cerere precum:

```text
/api/vlogs?tags=gaming&tags=fotbal
```

Backendul folosește `$in`, deci filtrarea este de tip **OR**: apar postările cu `gaming`, cu `fotbal` sau cu ambele. Potrivirea tagurilor este exactă și ține cont de litere mari/mici.

Meniul **Filters** afișează tagurile unice încărcate de `findTags`. `toggleTag` adaugă sau elimină un tag din textul căutării. Bara și meniul folosesc astfel aceeași selecție; schimbarea acesteia declanșează reîncărcarea listei. Topul **MOST LIKED** rămâne global, independent de filtre.

### Like-uri și actualizarea afișării

Numai utilizatorii autentificați pot da like, inclusiv propriilor postări. Un utilizator poate avea un singur like pe fiecare postare. Butonul este activ în lista principală de pe Search; în profil și în top este folosit numai pentru afișare.

După un like sau unlike, `handleLike` actualizează prin `map` obiectul corespunzător din starea `vlogs`, folosind valorile primite de la server. Apoi apelează `loadTopVlogs`, pentru a actualiza și clasamentul. Nu este necesară reîncărcarea întregii pagini.

## Verificare rapidă

1. Creează un cont din Register și încearcă din nou același email pentru a verifica mesajul de duplicat.
2. Încearcă login cu o parolă greșită, apoi cu datele corecte. După autentificare trebuie să ajungi la `/home`.
3. Deschide Profile, creează o postare cu taguri separate prin virgulă și, opțional, un videoclip. Verifică apariția cardului și redarea din dialog.
4. În Search, verifică filtrarea OR, selecția din Filters și modificarea like-ului și a topului.
5. Reîncarcă pagina pentru a verifica sesiunea, apoi fă logout și încearcă accesarea `/profile` fără autentificare.

Endpointurile pot fi verificate și în Postman la `http://localhost:6969`, fără prefixul `/api`. După login trebuie păstrat cookie-ul de sesiune pentru cererile protejate. Scriptul `npm test` din backend nu reprezintă o suită de teste funcțională în versiunea actuală.

## Stadiul implementării

Sunt implementate paginile publice și cele protejate, înregistrarea și autentificarea cu sesiuni, profilul cu postările proprii, crearea postărilor, căutarea OR după taguri, filtrele, like/unlike, topul celor trei postări și footerul comun. Uploadul și redarea videoclipurilor extind funcționalitatea de bază a postărilor.

Există ajustări pentru ecrane mai mici în unele componente, dar responsivitatea întregii aplicații nu este finalizată. Editarea și ștergerea postărilor, administrarea, recuperarea parolei și autentificarea cu Google nu sunt implementate.

## Experiența personală

Cea mai dificilă parte pentru mine a fost frontendul. Pe lângă poziționarea elementelor și apropierea de designul din Figma, mi-a fost greu să înțeleg cum se actualizează paginile după interacțiunile utilizatorului: autentificare, crearea unei postări, selectarea tagurilor sau apăsarea butonului de like. Am înțeles treptat legătura dintre state, props, `useEffect` și afișarea componentelor.

O altă parte dificilă a fost backendul pentru Register și Sign In. A trebuit să leg validarea datelor, verificarea conturilor existente, hash-ul parolei și sesiunile de cererile trimise din formulare. Faptul că o cerere putea reuși sau eșua în mai multe puncte m-a ajutat să înțeleg mai bine rolul codurilor HTTP și al mesajelor afișate utilizatorului.

Refolosirea componentelor mi-a simplificat munca: același navbar funcționează pentru utilizatori logați și nelogați, aceleași inputuri sunt folosite în mai multe formulare, iar aceeași componentă afișează postările în profil, Search și top. Proiectul m-a ajutat să văd concret cum se leagă interfața React, un API și o bază de date MongoDB.
