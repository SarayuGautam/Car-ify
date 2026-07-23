# Car-ify : React Learning Project

Car-ify is a full-stack car rental demo project site. Students can browse cars, book them in the browser, register or log in, and add new cars through a protected API.

Frontend uses React. Backend uses Express, MongoDB, and JWT.

---

## File Structure

```
frontend/
  src/
    main.jsx                 Entry point: BrowserRouter + AuthProvider
    App.jsx                  Routes, car list state, booking state
    index.css                Tailwind theme
    api/
      carApi.js              Car HTTP calls (cookie credentials)
      authApi.js             Login, register, logout, me
    context/
      AuthContext.jsx        Shared auth state (user, login, logout)
    components/
      Layout.jsx             Header + Outlet
      CarHeader.jsx          Navigation, login or logout UI
      CarGrid.jsx            List of CarCard
      CarCard.jsx            One car card + booking modal
      CarButton.jsx          Reusable button
      BookingModal.jsx       Date range booking UI
    pages/
      Home.jsx               Browse cars
      Admin.jsx              Admin list + Add Car entry
      AddCarPage.jsx         Protected add-car form
      MyBookings.jsx         Client-side bookings list
      Login.jsx              Login form
      Signup.jsx             Signup form
  vite.config.js             Dev proxy for /cars and /auth

backend/
  app.js                     Express app entry
  config/db.js               MongoDB connection
  routes/
    carRoutes.js             /cars routes
    authRoutes.js            /auth routes
  controllers/               Request handling
  models/                    Business logic around data
  data/                      Mongoose schemas + seed data
  middlewares/auth.js        JWT check for protected routes
  validators/carValidator.js Input validation for add car
  utils/auth.js              JWT create and verify
  seed.js                    Seed sample cars
```

---

## Running the Project

You need Node.js and MongoDB (local or Atlas).

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env: set MONGODB_URI and JWT_SECRET
npm install
npm run seed
npm run dev
```

Backend runs on `http://localhost:3001`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and proxies `/cars` and `/auth` to the backend.

### 3. Try the app

1. Open the site and browse cars.
2. Sign up with name, email, and password (min 8 characters).
3. Go to Admin, click Add Car, and create a car.
4. Book a car from Home.

---

## React Concepts

---

### 1. Component 

Component euta reusable UI piece ho.

React ma pratyek component euta JavaScript function ho, jasle JSX return garcha.

Components le UI lai sano, independent parts ma baandcha.

**Yas project ka examples:**

- `CarCard` : euta car dekhaucha
- `CarHeader` : navigation bar
- `BookingModal` : booking dialog
- `Layout` : sabai page lai wrap garcha

```jsx
export default function CarCard({ car, addBooking }) {
  // JSX return garcha
}
```

---

### 2. JSX (JavaScript XML)

JSX HTML jastai dekhincha, tara JavaScript nai ho. Vite le JSX lai normal JavaScript ma compile garcha.

**HTML sanga farak:**

- `className` use huncha, `class` hoina
- `onClick` use huncha, `onclick` hoina
- JavaScript expression `{}` bhitra lekhinchha
- Self-closing tags banauna milcha: `<img />`, `<input />`

---

### 3. Props (Parent bata child ma data pathaune)

Props component lai pathaune arguments hun. Props read-only hunchan. Child le props change garna mildaina.

**Yo project ma data flow:**

```
App.jsx
  |  cars, addBooking, bookings, onAdd
  v
Layout (Outlet matra)
  |
  +-- Home -> CarGrid -> CarCard -> BookingModal
  +-- Admin -> CarGrid
  +-- AddCarPage
  +-- MyBookings
```

```jsx
// Parent le props pass garcha
<CarCard key={car._id} car={car} addBooking={addBooking} />

// Child le receive garcha
export default function CarCard({ car, addBooking }) {
  const { name, type, price } = car
}
```

---

### 4. useState (Component ko memory)

`useState` le component ma state rakhna dincha. State change bhayo bhane React le feri component lai render garcha.

| File | State | Kaam |
| --- | --- | --- |
| `App.jsx` | `cars`, `bookings`, `isLoading`, `errors` | Car list, booking list, loading/error |
| `CarCard.jsx` | `isModalOpen` | Modal open/close |
| `BookingModal.jsx` | `start`, `end` | Booking dates |
| `AddCarPage.jsx` | `carInfo`, `error` | Form fields |
| `Login.jsx` / `Signup.jsx` | `form`, `error` | Auth form |
| `AuthContext.jsx` | `user` | Logged-in user |

```jsx
const [isModalOpen, setIsModalOpen] = useState(false)
```

---

### 5. useEffect (Side effects)

`useEffect` render pachi chalne code ko lagi ho: API call, DOM manipulation, timer, localStorage.

| Dependency | Behavior |
| --- | --- |
| `[]` | Mount huda ek choti |
| `[value]` | `value` change huda |
| no array | Almost every render (avoid) |

```jsx
// App.jsx: mount huda cars load
useEffect(() => {
  async function loadCars() {
    const response = await getCars()
    setCars(response.data)
  }
  loadCars()
}, [])
```

```jsx
// App.jsx: available cars change huda title update
useEffect(() => {
  document.title = `Car-ify | ${availableCars} cars available`
}, [availableCars])
```

**Cleanup example:**

```jsx
useEffect(() => {
  window.addEventListener('resize', handleResize)
  return () => {
    window.removeEventListener('resize', handleResize)
  }
}, [])
```

**useState vs useEffect:**

| | useState | useEffect |
| --- | --- | --- |
| Purpose | Value remember garne | Render pachi extra kaam garne |
| Re-render? | `setState` le re-render garcha | Afai re-render gardaina (renders only if setState is called inside it) |
| Use | forms, lists, toggles | API, DOM, listeners |

---

### 6. Event Handling

React ma event names camelCase ma lekhincha: `onClick`, `onChange`, `onSubmit`.

Handler ma function pass garnu parcha.

```jsx
<form onSubmit={handleFormSubmit}>
  <input onChange={handleCarInput} />
  <button onClick={() => navigate('/login')}>Log in</button>
</form>
```

---

### 7. Conditional Rendering

Condition anusar UI dekhaune ya lukaaune kam { } bhitra **&&** / **||** lekhera garincha.

```jsx
{available && addBooking && <span onClick={openModal}>Book Now</span>}

{available ? 'Available' : 'Rented'}

{user ? <button onClick={logout}>Log out</button> : <button>Log in</button>}
```

---

### 8. Lists and Keys

Array dekhauna `.map()` use garchhau. Pratyek item ma unique `key` chahinchha.

```jsx
{cars.map((car) => (
  <CarCard key={car._id ?? car.id} car={car} addBooking={addBooking} />
))}
```

---

### 9. Lifting State Up

Dherai components lai eutai state chahiyo bhane, tyo state common parent ma rakhinchha.

`cars` ra `bookings` ko state `App.jsx` ma cha, kinaki Home, Admin, AddCarPage, ra MyBookings sabailai tyo states chahinchha.

```
App.jsx (state yahi cha)
  |
  +-- Home / CarGrid / CarCard
  +-- AddCarPage
  +-- MyBookings
  +-- Admin
```

---

### 10. Data Flows Down, Events Flow Up (IMPORTANT)

Parent le data props bata tala pathaucha. 

Child le callback call garera event mathi pathaucha.

Example: `BookingModal` le `onBooking` call garcha (i.e event is being sent up), `App` le `bookings` update garcha (i.e ani props bata bookings data BookingModal ma pathaucha).

This shows Event Up - Data Down. 

---

### 11. Prop Drilling

Prop drilling bhaneko: data lai dherai intermediate components bata pass garnu, jasko aafnai kaam ma tyo data chahindaina.

```
App -> Home -> CarGrid -> CarCard -> BookingModal
```

Props drilling pattern is clear for understanding and building systems. Tara components tree deep bhayo bhane data noise badhcha.

---

### 12. Context API (Shared state, prop drilling kam garna)

Context le - given value lai - tree ko beech ka components ma napathai (skip garera) - seedhai consumer component samma puryaucha.

Yo project ma auth ko lagi Context use gariyeko cha.

```jsx
// main.jsx
<AuthProvider>
  <App />
</AuthProvider>

// kunai pani child ma
const { user, login, logout } = useAuth()
```

`CarHeader`, `Login`, `Signup`, `Admin`, ra `AddCarPage` le auth state - props pass gare bina nai - context through use garchan.

**Kahile Context use Garne?** Prop 2-3 level samma deep ho bhane props nai thik. Dherai thau ma same data chahiyo (user/token jasto) bhane Context better.

---

### 13. React Router

React Router le full page reload bina URL anusar component change garcha.

```jsx
// main.jsx
<BrowserRouter>
  <AuthProvider>
    <App />
  </AuthProvider>
</BrowserRouter>
```

```jsx
// App.jsx
<Routes>
  <Route element={<Layout />}>
    <Route index element={<Home ... />} />
    <Route path="add-car" element={<AddCarPage onAdd={addCar} />} />
    <Route path="login" element={<Login />} />
  </Route>
</Routes>
```

- `Link` : click garera navigate garna milcha
- `useNavigate()` : function bhitra navigate garna milcha
- `Navigate` : condition anusar redirect garna milcha (protected page)

---

### 14. Layout Route with Outlet

Layout ra Outlet - Single Navigation Bar, different Screens type of UI Ko lagi use hunchan.

This is also called Layout based architecture in React.

`Layout` ma common UI (header) huncha. `<Outlet />` ma current page bascha.

```jsx
export default function Layout() {
  return (
    <div>
      <CarHeader />
      <Outlet />
    </div>
  )
}
```

---

### 15. API Integration (axios)

Frontend le backend lai HTTP request pathaucha. Yo project ma tyo kam ko lagi `axios` library use gariyeko cha.

```jsx
// frontend/src/api/carApi.js
import axios from 'axios'

const api = axios.create({
  baseURL: '/cars',
  withCredentials: true,
})

export const getCars = () => api.get('/')
export const addNewCar = (newCar) => api.post('/', newCar)
```

**axios ramro kina?**

- JSON lai auto parse garcha
- error handling clear cha
- `withCredentials: true` le cookie request sanga pathaucha
- timeout ra browser support cha

API integration bhaneko React app le backend server sanga data linu/pathaaunu ho.

---

### 16. useEffect for Data Fetching

Component mount huda - server bata data lina `useEffect` + `async/await` use garincha.

```jsx
useEffect(() => {
  async function loadCars() {
    try {
      const response = await getCars()
      setCars(response.data)
    } catch (error) {
      setErrors((prev) => [...prev, error])
    } finally {
      setIsLoading(false)
    }
  }
  loadCars()
}, [])
```

**Yaad rakha:** `useEffect` ma sidhai async rakhna mildaina. Bhitra async function banayera ani call garchhau.

---

### 17. Async/Await

Async code lai almost sequential (synchronous) code jasari lekhna milcha. Tesko lagi async/await use huncha.

```jsx
async function addCar(car) {
  try {
    const response = await addNewCar(car)
    setCars((prev) => [...prev, response.data])
  } catch (error) {
    setErrors((prev) => [...prev, error])
  }
}
```

`.then()` chain bhanda `async/await` padhna sajilo huncha.

---

### 18. Loading and Error States

User lai - currently site ma k bhairaheko cha bhanera feedback dina - loading ra error state chahinchha.

```jsx
{isLoading && <p>Loading cars...</p>}

{errors.length > 0 && (
  <div>
    <p>Could not load cars:</p>
    <ul>{errors.map((err, i) => <li key={i}>{err.message}</li>)}</ul>
  </div>
)}
```

---

### 19. Service Layer Pattern

API call component bhitra narakhera `src/api/` ma rakhchau. Yesle garda:

- UI component clean huncha
- same API dherai thau bata call garna milcha
- base URL / headers ek thau ma change garda huncha

Yo project ma:

- `carApi.js` :  cars
- `authApi.js` : login/register

---

### 20. Cookies for Auth (localStorage / interceptor chahidaina)

Yo project ma JWT `httpOnly` cookie ma bascha.

**Kina cookie?**

- Browser le cookie aafai request sanga pathaucha
- Frontend le `Authorization` header banairahanu pardaina
- Axios interceptor pani chahidaina
- `httpOnly` cookie JavaScript bata padhna mildaina, so XSS bata token chornu gahro huncha

**localStorage sanga farak:**

| | localStorage + Bearer header | httpOnly cookie |
| --- | --- | --- |
| Token kaha bascha | Browser storage (JS le padhna milcha) | Cookie (JS le padhna mildaina) |
| Protected request | Header ma token thapnu parchha | Browser le cookie auto pathaucha |
| Interceptor | Dherai choti chahinchha | Chahidaina |
| Setup | Frontend ma jhanjhat | Backend le cookie set/clear garcha |

```jsx
// frontend/src/api/carApi.js ra authApi.js
const api = axios.create({
  baseURL: '/cars', // athawa '/auth'
  withCredentials: true,
})
```

`withCredentials: true` le browser lai bhancha: "yo request ma cookie pani pathau."

**Nepali:** Cookie use garda token frontend storage ma rakhnu pardaina. Browser le cookie manage garcha. Tesaile interceptor unnecessary huncha.

---

### 21. Auth on the Frontend

Auth flow:

1. User le signup/login garcha
2. Backend le JWT cookie set garcha, ra user info JSON ma pathaucha
3. `AuthContext` le user state rakhcha (name, email) - token hoina
4. Page refresh huda `GET /auth/me` le cookie check garera user feri load garcha
5. Logout le cookie clear garcha ra user state null banaucha

```jsx
// AuthContext.jsx
useEffect(() => {
  async function loadUser() {
    try {
      const response = await getMe()
      setUser(response.data.data)
    } catch {
      setUser(null)
    }
  }
  loadUser()
}, [])

async function login(credentials) {
  const response = await loginUser(credentials)
  setUser(response.data.data)
}
```

Protected page example:

```jsx
// AddCarPage.jsx
if (isAuthLoading) return <p>Checking login...</p>
if (!user) return <Navigate to="/login" replace />
```

**Nepali:** Login nabhai Add Car page kholyo bhane login page ma pathaauchha. Yo frontend guard ho, UX ko lagi. Asli security backend middleware le garcha, kinaki cookie server ma verify huncha.

---

## Backend Concepts

---

### 22. Express Server

Express Node.js ko web framework ho. Yesle server banayera routes define garna sajilo banaucha.

```js
// backend/app.js
const app = express()

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)
app.use('/cars', carRouter)
app.listen(PORT)
```

**Nepali:** Express le HTTP request lincha, route anusar controller call garcha, ani response pathaucha. `cookieParser` le request bata cookie padhna dincha. `credentials: true` le cookie cross-origin setup ma pani chalne banaucha.

---

### 23. REST API Endpoints

| Method | Path | Auth? | Kaam |
| --- | --- | --- | --- |
| GET | `/cars` | No | Sabai cars |
| POST | `/cars` | Yes (cookie) | Naya car |
| PUT | `/cars/:id` | Yes (cookie) | Update car |
| DELETE | `/cars/:id` | Yes (cookie) | Delete car |
| POST | `/auth/register` | No | Signup + cookie set |
| POST | `/auth/login` | No | Login + cookie set |
| POST | `/auth/logout` | No | Cookie clear |
| GET | `/auth/me` | Cookie | Current user |

REST ma resource (`cars`, `auth`) ra HTTP method le action bujhauchha.

**Nepali:** GET le data lincha, POST le naya banaucha, PUT le update garcha, DELETE le hataucha. Auth routes le session (cookie) manage garcha.

---

### 24. MVC Pattern (Model, View, Controller)

Backend code role anusar chhuttiyeko cha:

| Layer | Folder | Responsibility |
| --- | --- | --- |
| Route | `routes/` | URL, middleware, controller jodne |
| Controller | `controllers/` | Request/response handle |
| Model | `models/` + `data/` | Database logic / schema |
| View | React frontend | UI |

```
Request -> Route -> Middleware -> Controller -> Model -> MongoDB
                                 |
                                 v
                              Response (+ cookie set/clear huna sakcha)
```

**Nepali:** MVC le code chhutyaucha. Route le path hercha, controller le flow hercha, model le database hercha. Pachi feature thapda kun file chalaune bhanera sajilo thaha huncha.

---

### 25. MongoDB and Mongoose

MongoDB NoSQL database ho. Data document (JSON jastai) rup ma store huncha.

Mongoose le schema, validation, ra query helper dincha.

```js
// backend/data/car.js
const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: Number, required: true },
  available: { type: Boolean, required: true },
  range: String,
  imageUrl: String,
})
```

```js
// backend/config/db.js
await mongoose.connect(process.env.MONGODB_URI)
```

**Nepali:** Schema le document ko shape fix garcha. `required`, `trim`, `unique` jasta rules Mongoose le enforce garcha. Galat data database ma jana bata jachauchha.

---

### 26. Environment Variables (`.env`)

Secret ra config code bhitra hardcode gardainau.

```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27017/carify
JWT_SECRET=replace_with_a_long_random_string
```

- `.env` git ma janna (`.gitignore` le block garcha)
- `.env.example` student lai template ho (secret bina)

```js
import dotenv from 'dotenv'
dotenv.config()
const PORT = process.env.PORT || 3001
```

**Nepali:** Database URL ra JWT secret alag-alag machine ma farak huna sakcha. `.env` le tyo local config rakhcha, code clean rahcha.

---

### 27. Middleware

Middleware request ra response ko bich ma chalne function ho.

```js
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use('/cars', carRouter)
```

Auth middleware cookie bata token padhcha:

```js
// backend/middlewares/auth.js
export function authenticationMiddleware(req, res, next) {
  const token = req.cookies?.token
  if (!token) {
    return res.status(401).json({ error: 'You are not authenticated' })
  }
  req.user = verifyToken(token)
  next()
}
```

- `next()` call bhayo bhane agadi badcha
- error response diyiyo bhane chain rokkincha

**Nepali:** Middleware checkpoint jastai ho. Cookie ma valid token cha bhane request agadi badcha. Chaina bhane `401` pathaucha.

---

### 28. JWT Authentication with Cookies

JWT (JSON Web Token) login pachi server le banane signed string ho.

Yo project ko flow:

1. User login/register garcha
2. Server le JWT banayera `httpOnly` cookie ma set garcha
3. Browser le pachi ko request ma cookie auto pathaucha
4. Middleware le cookie ko token verify garcha
5. Logout ma server le cookie clear garcha

```js
// backend/utils/auth.js
res.cookie('token', token, {
  httpOnly: true,
  sameSite: 'lax',
  maxAge: 30 * 24 * 60 * 60 * 1000,
  path: '/',
})
```

```js
jwt.sign({ _id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, {
  expiresIn: '30d',
})
```

**Nepali:** Password har request ma pathaaunu pardaina. Ek choti login pachi cookie bascha. Frontend le token haatle header ma thapnu pani pardaina.

---

### 29. Password Hashing (bcrypt)

Password plain text ma database ma rakhnu hunna.

```js
// user save hunu aghi
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})
```

Login ma compare:

```js
const isValid = await bcrypt.compare(password, registeredUser.password)
```

**Nepali:** Hash euta one-way transform ho. Database leak bhaye pani original password seedhai dekhidaina. Login garda plain password ra hash compare garchhau, hash reverse gardainau.

---

### 30. Input Validation (express-validator)

Client lai trust gardainau. Server ma pani validate garchhau.

```js
body('name').notEmpty().isString().trim()
body('price').isInt({ min: 100000 })
body('available').isBoolean()
```

Invalid bhayo bhane `400` with clear error message.

**Nepali:** Frontend validation UX ko lagi ho (form empty nabhana). Backend validation security ko lagi ho (Postman/curl bata aako galat data pani rokcha).

---

### 31. CORS and Vite Proxy

Browser le different origin (port) ma request block garna sakcha.

Backend:

```js
app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  }),
)
```

Dev ma Vite proxy:

```js
// frontend/vite.config.js
server: {
  proxy: {
    '/cars': 'http://localhost:3001',
    '/auth': 'http://localhost:3001',
  },
}
```

Frontend le `/cars` ra `/auth` call garcha. Vite le tyo request backend ma forward garcha.

**Cookie note:** Proxy use garda browser lai frontend ra API eutai origin jasto feel huncha, cookie set/send garna sajilo huncha. Direct backend URL call garda `withCredentials` + CORS credentials duitai milnu parchha.

**Nepali:** Proxy le development ma CORS jhanjhat kam garcha. Frontend short path use garcha. Cookie auth ma proxy especially useful huncha.

---

### 32. Client-side vs server-side (yo project ma)

| Feature | Kaha bascha |
| --- | --- |
| Browse cars | Server (MongoDB) |
| Add car | Server (cookie protected) |
| Login / Signup / Logout | Server (JWT cookie) |
| Current user (`/auth/me`) | Server (cookie check) |
| Book / Cancel booking | Client React state only |

Booking ahile frontend memory ma cha. Refresh garepachi booking list reset huncha. Yo intentional teaching boundary ho: pahila auth + car CRUD, pachi booking persistence.

**Nepali:** Server-side data refresh pachi pani bascha. Client-side state page reload sangai haraucha. Students lai yo farak bujhnu important cha.

---

## Key Takeaways

1. **React = components + state + props.** Data tala jancha, events mathi aauchan.
2. **useEffect side effects ko lagi.** API call render pachi garne.
3. **Service layer** le API logic component bata chhutyaucha.
4. **Context** shared auth state (user) ko lagi useful cha.
5. **JWT cookie** le login session rakhcha. Interceptor / localStorage token chahidaina.
6. **`withCredentials: true`** le browser lai cookie pathaauna bhancha.
7. **Express routes** le REST API expose garcha.
8. **MVC** le backend code padhne ra badalne sajilo banaucha.
9. **MongoDB + Mongoose** le data persist garcha.
10. **Middleware** le cookie ko token verify garcha.
11. **bcrypt** le password hash garcha.
12. **Validation** server ma pani garne.
13. **Frontend guard** UX ho. **Backend middleware** real security ho.

---

Happy coding.
