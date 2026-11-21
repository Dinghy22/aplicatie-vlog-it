# Plan Vlog IT — 16 noiembrie–7 decembrie 2026

Plan pentru un începător, cu 1–2 ore disponibile pe zi. Scopul este să înveți construind și să poți explica aplicația. Documentul conține un plan, fără implementarea aplicației.

## 1. Surse, limite și presupuneri

Am folosit documentele locale `Proba Tehnica IT - Vlog IT.docx` și `Resurse Proba Tehnnica 2026.docx`. README-ul repository-ului este momentan gol. Setup-ul este considerat terminat, conform informațiilor tale; nu sunt necesare reinstalări preventive.

**Diferență de dată:** documentul probei scrie „7 decembrie 2025, 23:59”, în timp ce tu ai indicat perioada din 2026. Planul urmează cererea ta: 16 noiembrie–7 decembrie 2026. Confirmă anul și ora cu mentorul.

**Buget:** cele 21 de zile până pe 6 decembrie înseamnă aproximativ 21–42 de ore, dacă lucrezi zilnic. Workshopurile pot consuma sau depăși intervalul tău obișnuit; durata lor trebuie luată în calcul separat. Calendarul de mai jos este ambițios și presupune că poți folosi aproape două ore în zilele dificile. La o oră zilnic, învățarea întregului stack și completarea tuturor cerințelor sunt dificil de încadrat; cere mentorului sprijin devreme.

Workshopurile sunt pe 18 și 25 noiembrie, conform informațiilor tale. Documentul enumeră „Frontend & GitHub” și „Backend & legare Frontend–Backend”, fără să le asocieze explicit datelor. Am presupus această ordine; verific-o.

**De clarificat cu mentorul în prima săptămână:**

- [ ] Data și ora exactă de predare; modul de trimitere a repository-ului.
- [ ] Accesul la Figma și cât de fidel trebuie reprodus designul. Linkul nu a putut fi inspectat din acest mediu.
- [ ] Referirile la „rețete”, „grătare” și „grill” sunt resturi de redactare? Planul le interpretează ca vloguri.
- [ ] Cum se reprezintă media în varianta obligatorie? Uploadul video/imagine este explicit bonus, dar ultima cerință cere și informațiile despre imaginile asociate.
- [ ] Sunt cerute views funcționale sau sunt doar un exemplu de câmp în schema bazei de date?
- [ ] Cine poate da like și sunt permise like-uri la propriile postări? Propunerea este: un like per utilizator autentificat și postare.
- [ ] Este suficientă rularea locală? Documentul nu cere explicit hosting public al aplicației.

Instrucțiunile de predare din document sunt cerințe pentru tine: repository privat cu acces pentru mentor, commit-uri frecvente, apoi repository public și README la final. Ele nu reprezintă o cerere de a schimba acum setările contului sau de a publica aplicația.

## 2. Tehnologiile, pe scurt

| Tehnologie / concept | Rol în proiect | Cât ai nevoie să înveți acum |
| --- | --- | --- |
| HTML | Structura paginilor și a formularelor | Elemente semantice, linkuri, imagini, label, input, button |
| CSS | Aspectul și adaptarea la mobil | Box model, clase, Flexbox, Grid, media queries |
| JavaScript | Limbajul folosit în browser și în backend | Funcții, obiecte, array-uri, module, evenimente, promises, async/await |
| React | Interfața împărțită în componente reutilizabile | JSX, props, state, liste, formulare, efecte, partajarea autentificării |
| React Router | Navigarea între paginile React | Rute, link activ, redirecționare, pagină protejată |
| Node.js | Execută JavaScript în afara browserului | Pornirea unui script/server, module, variabile de mediu |
| npm și Vite | npm gestionează dependențele; Vite pornește și construiește frontendul | package.json, scripts, instalare și build |
| Express | Organizarea serverului HTTP și a endpointurilor | Routes, request/response, middleware, erori |
| HTTP, JSON, fetch | Comunicarea dintre interfață și server | Metode, body, query, statusuri, cereri asincrone |
| MongoDB | Păstrează utilizatorii, postările și voturile | Documente, colecții, id-uri, CRUD, filtrare |
| Mongoose | Definește modelele și validările datelor din Node.js | Schema, model, creare, căutare, actualizare |
| Hashing și autentificare | Verifică parolele și identitatea utilizatorului | Hash de parolă, JWT sau sesiune, cookie, autorizare |
| Compass și Postman | Inspectarea bazei de date și testarea API-ului | Verifici documentele și trimiți cereri fără frontend |
| Git și GitHub | Istoric, backup și colaborare cu mentorul | status, diff, add, commit, push, .gitignore |
| Figma și DevTools | Înțelegerea designului și depanarea | Dimensiuni, spațiere, Console, Network, simulare mobil |

React apare explicit în explicațiile probei, iar Node.js și MongoDB fac parte din setup. Express, Mongoose, Vite și React Router sunt alegeri recomandate pentru o implementare simplă; documentele nu impun explicit fiecare bibliotecă.

Pentru acest termen recomand JavaScript simplu, React + CSS, Node + Express și MongoDB + Mongoose. Folosește fetch pentru cereri și state/Context pentru autentificare. Păstrează aceeași convenție de module în backend. Învață alte instrumente doar dacă apare o nevoie concretă sau mentorul le folosește la workshop.

Fluxul de înțeles: **acțiune în React → cerere HTTP → rută Express → MongoDB → răspuns JSON → actualizarea interfeței**. Compass inspectează baza; Postman poate înlocui temporar clientul React când verifici serverul.

## 3. Cerințe obligatorii și dovezi că sunt gata

| Cerință din probă | Ce construiești | Verificare concretă |
| --- | --- | --- |
| Homepage responsive | Pagina de intrare conform designului | Se poate folosi pe desktop și mobil, fără scroll orizontal accidental |
| Header pe toate paginile | Logo, navigare, link activ, stare autentificat/vizitator | După login apar Profil/Logout; după logout apar Login/Register |
| Footer pe toate paginile | Contact și linkurile sociale ale Ligii | Linkurile sunt reale și secțiunea apare pe fiecare pagină |
| Register | Nume, telefon, email, parolă, confirmare | Succesul este vizibil; datele invalide și emailul duplicat sunt respinse |
| Login persistent | Login cu email/parolă, redirecționare la profil | Refresh-ul păstrează o autentificare încă validă; parola greșită produce eroare |
| Authorization | Protecție pe server, plus navigare protejată în interfață | O cerere directă fără autentificare nu poate crea postări sau accesa datele personale |
| Profile | Datele persoanei și doar postările sale | Două conturi văd colecții proprii diferite; desktop grid, mobil galerie conform mockului |
| Adăugare vlog | Modal cu nume, descriere și asocierea tag-urilor | Postarea este în MongoDB și reapare după refresh; autorul vine din autentificare |
| Listare și detalii | Feed și obținerea unei postări individuale | API-ul returnează textul și referințele imaginilor; o postare inexistentă produce 404 |
| Like/unlike | Număr și buton cu stare vizibilă | Un like per cont; unlike îl elimină; starea și numărul rezistă la refresh |
| Leaderboard | Primele 3 vloguri după like-uri | Ordinea vine din backend și se actualizează după voturi |
| Filters | Meniu, căutare tag-uri, selectare multiplă, eliminare filtre | Travel + Gaming afișează Travel, Gaming și ambele; fără filtre se afișează toate |
| GitHub și predare | Istoric util, acces mentor, README, publicare la final | Altă persoană poate rula proiectul urmând README-ul |

Endpointul de detalii este explicit cerut. Recomand și o pagină simplă de detalii, pentru a-l demonstra din interfață; forma exactă a paginii trebuie verificată în Figma.

**Bonusurile sunt în afara calendarului de bază:** resetare parolă, Google Sign-In, ștergere de către admin, editare/ștergere a propriilor postări, upload video/imagine și drag & drop. La timpul tău disponibil, un proiect complet și explicabil este prioritar. Dacă toate verificările sunt trecute înainte de final, editarea/ștergerea propriilor postări este o extensie firească.

## 4. Calendarul zilnic

Intervalele sunt estimări de lucru, nu garanții. În fiecare sesiune înveți conceptul necesar, faci un exercițiu mic, apoi îl aplici. Nu aștepta să termini un curs întreg înainte să construiești.

| Data | Timp orientativ | Înveți și lucrezi la | Rezultat verificabil |
| --- | --- | --- | --- |
| **16 nov.** | 60 min | Citești cerințele cu acest checklist; deschizi Figma; verifici accesul mentorului. HTML: card și formular. | Poți enumera paginile și obligațiile; un card HTML simplu scris de tine. |
| **17 nov.** | 90–120 min | JavaScript: const/let, funcții, obiecte, array-uri, condiții, map/filter. CSS: box model și Flexbox. | Din 3 obiecte-vlog obții titlurile și postările cu un tag ales. |
| **18 nov.** | Workshop | Frontend & GitHub, dacă se confirmă ordinea. Notezi ce face fiecare comandă și componentă. | Poți recrea o componentă simplă din workshop și explica un commit. |
| **19 nov.** | 90–120 min | JavaScript asincron: promises, async/await, try/catch, JSON, module. Noțiuni GET/POST. | Poți explica de ce o cerere are loading, success și error. |
| **20 nov.** | 90–120 min | React: JSX, props, useState, liste și evenimente. | VlogCard și listă cu date fictive; un buton modifică starea locală. |
| **21 nov.** | 120 min | React Router, layout comun, CSS responsive de bază. | Home, Feed, Login, Register, Profile au rute; navbar/footer sunt comune. |
| **22 nov.** | 90–120 min | Node/Express: server, rută JSON, middleware. Mongo/Mongoose: conectare și model. | Postman primește răspuns de la server; un document poate fi citit din MongoDB. |
| **23 nov.** | 120 min | Model User, validare, hashing și register. | Creezi cont din Postman; parola nu este stocată în clar; duplicatul este respins. |
| **24 nov.** | 120 min | Login, identificarea utilizatorului, persistență și middleware de autentificare. | Login valid/invalid și GET /me testate; cererea neautentificată este respinsă. |
| **25 nov.** | Workshop | Backend & conectare frontend–backend, dacă se confirmă ordinea. Adu API-ul și erorile tale. | Cel puțin o cerere React → Express → MongoDB merge și poți urmări răspunsul în Network. |
| **26 nov.** | 120 min | Integrezi register/login/logout, restaurarea autentificării și navbarul stateful. | Register → login → profil → refresh → logout funcționează din browser. |
| **27 nov.** | 120 min | Model Vlog, modal de creare, tag-uri asociate, profil cu postările proprii. | Un cont creează un vlog real; al doilea nu îl vede între postările sale. |
| **28 nov.** | 90–120 min | Feed din API, date autor, media convenită cu mentorul și detalii individuale. | Postările reale înlocuiesc datele fictive; detaliile sunt accesibile. |
| **29 nov.** | 120 min | Like/unlike pe server și integrare în React. | Două conturi votează aceeași postare; numărul și butonul rămân corecte după refresh. |
| **30 nov.** | 120 min | Tag-uri disponibile, căutare după nume, selecție multiplă și filtrare OR în API. | Setul Travel/Gaming produce exact rezultatele așteptate; filtrele se pot elimina. |
| **1 dec.** | 90–120 min | Leaderboard real și integrarea numărului de like-uri între pagini. | Topul este calculat din MongoDB; se actualizează când se schimbă voturile. |
| **2 dec.** | 90–120 min | Parcurgi toate cerințele; completezi fluxurile obligatorii lipsă. | Ținta: fiecare cerință obligatorie are o demonstrație funcțională. |
| **3 dec.** | 90–120 min | Testare cu două conturi, input invalid și cereri directe din Postman. | Corectezi accesul nepermis, inconsistențele și pierderile de stare. |
| **4 dec.** | 90–120 min | Compari cu Figma; verifici mobil, loading/error/empty și formularele. | Interfața este utilizabilă pe mobil și comunică erorile clar. |
| **5 dec.** | 90–120 min | README, .env.example și probă de instalare într-un director separat. | Proiectul pornește dintr-o copie curată folosind doar instrucțiunile scrise. |
| **6 dec.** | 90–120 min | Repeți prezentarea; refaci verificările după ultimele corecții; pregătești predarea. | Poți demonstra și explica aplicația; repository-ul este pregătit pentru publicare. |
| **7 dec.** | 30–60 min | Verificare scurtă, repository public conform cerinței, trimitere prin canalul confirmat. | Link verificat fără autentificare și predare făcută înainte de ora limită. |

**Repere:** pe 21 noiembrie ai interfața de bază; pe 24 ai autentificarea testabilă din Postman; pe 27 ai fluxul cont → profil → postare; pe 2 decembrie țintești completarea cerințelor; 3–6 decembrie rămân pentru verificare și recuperare.

## 5. Cum folosești cele 60–120 de minute

**Sesiune de 60 de minute:** 5 minute recapitulezi obiectivul, 15 înveți un concept, 30 scrii tu și încerci, 10 verifici și notezi. Dacă mai ai timp până la două ore, continuă cu integrarea și testele aceleiași funcționalități.

O funcționalitate este gata când o poți folosi, rezistă la refresh dacă trebuie să fie persistentă, gestionează o eroare relevantă și o poți explica. Un formular care doar arată bine este o etapă intermediară.

Exercițiile trebuie să fie foarte mici: filtrezi cinci obiecte pentru OR; schimbi aspectul unui buton prin state; trimiți o singură cerere; citești un document din MongoDB. Apoi aplici conceptul în proiect.

**Dacă rămâi în urmă:**

1. Oprești orice bonus și rafinare decorativă.
2. Păstrezi componente simple, fetch, CSS obișnuit și o singură metodă de autentificare.
3. După 20–30 de minute fără progres la aceeași problemă, notezi eroarea, requestul și ce ai încercat; ceri un indiciu mentorului.
4. Dacă pe 27 noiembrie nu merge crearea unei postări din browser, folosești sesiunile următoare și rezerva pentru a recupera acest flux înainte să adaugi funcții dependente de el.
5. Dacă pe 2 decembrie lipsesc cerințe, zilele de rezervă merg la ele. Raportezi onest în README ce ai terminat și ce lipsește.

Datele fictive ajută la învățare în prima parte. Pentru predare, conturile, postările, voturile, filtrele și topul trebuie să folosească date reale din backend.

## 6. Model de date și API orientativ

Aceasta este o hartă pentru înțelegere. Nu trebuie să o implementezi integral în prima zi; poți adapta numele împreună cu mentorul.

**User:** id, name, phone ca text, email normalizat și unic, passwordHash, createdAt. Confirmarea parolei este validată la înregistrare și nu se păstrează. Rolul este necesar dacă alegi bonusul de admin.

**Vlog:** id, title, description, authorId, tags ca listă de texte normalizate, imageUrl pentru o imagine locală sau o adresă convenită, eventual videoUrl în funcție de clarificarea cerinței, likedBy ca listă de id-uri de utilizatori, createdAt. O valoare media goală poate fi reprezentată consecvent prin null. Include și câmpurile pe care mentorul le confirmă ca obligatorii din mock.

Pentru dimensiunea probei, likedBy poate fi suficient: adaugi id-ul fără duplicate, îl elimini la unlike, iar numărul se calculează din lista salvată. Un câmp likeCount separat ar trebui sincronizat; evită complexitatea dacă nu ai nevoie de el. Backendul trebuie să folosească actualizări atomice pentru a evita voturile pierdute la cereri simultane. Trimite clientului likeCount și likedByMe, fără să expui inutil lista completă a votanților.

Tag-urile pot fi obținute din cele existente pe postări. În formularul de creare trebuie să existe o modalitate de asociere a tag-urilor, altfel filtrarea nu poate fi demonstrată pe postări noi. O colecție separată de tag-uri este o posibilitate, nu o obligație explicită.

| Metodă și cale propusă | Scop | Acces propus |
| --- | --- | --- |
| POST /api/auth/register | Înregistrare | Public |
| POST /api/auth/login | Autentificare | Public |
| POST /api/auth/logout | Încheierea autentificării în browser | Utilizator |
| GET /api/auth/me | Datele utilizatorului autentificat | Utilizator |
| GET /api/users/me/vlogs | Postările proprii | Utilizator |
| POST /api/vlogs | Creare vlog | Utilizator |
| GET /api/vlogs | Listare, opțional ?tags=travel,gaming | Public |
| GET /api/vlogs/:id | Datele unei postări, inclusiv media | Public |
| PUT /api/vlogs/:id/like | Asigură existența votului utilizatorului | Utilizator |
| DELETE /api/vlogs/:id/like | Elimină votul utilizatorului | Utilizator |
| GET /api/tags?search=tra | Tag-uri disponibile și căutare după nume | Public |
| GET /api/leaderboard | Primele 3 postări după voturi | Public |

Două cereri PUT identice de like de la același cont trebuie să lase un singur vot. Alegerea rutelor nu este impusă de probă; comportamentul contează.

**OR:** pentru Travel și Gaming, cauți postări care au cel puțin unul dintre tag-uri. În MongoDB, operatorul $in aplicat câmpului-array este potrivit. Când selecția este goală, omiți filtrul. Normalizează consecvent literele și spațiile. Pentru clasament, calculezi numărul de voturi și sortezi descrescător; poți folosi data drept criteriu secundar pentru egalități.

**Structură simplă:** client/src cu pages, components și codul cererilor; server/src cu routes, models, middleware și funcțiile care procesează cererile. Extrage fișiere suplimentare când ajută citirea. Păstrează separat configurația și datele sensibile.

## 7. Autentificare și validare

Autentificarea răspunde la „cine ești?”, autorizarea la „ce ai voie să faci?”. React poate ascunde butoane sau redirecționa, dar serverul trebuie să refuze cererile nepermise.

Urmează metoda explicată la workshop dacă o înțelegi și îndeplinește cerința. O alegere posibilă este JWT într-un cookie HttpOnly, cu expirare, verificare pe backend, restaurarea utilizatorului prin /me și ștergerea cookie-ului la logout. JWT este formatul tokenului, iar cookie este mecanismul de stocare și trimitere; nu sunt două concepte echivalente. Pentru un cookie trimis automat, configurează SameSite și protecția cererilor care modifică date; Secure se folosește cu HTTPS. Cere mentorului verificarea acestei configurații.

Parolele se păstrează ca hash cu o bibliotecă potrivită, de exemplu Argon2id. Nu scrii algoritmul singur. Nu salvezi parole în localStorage, cookie sau răspunsuri API și nu trimiți passwordHash către client.

Validezi datele pe frontend pentru experiența utilizatorului și pe backend pentru corectitudine. Emailul duplicat trebuie blocat și prin unicitatea în baza de date. Autorul unei postări și identitatea votantului se iau din autentificarea verificată, nu dintr-un id ales de client.

Statusuri de înțeles: 200 succes, 201 creat, 400 date invalide, 401 autentificare absentă/invalidă, 403 permisiuni insuficiente, 404 resursă absentă, 409 conflict precum email duplicat. Nu returna succes pentru o eroare.

## 8. Verificarea finală

Pregătește două conturi fictive, A și B, și minimum patru postări: Travel, Gaming, Travel+Gaming și alt tag. Folosește date fictive de contact pentru demonstrație.

- [ ] A se înregistrează; parola nu este vizibilă în clar în Compass.
- [ ] Email duplicat, confirmare greșită și parolă greșită produc mesaje utile.
- [ ] Loginul duce la profil; refresh-ul păstrează autentificarea validă.
- [ ] Logoutul schimbă navbarul și accesul la profil; autentificarea expirată este tratată corect.
- [ ] A creează o postare și o vede în profil și în feed după refresh.
- [ ] B vede în profil doar postările sale.
- [ ] O cerere directă fără autentificare nu poate crea vloguri, vota sau citi profilul privat.
- [ ] Un id de autor fals trimis de client nu îi permite lui B să posteze în numele lui A.
- [ ] Like repetat nu dublează votul; unlike repetat nu produce număr negativ.
- [ ] Voturile a două conturi se păstrează; butonul reflectă votul contului curent după refresh.
- [ ] Leaderboardul folosește numerele reale de voturi și ordinea corectă.
- [ ] Filtrul Travel+Gaming întoarce primele trei postări din setul de test și o exclude pe cea cu alt tag.
- [ ] Căutarea tag-urilor, eliminarea unui tag și ștergerea tuturor filtrelor funcționează.
- [ ] Detaliile includ textul și referința imaginii; id-ul inexistent produce 404.
- [ ] Sunt tratate lipsa postărilor, lipsa rezultatelor, încărcarea și indisponibilitatea serverului.
- [ ] La aproximativ 360, 768 și 1280 px formularele, meniul și modalul rămân utilizabile.
- [ ] Modalul poate fi închis; formularele au label-uri, erori lizibile și pot fi folosite din tastatură.
- [ ] Nu apar erori neașteptate în Console; cererile importante sunt verificate în Network.
- [ ] Buildul frontendului reușește și instalarea curată urmează README-ul.

Salvează cererile într-o colecție Postman, cu variabilă pentru adresa API-ului. Poți adăuga verificări simple pentru statusuri și câmpuri obligatorii. Testele automate suplimentare sunt utile dacă îți rămâne timp; nu introduce un framework nou la final în detrimentul verificărilor de mai sus.

## 9. Git, Ubuntu și predare

Învață comenzile pe măsură ce le folosești: pwd, ls, cd, citirea unei căi și oprirea unui proces cu Ctrl+C. Verifici versiunile cu node --version, npm --version și git --version. systemctl status mongod te ajută să verifici serviciul bazei de date. DevTools și mesajele din terminal sunt primele surse de diagnostic. Nu rula npm cu sudo ca soluție generică și nu reinstala totul pentru orice eroare.

Pune de la început în .gitignore node_modules și fișierele .env cu secrete. Include package-lock.json și un .env.example cu valori exemplu. După un pas coerent: git status, git diff, git add pe fișierele dorite, git commit cu mesaj explicativ și git push. Nu ai nevoie de un workflow complicat de ramuri pentru acest proiect individual.

README-ul final trebuie să includă:

- Descrierea aplicației și tehnologiile folosite.
- Versiunile testate și condițiile necesare.
- Instalarea separată a dependențelor pentru client/server, după structura aleasă.
- Variabilele de mediu, pornirea MongoDB, comenzile exacte de pornire și adresele locale.
- Cum creezi date fictive sau conturi de demonstrație, dacă este cazul.
- Lista cerințelor completate și a bonusurilor, explicarea abordării în cod și limitările rămase.
- Cum verifici funcționalitățile, eventual colecția Postman și câteva capturi.
- Ce ai învățat și resursele/elementele externe folosite.

Înainte de publicare verifici și istoricul Git pentru secrete. Un secret ajuns în istoric trebuie schimbat; ștergerea fișierului curent nu îl elimină din commit-urile vechi. Faci proba de rulare dintr-o copie nouă, cu propriul .env, fără să te bazezi pe node_modules deja existent.

Pe 6 decembrie pregătești prezentarea: problema, demonstrația, un flux complet prin cod, o dificultate rezolvată și ce ai învățat. Pe 7 faci repository-ul public conform cerinței, verifici linkul fără autentificare și îl trimiți prin canalul confirmat. Nu planifica predarea pentru ultimele minute.

## 10. Învățare cu ajutor limitat de la AI

Pentru fiecare pas: scrii în română ce ar trebui să facă funcția, încerci singur, citești documentația relevantă, apoi ceri un indiciu dacă ai nevoie. Înainte să păstrezi o soluție, explici fiecare parte și modifici singur un comportament mic.

Cereri utile:

- „Explică-mi props și state folosind un card de vlog; apoi dă-mi un exercițiu fără soluție.”
- „Am această eroare și am încercat aceste lucruri. Dă-mi un singur indiciu.”
- „Verifică funcția scrisă de mine și explică problema, fără să o rescrii integral.”
- „Pune-mi cinci întrebări ca să verifici dacă înțeleg loginul meu.”

Ține o notiță scurtă pe sesiune: ce am construit, ce înțeleg, ce eroare am rezolvat și ce urmează. Dacă nu poți explica un fragment, rezervă timp să îl înțelegi înainte să construiești peste el.

## 11. Resurse oficiale — citești doar ce îți trebuie în etapa curentă

- [MDN: învățarea dezvoltării web](https://developer.mozilla.org/en-US/docs/Learn_web_development) — HTML, CSS, JavaScript și noțiuni de web.
- [React: Quick Start](https://react.dev/learn) și [gestionarea state-ului](https://react.dev/learn/managing-state) — componente, date, evenimente și formulare.
- [Vite: Getting Started](https://vite.dev/guide/) — pornirea frontendului și build; verifică cerința Node a versiunii alese înainte de instalare.
- [React Router: routing declarativ](https://reactrouter.com/start/declarative/routing) — paginile aplicației.
- [Node.js: introducere](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) — JavaScript pe server.
- [Express: rute de bază](https://expressjs.com/en/starter/basic-routing.html) — endpointuri.
- [Mongoose: scheme](https://mongoosejs.com/docs/guide.html) — modelele datelor.
- [MongoDB: operatorul $in](https://www.mongodb.com/docs/manual/reference/operator/query/in/) — filtrarea OR pe tag-uri.
- [MDN: cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies), [OWASP: sesiuni](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) și [OWASP: păstrarea parolelor](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — citești secțiunile necesare împreună cu mentorul.
- [Postman: teste pentru răspunsuri API](https://learning.postman.com/docs/writing-scripts/test-scripts/) — cereri și verificări repetabile.
- [Mockul Figma din probă](https://www.figma.com/design/APNifRc2bVpimKygt2rVX4/Proba-2026?node-id=0-1) — inspectează-l direct în browser.

Resursele generale explică tehnologiile. Documentul probei și clarificările mentorului stabilesc cerințele concursului.
