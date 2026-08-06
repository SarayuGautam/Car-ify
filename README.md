# Car-ify : React Learning Project

Car-ify is a full-stack car rental demo project site. Students can browse cars, book them in the browser, register or log in, and add new cars through a protected API. Features include AI-powered car recommendations, persistent bookings, and admin management.

Frontend uses React. Backend uses Express, MongoDB, and JWT.

---

## File Structure

```
frontend/
  src/
    main.jsx                 Entry point: BrowserRouter + AuthProvider
    App.jsx                  Routes, car list state, booking state, auth state
    index.css                Tailwind theme
    api/
      carApi.js              Car HTTP calls (cookie credentials)
      authApi.js             Login, register, logout, me
      bookingApi.js          Booking HTTP calls (cookie credentials)
      aiApi.js               AI recommendation HTTP calls
    context/
      AuthContext.jsx        Shared auth state (user, login, logout)
    components/
      Layout.jsx             Header + Outlet
      CarHeader.jsx          Navigation, login or logout UI
      CarGrid.jsx            List of CarCard
      CarCard.jsx            One car card + booking modal
      CarButton.jsx          Reusable button
      BookingModal.jsx       Date range booking UI
      ProtectedRoutes.jsx    Route protection (auth + admin)
    pages/
      Home.jsx               Browse cars
      Admin.jsx              Admin list + Add Car entry
      AddCarPage.jsx         Protected add-car form
      MyBookings.jsx         Server-persisted bookings list
      AIRecommendPage.jsx    AI-powered car recommendations
      Login.jsx              Login form
      Signup.jsx             Signup form
  vite.config.js             Dev proxy for /cars, /auth, /bookings, /ai

backend/
  app.js                     Express app entry
  config/db.js               MongoDB connection
  routes/
    carRoutes.js             /cars routes
    authRoutes.js            /auth routes
    bookingRoutes.js         /bookings routes
    aiRoutes.js              /ai routes
  controllers/               Request handling
  models/                    Business logic around data
  data/                      Mongoose schemas + seed data
  middlewares/auth.js        JWT check for protected routes + admin check
  validators/
    carValidator.js          Input validation for add car
    bookingValidator.js      Input validation for bookings
    aiValidator.js           Input validation for AI recommendations
  utils/auth.js              JWT create and verify
  services/
    geminiAPI.js             Google Gemini AI integration
    groqAPI.js               Groq AI integration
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

Cookie use garda token frontend storage ma rakhnu pardaina. Browser le cookie manage garcha. Tesaile interceptor unnecessary huncha.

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

Login nabhai Add Car page kholyo bhane login page ma pathaauchha. Yo frontend guard ho, UX ko lagi. Asli security backend middleware le garcha, kinaki cookie server ma verify huncha.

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

Express le HTTP request lincha, route anusar controller call garcha, ani response pathaucha. `cookieParser` le request bata cookie padhna dincha. `credentials: true` le cookie cross-origin setup ma pani chalne banaucha.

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

GET le data lincha, POST le naya banaucha, PUT le update garcha, DELETE le hataucha. Auth routes le session (cookie) manage garcha.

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

MVC le code chhutyaucha. Route le path hercha, controller le flow hercha, model le database hercha. Pachi feature thapda kun file chalaune bhanera sajilo gari thaha huncha.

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

Schema le document ko shape fix garcha. `required`, `trim`, `unique` jasta rules Mongoose le enforce garcha. Galat data database ma jana bata rokcha.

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

Database URL ra JWT secret alag-alag machine ma farak huna sakcha. `.env` le tyo local config rakhcha, code clean rahcha.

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

Middleware checkpoint jastai ho. Cookie ma valid token cha bhane request agadi badcha. Chaina bhane `401` pathaucha.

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

Password har request ma pathaaunu pardaina. Ek choti login pachi cookie  ma token bascha. Tei token backend le check garcha.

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

Hash euta one-way transform ho. Database leak bhaye pani original password seedhai dekhidaina. Login garda plain password ra hash compare garchhau.

---

### 30. Input Validation (express-validator)

Client lai trust gardainau. Server ma pani ek level ko validate garchhau.

```js
body('name').notEmpty().isString().trim()
body('price').isInt({ min: 100000 })
body('available').isBoolean()
```

Invalid bhayo bhane `400` with clear error message.

Frontend validation UX ko lagi ho (form empty nahos vanera). Backend validation security ko lagi ho (Postman/curl bata aako galat data pani rokcha).

---

### 31. CORS and Vite Proxy

Browser le different origin (port) ma request block garna sakcha. That's why we use cors() and Vite Proxy.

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

Proxy le development ma CORS jhanjhat kam garcha. Frontend short path use garcha. Cookie auth ma proxy especially useful huncha.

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

Server-side data refresh pachi pani bascha. Client-side state page reload sangai haraucha.

---

### 33. React DOM Rendering (createRoot + StrictMode)

React component lai browser ko actual DOM ma inject garni kaam `createRoot` le garcha. Yo project ko entry point ma `main.jsx` ma `createRoot()` call lagincha, jahan `BrowserRouter` ra `AuthProvider` wrap gariyeko cha.

`StrictMode` React ko development-mode only wrapper ho. Production ma effect hundaina, tara development ma component lai **double-invoke** garcha - matlab mount, unmount, feri mount. Yasto double-invoke le side effects (jasto API call, subscriptions) test garna madad garcha: agadi ko `useEffect` double-run bhayeko code chahina parchha.

```jsx
// frontend/src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
```

| API | Role | Production? |
| --- | --- | --- |
| `createRoot(el)` | DOM render mount point | Yes |
| `<StrictMode>` | Double-invoke dev checks | No |
| `<BrowserRouter>` | History API routing | Yes |
| `<AuthProvider>` | Auth context seed | Yes |

---

### 34. useNavigate (programmatic navigation)

`useNavigate` hook le function bhitra bata navigate garn dincha — userko action (click, booking complete, login success) anusar URL change. `useNavigate` return garnechा `navigate` function, jasla path pass garcha.

`CarHeader`, `BookingModal`, `Login`, `Signup`, `AddCarPage`, ra `Admin` sabai le `useNavigate` use garchan.

```jsx
// frontend/src/components/BookingModal.jsx
const navigate = useNavigate()

function handleBook() {
  if (!start || !end || days <= 0) return
  onBooking({ start, end, days, total })
  closeModal()
  navigate('/my-bookings')
}
```

```jsx
// frontend/src/components/CarHeader.jsx
const navigate = useNavigate()

async function handleLogout() {
  await logout()
  navigate('/')
}
```

| Use case | File | Navigate call |
| --- | --- | --- |
| Booking pachi | `BookingModal.jsx` | `navigate('/my-bookings')` |
| Logout pachi | `CarHeader.jsx` | `navigate('/')` |
| Login pachi | `Login.jsx` | `navigate('/admin')` |
| Cancel | `AddCarPage.jsx` | `navigate('/admin')` |

`Link` (clickable anchor) bhanda `useNavigate` (logic-driven) — UI element chahina, code bhitra conditional routing chahincha bhane navigate use garchau.

---

### 35. Navigate (conditional redirect)

`Navigate` component JSX bhitra lekan `redirect` garna use huncha. User ko action haina, state-change (e.g. `user` null bhayo) anusar route change chahina bhane JSX ma `<Navigate to='...' replace />` hancha.

`replace` prop le history stack ma new entry thapdiana, back-button le previous page FERI farkirnahuncha (login page ma redirect cha bhane back le login page pherina pathauchcha).

```jsx
// frontend/src/components/ProtectedRoutes.jsx
if (!currentUser) {
  return <Navigate to='/login' replace />
}

if (adminOnly && !currentUser.isAdmin) {
  return <Navigate to='/' replace />
}
```

```jsx
// frontend/src/pages/AddCarPage.jsx
if (!user) {
  return <Navigate to='/login' replace />
}
```

| Condition | Navigate target | Prop |
| --- | --- | --- |
| Not logged in | `/login` | `replace` |
| Non-admin on admin page | `/` | `replace` |

Browser-side guard ho, UX ko lagi. **True security** backend middleware (`authenticationMiddleware` + `isAdmin`) le garcha, kinaki cookie server-side verify huncha.

---

### 36. Protected Routes / Route Guards

`ProtectedRoutes` component le route lai conditionally protect garcha: first `isAuthLoading` check (cookie verify pending cha bhane loading), then `!currentUser` check (login page redirect), then `adminOnly` check (admin role missing cha bhane home redirect). App.jsx ma `<ProtectedRoutes>` lai wrapper route kehi routes lai protect garcha — tesko children via `<Outlet />` render huncha.

```jsx
// frontend/src/components/ProtectedRoutes.jsx
import { Navigate, Outlet } from 'react-router-dom'

export function ProtectedRoutes({ currentUser, isAuthLoading, adminOnly = false }) {
  if (isAuthLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <p className='text-brand-charcoal'>Checking authentication...</p>
      </div>
    )
  }

  if (!currentUser) {
    return <Navigate to='/login' replace />
  }

  if (adminOnly && !currentUser.isAdmin) {
    return <Navigate to='/' replace />
  }

  return <Outlet />
}
```

App.jsx ma yasa kasari lagaidiyeko cha:

```jsx
// frontend/src/App.jsx
<Route
  element={
    <ProtectedRoutes
      currentUser={currentUser}
      isAuthLoading={isAuthLoading}
      adminOnly={true}
    />
  }
>
  <Route path="add-car" element={<AddCarPage onAdd={addCar} />} />
  <Route path="admin" element={<Admin cars={cars} />} />
</Route>
```

| Route | ProtectedRoute wrapper? | adminOnly? |
| --- | --- | --- |
| `/` (Home), `/ai-recommend` | No | No |
| `/login`, `/signup` | No | No |
| `/add-car`, `/admin` | Yes | Yes |
| `/my-bookings` | Yes | No |

Protected route ko pattern: wrapper `<Route element={<ProtectedRoutes/>}>` → nested child routes. Wrapper le check garcha, check pass bhane `<Outlet />` le child render garcha.

---

### 37. Custom Hooks (useAuth + useContext pattern)

`useAuth` custom hook context bata value nikalcha ra provider missing bhayeko case ma error throw garcha. Context API ko `createContext`, `useContext` juunta use garcha, tara direct `useContext` callbata badi custom hook wrap garcha — ysto caller le guard miss bhanna sakcha.

```jsx
// frontend/src/context/AuthContext.jsx
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAuthLoading, setIsAuthLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await getMe()
        setUser(response.data.data)
      } catch {
        setUser(null)
      } finally {
        setIsAuthLoading(false)
      }
    }
    loadUser()
  }, [])

  async function login(credentials) {
    const response = await loginUser(credentials)
    setUser(response.data.data)
    return response.data.data
  }

  async function register(details) {
    const response = await registerUser(details)
    setUser(response.data.data)
    return response.data.data
  }

  async function logout() {
    try {
      await logoutUser()
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
```

`createContext(null)` le default value `null` rakhcha — provider bhitra nabhetepani crash hudaina. `useAuth` le `context` falsy check garcha: provider outside use bhako case ma clear error message. **Custom hook pattern** le "provider missing" error lai caller-friendly banaycha.

---

### 38. Controlled Form Components (form state → input binding)

Controlled component bhaneko input ko value component state bata aaucha, ra `onChange` le state update garcha. Form ko state `useState` ma object (e.g. `carInfo`, `form`) ma rakhincha, ra `onChange` le spread+grow update garcha.

Checkbox ko case special: `e.target.checked` boolean aaucha. `AddCarPage.jsx` ma `e.target.type === 'checkbox'` check gari value set garnechा:

```jsx
// frontend/src/pages/AddCarPage.jsx
const [carInfo, setCarInfo] = useState({})

function handleCarInput(e) {
  const value =
    e.target.type === 'checkbox' ? e.target.checked : e.target.value
  setCarInfo((prev) => ({ ...prev, [e.target.name]: value }))
}

<input
  type='text'
  id='name'
  name='name'
  value={carInfo.name ?? ''}
  onChange={handleCarInput}
  ...
/>
```

Login ra Signup pani same pattern — `form` state object, `[e.target.name]: e.target.value` dynamic key:

```jsx
// frontend/src/pages/Login.jsx
const [form, setForm] = useState({ email: '', password: '' })

function handleChange(e) {
  setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
}
```

| Input type | Value source | Note |
| --- | --- | --- |
| `text`, `number` | `e.target.value` | String |
| `checkbox` | `e.target.checked` | Boolean |
| `radio` | `e.target.value` | String |

Controlled component ko faida: real-time validation, disable/enable submit, instant UI feedback. Uncontrolled (refs) bhanda thoro verbose tara predictable.

---

### 39. useState Updater Function (functional updates)

`setX((prev) => newValue)` pattern le previous state ko direct access dincha. Yasto updater use garnubaal **stale closure** problem (old state capture) bata bachina sakcha, kina ki updater always latest state receive garcha.

`App.jsx` ma multiple functional updates cha:

```jsx
// frontend/src/App.jsx
async function addCar(car) {
  setIsLoading(true)
  setErrors([])
  try {
    const response = await addNewCar(car)
    setCars((prev) => [...prev, response.data])
  } catch (error) {
    const message =
      error.response?.data?.error || error.message || 'Failed to add car'
    setErrors((prev) => [...prev, new Error(message)])
    throw error
  } finally {
    setIsLoading(false)
  }
}
```

```jsx
// frontend/src/App.jsx — booking cancel ma
setBookings((prevBookings) =>
  prevBookings.filter(
    (b) => b._id !== bookingId && String(b._id) !== String(bookingId),
  ),
)
```

```jsx
// frontend/src/pages/AddCarPage.jsx
setCarInfo((prev) => ({ ...prev, [e.target.name]: value }))
```

| Call site | Updater | Purpose |
| --- | --- | --- |
| `addCar` | `setCars((prev) => [...prev, x])` | Append new car |
| `addCar` | `setErrors((prev) => [...prev, new Error(...)]))` | Append error |
| `handleCancelBooking` | `setBookings((prev) => prev.filter(...))` | Remove by id |
| `handleCarInput` | `setCarInfo((prev) => ({...prev, k:v}))` | Merge field |

`[...prev, ...]` banayera **new array** banincha — original state mutate hudaina. React le reference change dekhera re-render fasalcha, so always return new reference.

---

### 40. Optional Chaining (?.) + Nullish Coalescing (??)

`?.` le property access safely garcha: chain ko prev node `null`/`undefined` bhako case ma error nadina `undefined` return garcha. `??` le left side `null` or `undefined` bhako case ma right side value use garcha (`0`, `''`, `false` lai preserve garcha).

`App.jsx` ko `carKey` helper le dono operator use garcha:

```jsx
// frontend/src/App.jsx
function carKey(car) {
  return car?._id ?? car?.id
}
```

```jsx
// frontend/src/App.jsx
const availableCars = cars?.filter((car) => car?.available).length ?? 0
```

```jsx
// frontend/src/pages/AddCarPage.jsx
value={carInfo.name ?? ''}
```

API error handling pattern pani `?.` use garcha:

```jsx
// frontend/src/App.jsx
const message = error.response?.data?.error || error.message || 'Failed to add car'
```

| Operator | Example | Result if left side nullish |
| --- | --- | --- |
| `?.` | `car?._id` | `undefined` |
| `??` | `car?._id ?? car?.id` | `car?.id` |
| `?.` + `??` | `response.data.data ?? null` | fallback |

`?.` ra `??` milera deeply-nested object (jasto `error.response?.data?.error`) ko लाई safe access possible huncha — backend response structure change bhako case ma crash hudaina.

---

### 41. Database Connection Management

`config/db.js` le Mongoose le async connect garcha. `try/catch` le error catch garcha ra failure case ma `process.exit(1)` le process terminate garcha — server half-baked state ma run hudaina. App startup ma `await dbConnection()` call lagincha (`app.js`), so DB connected bina server listen hudaina.

```js
// backend/config/db.js
import mongoose from 'mongoose'

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')
  } catch (error) {
    console.log(`MongoDB connection failed: ${error.message}`)
    process.exit(1)
  }
}

export default dbConnection
```

```js
// backend/app.js
await dbConnection()
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
```

| Step | What happens |
| --- | --- |
| `mongoose.connect()` | TCP socket open + auth |
| Success | `console.log('MongoDB connected')` |
| Failure | `console.log(...)` + `process.exit(1)` |
| `app.listen` | Only runs after DB connected |

`MONGODB_URI` environment variable bata aaucha (`.env`). Local MongoDB (`mongodb://127.0.0.1:27017/carify`) or Atlas cloud URL — dono possible. Connection string secret hudaina, code ma hardcoded hudaina.

---

### 42. Mongoose Populate (referencing documents)

Mongoose ma documents reference (`ObjectId` + `ref`) gariyeko case ma, populate() le join jastai kaam garcha — reference field ko ID lai actual document ma replace garcha. Manual join (separate query) ki needs chainda automatically resolve garcha.

`booking.js` schema ma `car` ra `user` ObjectId refs cha:

```js
// backend/data/booking.js
const bookingSchema = new mongoose.Schema(
  {
    car: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Car',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ...
  },
  { timestamps: true },
)
```

`bookingModel.js` le populate use garcha query result full car + user object include garcha:

```js
// backend/models/bookingModel.js
async function getBookings() {
  const bookings = await Booking.find().populate('car').populate('user')
  return bookings
}

async function getBookingsByUser(userId) {
  const userObjectId = new ObjectId(userId)
  const bookings = await Booking.find({ user: userObjectId })
    .populate('car')
    .populate('user')
  return bookings
}

async function getBookingById(bookingId) {
  const id = new ObjectId(bookingId)
  const booking = await Booking.findById(id).populate('car').populate('user')
  return booking
}

async function addBooking(newBooking) {
  const addedBooking = await Booking.create(newBooking)
  return addedBooking.populate('car')
}
```

| Method | Query | Result |
| --- | --- | --- |
| `getBookings` | `Booking.find().populate('car').populate('user')` | All bookings + car/user |
| `getBookingsByUser` | `find({user}).populate('car')` | User's bookings + car |
| `getBookingById` | `findById(id).populate('car').populate('user')` | One booking full |

Populate bina, booking ma `car`/`user` field ObjectId matra huncha (string). Populate garyo bhane nested car object (name, price, ...) aaucha — frontend le direct use garna sakcha (`b.car.name`).

---

### 43. Conditional Delete / Owner-based Deletion

`deleteBooking` ma `findOneAndDelete` use garcha with **owner filter**: `{ _id: bookingId, user: userId }`. Yasto le booking ID matra haina, user pani match garnai parchha — meaning user A ko booking delete garauna user B ko request pathaune case ma document match hudaina (`null` return), so unauthorized delete hundaina.

```js
// backend/models/bookingModel.js
function deleteBooking(bookingId, userId) {
  const id = new ObjectId(bookingId)
  const userObjectId = new ObjectId(userId)
  const deletedBooking = Booking.findOneAndDelete({ _id: id, user: userObjectId })
  return deletedBooking
}
```

```js
// backend/controllers/bookingController.js
async function deleteBooking(req, res) {
  try {
    const bookingId = req.params.id
    const userId = req.user._id
    const booking = await BookingModel.deleteBooking(bookingId, userId)
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' })
    }
    ...
  }
}
```

| Scenario | Filter | Result |
| --- | --- | --- |
| Owner cancels | `{ _id, user: ownerId }` | Document deleted, 200 |
| Someone else's booking | `{ _id: otherId, user: myId }` | No match (null), 404 |
| Invalid id | ObjectId cast fail | CastError → catch → 500 |

Server-side security ko mukhy rule: **client lai id pathaune matra haina, owner check pani garnai parchha**. ID lai matra query gariyeko case ma IDOR (Insecure Direct Object Reference) vulnerability huncha.

---

### 44. Seeding Data

`seed.js` le sample data (cars) insert garcha. Development/demo ko lagi initial data populate garna use huncha. Workflow: DB connect → `deleteMany({})` (clear) → `insertMany(CARS)` (insert) → `process.exit(0)`.

```js
// backend/seed.js
import dotenv from 'dotenv'
import dbConnection from './config/db.js'
import Car from './data/car.js'
import CARS from './data/cars.js'

dotenv.config()
await dbConnection()
await Car.deleteMany({})
await Car.insertMany(CARS)
console.log('Cars seeded')
process.exit(0)
```

Sample data `data/cars.js` ma array:

```js
// backend/data/cars.js
const CARS = [
  { name: 'BYD Dolphin', type: 'EV', price: 4400000, range: '340 km/charge', available: true, imageUrl: '' },
  { name: 'Tesla Model 3', type: 'EV', price: 3200000, range: '560 km/charge', available: false, imageUrl: '' },
  { name: 'BMW X5', type: 'SUV', price: 9500000, range: '600 km/tank', available: true, imageUrl: '...' },
  { name: 'Audi Q7', type: 'Hybrid', price: 8700000, range: '480 km/tank', available: false, imageUrl: '' },
  { name: 'Mercedes C-Class', type: 'Sedan', price: 5800000, range: '500 km/tank', available: true, imageUrl: '...' },
]

export default CARS
```

| Command | Action |
| --- | --- |
| `npm run seed` | DB connect → clear → insert → exit |
| (dev server) | `GET /cars` le seeded cars return garcha |

Seed le **idempotent** huncha (deleteMany+insertMany = always fresh state). Production ma agadi seed hudaina, tyaha migrate scripts use garcha.

---

### 45. Role-Based Access Control (RBAC via isAdmin)

`isAdmin` middleware role check garcha: JWT token bata `req.user.isAdmin` verify garcha, admin na bhako case ma `403 Forbidden` pathaucha. `authenticationMiddleware` pachi chainidincha — first auth (401 token missing), then role check (403 admin-only).

```js
// backend/middlewares/auth.js
export function isAdmin(req, res, next) {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ error: 'Admin access required' })
  }
  next()
}
```

```js
// frontend/src/components/ProtectedRoutes.jsx
if (adminOnly && !currentUser.isAdmin) {
  return <Navigate to='/' replace />
}
```

Route-level integration (`carRoutes.js`):

```js
// backend/routes/carRoutes.js
carRouter.post(
  '/',
  authenticationMiddleware,
  isAdmin,
  carAddRule,
  handleCarAddError,
  CarController.addCar,
)
carRouter.put('/:id', authenticationMiddleware, isAdmin, CarController.updateCar)
carRouter.delete('/:id', authenticationMiddleware, isAdmin, CarController.deleteCar)
```

| Route | `auth`? | `isAdmin`? |
| --- | --- | --- |
| `POST /cars` | Yes (401) | Yes (403) |
| `PUT /cars/:id` | Yes (401) | Yes (403) |
| `DELETE /cars/:id` | Yes (401) | Yes (403) |
| `GET /cars` | No | No |

Middleware chain order: `authenticationMiddleware` → `isAdmin` → validator → controller. Auth first (token check), role second (authority check). 401 = "who are you", 403 = "you can't do this".

---

### 46. AI API Integration (external LLMs + 429 rate limiting)

Project le **do** AI providers lai support garcha: Google Gemini (`geminiAPI.js`) ra Groq (`groqAPI.js`). Both service files lai system prompt/instruction + user query pathaucha, ra AI controller le response handle garcha including 429 rate-limit handling.

Gemini ma `system_instruction` (model behavior fix garna) use huncha:

```js
// backend/services/geminiAPI.js
import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

const buildSystemInstruction = (availableCars) => {
  const carList =
    availableCars.length > 0
      ? availableCars.map((car, i) => `${i + 1}. ${car.name} | ${car.type} | ₹${car.price.toLocaleString('en-IN')} ...`)
        .join('\n')
      : '(The rental list is currently empty.)'

  return `You are a car recommender... Suggest ONLY cars with price <= the budget...`
}

export const generateAIResponse = async ({ budget, familyMembers, availableCars }) => {
  const prompt = `Budget: ₹${Number(budget).toLocaleString('en-IN')}. Family members: ${familyMembers}. Recommend suitable cars from the list.`

  const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      systemInstruction: buildSystemInstruction(availableCars),
    },
  })

  return response.text
}
```

Groq le lazy client init + `chat.completions` use garcha:

```js
// backend/services/groqAPI.js
let groq = null

function getGroqClient() {
  if (!groq) {
    if (!process.env.GROQ_API_KEY) {
      throw new Error('GROQ_API_KEY is not configured')
    }
    groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
  }
  return groq
}

const systemPrompt = `You are a helpful car assistant for 'a Car Website'...`

export async function getCarRecommendation(userInput) {
  const client = getGroqClient()
  const completion = await client.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userInput },
    ],
    model: 'openai/gpt-oss-20b',
  })
  return completion?.choices[0].message.content
}
```

Controller le 429 rate-limit specially handle garcha:

```js
// backend/controllers/aiController.js
catch (error) {
  if (error.status === 429) {
    return res.status(429).json({ error: 'Rate limit exceeded.' })
  }
  if (error.status === 500) {
    return res.status(500).json({ error: 'Internal server error.' })
  }
  return res.status(400).json({ error: error.message })
}
```

Frontend (`AIRecommendPage.jsx`) le 429 catch gari user-friendly message dekhaucha:

```jsx
// frontend/src/pages/AIRecommendPage.jsx
if (err?.response?.status === 429) {
  setError(
    'We are receiving too many requests right now. Please try again in a moment.',
  )
}
```

| Part | Gemini | Groq |
| --- | --- | --- |
| SDK | `@google/genai` | `groq-sdk` |
| Prompt | `contents` + `config.systemInstruction` | `messages: [{system},{user}]` |
| Lazy init | Yes (`dotenv.config` + top-level) | Yes (`getGroqClient`) |
| 429 handling | controller + frontend | controller + frontend |

`/recommend-with-fallback` endpoint le Gemini lai primary, Groq lai fallback banayeko chha — jasari kaam garcha bhane tyahi use garcha.

System prompt/instruction le model lai "car recommender" role ma fix garcha — random chat/guest reply chaina. Rate limiting server cost protect garcha; 429 pathaepaxi client le retry delay garnu pati huncha.

---

### 47. Express Error Handling Patterns (try/catch + status codes)

Backend ko controller haru `async` function ma `try/catch` le wrap garcha. Success case specific HTTP status (200 OK, 201 Created), error case `error.message` lai `{ error: ... }` JSON response ma pathaucha.

```js
// backend/controllers/carController.js
async function addCar(req, res) {
  try {
    const car = await CarModel.addCar(req.body)
    return res.status(201).json(car)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}

async function deleteCar(req, res) {
  try {
    const car = await CarModel.deleteCar(req.params.id)
    return res.status(200).json(car)
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}
```

Auth controller pani same pattern — structured `{ error: message }` response:

```js
// backend/controllers/authController.js
export const loginUser = async (req, res) => {
  try {
    const loggedInUser = await login(req.body)
    const token = generateToken(loggedInUser)
    setAuthCookie(res, token)
    return res.status(200).json({ data: userPayload(loggedInUser) })
  } catch (error) {
    return res.status(400).json({ error: error.message })
  }
}
```

| Status | Meaning | When |
| --- | --- | --- |
| `200` | OK | Read/update success |
| `201` | Created | POST success |
| `400` | Bad Request | Validation / Mongoose error |
| `401` | Unauthorized | Token missing/invalid |
| `403` | Forbidden | Auth OK but role insufficient |
| `404` | Not Found | Resource doesn't exist |
| `409` | Conflict | Business rule violation (e.g. car not available) |
| `500` | Server Error | Unexpected (DB / server) |

Frontend le `error.response?.data?.error` bata backend ko error message extract garcha — backend le consistent `{ error }` shape pathaucha bhane frontend ko error handling simple huncha.

---

### 48. Health Check Endpoint (/health)

`/health` endpoint simple liveness check ho — server up chha ki chhaina bhanera. External monitor, load balancer, CI/CD, Docker healthcheck le `GET /health` pathahera check garcha. Auth required hudaina (public), so check anywhere possible.

```js
// backend/app.js
app.get('/health', (req, res) => res.status(200).json({ ok: true }))
```

Response: `{"ok":true}` with 200.

| Tool | Why it hits `/health` |
| --- | --- |
| Docker `healthcheck` | Container alive check |
| Uptime monitor | Server uptime verify |
| Load balancer | Route traffic only if healthy |
| CI/CD | Deployment readiness gate |

Yo endpoint le kehi logic/secret return garchaina — just `{ ok: true }`. Database reacha ki chaina test garnai cha bhane controller ma `await Car.countDocuments()` jodna sakinchha, tara simple liveness ko lagi `{ ok: true }` matra pugcha.

---

### 49. Tailwind CSS (utility-first + custom CSS variables)

Project le Tailwind CSS (Vite plugin `@tailwindcss/vite`) use garcha — utility classes (`flex`, `px-4`, `bg-brand-black`) direct JSX ma lekhera CSS file लाई import garnu pardaina. Custom theme colors `index.css` ko `@theme` ma define gariyeko cha.

```css
/* frontend/src/index.css */
@import 'tailwindcss';

@theme {
  --color-brand-black: #111111;
  --color-brand-charcoal: #2a2a2a;
  --color-brand-grey: #6b6b6b;
  --color-brand-cream: #f5f0e8;
  --color-brand-premium: #1e0057;
}
```

Component ma utility classes direct:

```jsx
// frontend/src/components/BookingModal.jsx
<div
  role='dialog'
  aria-modal='true'
  aria-labelledby='modal-title'
  tabIndex='-1'
  className='w-full max-w-lg bg-white border border-slate-100 shadow-lg rounded-lg relative max-h-[95vh] overflow-y-auto outline-none p-4 md:p-6'
>
```

Custom color tokens:

| CSS variable | Hex | Used as |
| --- | --- | --- |
| `--color-brand-black` | `#111111` | Headers, dark backgrounds |
| `--color-brand-charcoal` | `#2a2a2a` | Secondary text |
| `--color-brand-premium` | `#1e0057` | Premium brand accent |
| `--color-brand-cream` | `#f5f0e8` | Light page background |

`@theme` ma define garepachi `text-brand-black`, `bg-brand-premium`, `border-brand-charcoal/20` jasta classes Tailwind-generated huncha. Dark mode (`dark:`) pani `CarButton`-style utilities ma use huncha — conditional theme.

---

### 50. Vite (dev server + bundler + proxy + HMR)

Frontend ko build tool **Vite** cha — dev server (fast HMR), bundler (production build), ra dev proxy. `vite.config.js` ma plugins (react, tailwind) ra server proxy configure gariyeko cha.

```js
// frontend/vite.config.js
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/cars': 'http://localhost:3001',
      '/auth': 'http://localhost:3001',
    },
  },
})
```

Dev proxy kaam: frontend le short path call garcha (`/cars`, `/auth`), Vite le tyo lai backend (`localhost:3001`) ma forward garcha. Yo le **CORS** problem avoid garcha (dev mode) ra `withCredentials` cookie pani kaam garcha (same-origin feel).

| Feature | Vite role |
| --- | --- |
| Dev server | `npm run dev` → HMR + fast reload |
| Proxy | `/cars` → backend, no CORS in dev |
| Bundler | `npm run build` → optimized production JS |
| Plugin | `@vitejs/plugin-react` (JSX), `@tailwindcss/vite` (Tailwind) |

Production ma proxy hudaina — tyaha CORS env variable (`FRONTEND_URL`) anusar backend le handle garcha (section 31). Proxy dev convenience ho, production deploy separate hotiyo.

---

### 51. Accessibility (a11y: aria-label, role, tabIndex, sr-only)

Accessibility (a11y) bhaneko screen reader, keyboard navigation, visual impairment lai support garnu ho. Semantic HTML + ARIA attributes le screen reader user lai context dincha.

`BookingModal.jsx` le `role`, `aria-modal`, `aria-labelledby`, `tabIndex` use garcha — modal dialog semantics:

```jsx
// frontend/src/components/BookingModal.jsx
<div
  id='modalOverlay'
  onClick={(e) => e.target.id === 'modalOverlay' && closeModal()}
  ...
>
  <div
    role='dialog'
    aria-modal='true'
    aria-labelledby='modal-title'
    tabIndex='-1'
    className='...'
  >
    <button type='button' aria-label='Close modal' onClick={closeModal} ...>
      ...
      <svg ... aria-hidden='true' ... />
    </button>
```

`CarHeader.jsx` le `sr-only` class (screen-reader only text) ra `aria-label` use garcha — visual logo ko text alternative:

```jsx
// frontend/src/components/CarHeader.jsx
<Link to='/' className='...' >
  <span className='sr-only'>Car-ify</span>
  <img src={logo} alt='Car-ify logo' className='h-15 w-auto' />
</Link>
```

| Attribute | Purpose | Example file |
| --- | --- | --- |
| `aria-label` | Text label (no visible text) | `CarHeader.jsx` button |
| `aria-labelledby` | Reference visible title | `BookingModal.jsx` dialog |
| `aria-modal` | Modal backdrop announce | `BookingModal.jsx` |
| `role='dialog'` | Semantic dialog | `BookingModal.jsx` |
| `tabIndex='-1'` | Keyboard focus target | `BookingModal.jsx` |
| `aria-hidden='true'` | Decorative (ignore by SR) | `CarHeader.jsx` icon |
| `sr-only` | Read by SR only | `CarHeader.jsx` |

`alt` text image ko lagi chahancha (`alt='Car-ify logo'`). Icon SVG ma `aria-hidden='true'` le screen reader lai decorative icons skip garnu banaucha.

---

### 53. Cross-Origin-Opener-Policy Header (COOP)

`Cross-Origin-Opener-Policy` (COOP) header le browser lai window/opener relationships control garna bhanchan. `same-origin-allow-popups` le popup windows (jaile Google Identity Services postMessage ko lagi) allow garcha tara other origins ko opener reference hataucha — tab crash/reference error hudaina.

`app.js` ma try/catch bhitra set gariyeko cha (header set fail bhayeko case ignore):

```js
// backend/app.js
app.use((req, res, next) => {
  try {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups')
  } catch (e) {
    // ignore
  }
  next()
})
```

| COOP value | Behavior |
| --- | --- |
| `same-origin` | Only same-origin popup allow |
| `same-origin-allow-popups` | Same-origin + popups allow |
| `unsafe-none` | All origins allow (default) |

COOP le `window.opener` isolation garera cross-origin tab bata sensitive data leak (e.g. `window.opener.location` redirect) bata protect garcha. Google Sign-in popup flow ko lagi `same-origin-allow-popups` chahinchha. Header middleware sabै route/section ma lagluncha — app-wide security hardening.

---

Happy coding.
