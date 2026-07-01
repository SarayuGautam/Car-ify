# Car-ify : React Learning Project

A React project where you can browse cars, add new cars, and make bookings. Built to demonstrate fundamental React concepts.

---

## File Structure

```
src/
  main.jsx                 Entry point -- BrowserRouter, React renders here
  App.jsx                  Root component -- holds state, defines routes
  index.css                Tailwind CSS styles
  data/
    cars.js                Hardcoded car data array (exported as default)
  components/
    Layout.jsx             Layout wrapper with Outlet
    CarHeader.jsx          Navigation bar with Link and useNavigate
    CarGrid.jsx            Grid of CarCard components
    CarCard.jsx            Individual car card with booking modal
    CarButton.jsx          Reusable button component
    BookingModal.jsx       Date picker modal for booking
  context/
    BookingContext.jsx     React Context for booking flow (skips prop drilling)
  pages/
    Home.jsx               Home page (renders CarGrid, no addBooking prop)
    Admin.jsx              Admin page (shows cars without Book button)
    AddCarPage.jsx         Add car form page
    MyBookings.jsx         Displays booking list
    Login.jsx              Placeholder
    Signup.jsx             Placeholder
```

---

## React Concepts

---

### 1. Component (Component bhaneko k ho?)

Component euta reusable piece of UI ho.

React ma, every component is a JavaScript function that returns JSX.

Components le UI lai small, independent parts ma split garna help garcha.

**Examples from this project:**

- `CarCard` (`src/components/CarCard.jsx`) : shows one car
- `CarHeader` (`src/components/CarHeader.jsx`) : navigation bar
- `BookingModal` (`src/components/BookingModal.jsx`) : booking dialog
- `Layout` (`src/components/Layout.jsx`) : wraps all pages

```jsx
export default function CarCard({ car, addBooking }) {
  // ... JSX return garcha
}
```

---

### 2. JSX (JavaScript XML)

JSX looks like HTML but it is actually JavaScript. Vite le JSX lai compile garera normal JavaScript banai dincha.

**Key differences from HTML:**

- `className` instead of `class` (`CarHeader.jsx:6`)
- `onClick` instead of `onclick` (`CarCard.jsx:55`)
- Curly braces `{}` for JavaScript expressions (`CarCard.jsx:51`)
- Self-closing tags like `<img />`, `<input />`

---

### 3. Props (Properties) : Parent bata Child ma Data Pathauna use huncha

Props are arguments passed to a component. Yo read-only ho. Child component le props change garna sakdaina.

**Props flow in this project:**

```
App.jsx
  |  passes cars, onAdd, bookings as props
  |  provides addBooking via BookingContext
  v
Layout (just renders Outlet, no props needed)
  |
  v
Home (no addBooking prop -- decoupled)
  |
  v
CarGrid  ----->  CarCard  ----->  BookingModal
  |  reads addBooking via useBooking()
  |              |
  | car          | reads addBooking via useBooking()
  v              v

Admin         AddCarPage       MyBookings
  |              |                |
  | cars         | onAdd          | bookings
  v              v                v
(renders)     (renders)        (renders)
```

**Where each prop is defined (receiver side):**

| File                 | Props                             | Passed from                     |
| -------------------- | --------------------------------- | ------------------------------- |
| `CarGrid.jsx:3`      | `{ cars }`                        | `Home.jsx`                      |
| `CarGrid.jsx:6`      | `addBooking` via `useBooking()`   | `BookingContext`                |
| `CarCard.jsx:4`      | `{ car }`                         | `CarGrid.jsx`                   |
| `CarCard.jsx:6`      | `addBooking` via `useBooking()`   | `BookingContext`                |
| `BookingModal.jsx:4` | `{ closeModal, onBooking }`       | `CarCard.jsx`                   |
| `Admin.jsx:5`        | `{ cars }`                        | `App.jsx`                       |
| `AddCarPage.jsx:5`   | `{ onAdd }`                       | `App.jsx`                       |
| `MyBookings.jsx:1`   | `{ bookings }`                    | `App.jsx`                       |
| `CarButton.jsx:1`    | `{ data, type, onClick }`         | Various parents                 |

```jsx
// Parent (CarGrid) le prop pass garcha
;<CarCard key={car.id} car={car} addBooking={addBooking} />

// Child (CarCard) le prop receive garcha
export default function CarCard({ car, addBooking }) {
  const { name, type, price } = car
}
```

---

### 4. useState (State Management : Component ko Memory)

useState euta React Hook ho jasle functional component ma state add garna help garcha. State change huda, React automatically component lai re-render garcha.

**Where useState is used in this project:**

| File                   | State variable                                                                    | Purpose                                         |
| ---------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------- |
| `App.jsx:13`           | `const [cars, setCars] = useState(CARS)`                                          | Tracks car list (initial data from cars.js)     |
| `App.jsx:14`           | `const [bookings, setBookings] = useState([])`                                    | Tracks all bookings                             |
| `CarCard.jsx:6`        | `const [isModalOpen, setIsModalOpen] = useState(false)`                           | Opens and closes booking modal                  |
| `BookingModal.jsx:5-6` | `const [start, setStart] = useState('')` and `const [end, setEnd] = useState('')` | Tracks selected dates                           |
| `AddCarPage.jsx:7`     | `const [carInfo, setCarInfo] = useState({})`                                      | Tracks add car form fields                      |
| `CarGrid.jsx:4`        | `const [selectedType, setSelectedType] = useState('All')`                         | Tracks which car type is selected for filtering |

**Easy way to remember:**

```
const [jChangeGarnuCha, junFunctionUseGareraChangeGarne] = useState(ChangeGarnuAagadiKoInitialValue)
```

```jsx
// CarCard.jsx : modal open/close state
const [isModalOpen, setIsModalOpen] = useState(false)

const closeModal = () => {
  setIsModalOpen(false)
  document.body.style.overflow = ''
}
const openModal = () => {
  setIsModalOpen(true)
  document.body.style.overflow = 'hidden'
}

// State true cha bhane matra modal render huncha
{
  isModalOpen && (
    <BookingModal closeModal={closeModal} onBooking={handleBooking} />
  )
}
```

---

### 5. useEffect (Side Effects : React bata bahira kaam garaune)

useEffect euta React Hook ho jun side effects handle garna use huncha; jastei document title change garne, API call garne, timer set garne, local storage ma data rakhne. React le component render garepachi matra useEffect run huncha.

**Dependency Array - kahile run huncha:**

| Dependency                                | Behavior                                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------------------- |
| `useEffect(() => {...}, [])`              | **Ekchoti matra** : component mount huda run huncha                                 |
| `useEffect(() => {...}, [availableCars])` | **Specific value change bhaye matra** : availableCars change bhayo bhane run huncha |
| `useEffect(() => {...})`                  | **Harekpalta** - every render pachi run huncha (rare, avoid)                        |

**Example from this project - document title update:**

```jsx
// CarGrid.jsx
const availableCars = cars.filter(car => car.available).length

useEffect(() => {
  document.title = `Car-ify | ${availableCars} cars available`
}, [availableCars])
```

Yaha `availableCars` dependency array ma cha. Jaba booking garda kunai car rented huncha, `availableCars` ghatcha, ani useEffect re-run huncha ra browser tab ko title update huncha.

** Movie Scene Metaphor : useEffect with cleanup (`return`):**

```jsx
useEffect(() => {
  // SCENE START - "Lights, camera, action!"
  // Component mount bhayo / dependency change bhayo
  // Setup garne yetai ho: API call, event listener, timer, localStorage

  return () => {
    // CUT! - "That's a wrap!"
    // Component unmount huda / dependency feri change huda yo run huncha
    // Cleanup garne yetai ho: remove listener, cancel API, clear timer
    // Return nagare = scene sakiyo tara equipment hall ma chhutyo (memory leak)
  }
}, [scriptVersion])
```

**Breakdown:**

| useEffect part     | Movie set analogy                                    | Real code                                                         |
| ------------------ | ---------------------------------------------------- | ----------------------------------------------------------------- |
| Setup (`() =>`)    | Actors arrive, lights turn on, camera rolls          | Add event listener, fetch API, start timer                        |
| Cleanup (`return`) | Strike set, return costumes, switch off              | `removeEventListener`, `AbortController.abort()`, `clearInterval` |
| `[]`               | Ekaipalta ma movie bancha, shoot huncha, movie banyo | Component mount → setup → unmount → cleanup                       |
| `[var]`            | Script ma change → purano scene cut, naya roll       | var change → cleanup old → setup new                              |
| No deps            | Director changes mind every second                   | Harpalta setup → cleanup → setup → cleanup (chaos)                |

**Why return is important : the "Event Listener" example:**

```jsx
useEffect(() => {
  window.addEventListener('resize', handleResize)

  return () => {
    window.removeEventListener('resize', handleResize)
    // Bhulna hunna! Nabhaye component gayepani listener call huna sakcha
  }
}, [])
```

**Easy way to remember:**

```
useEffect(
  () => {
    // Setup - component ayo, kaam gara

    return () => {
      // Cleanup - component gayo / re-run huda, safa gara
    }
  },
  [useEffectRunHuneKaranHaru]
)
```

**Why not directly `document.title = ...` in render?**

Render vitra directly side effect lekhyo bhane:

```
Render cycle (React) → document.title change (Side effect) → Re-render trigger → document.title change → Re-render trigger → ...
```

React ko render cycle ma side effect hatauda unpredictable re-renders huna sakcha. useEffect le **render pachi matra** code run hune guarantee garera yo problem solve garcha.

**Kina "side" effect?**

"Side" bhaneko : React ko main kaam (UI render) sanga directly related chaina. Component le UI return garcha, tyo React ko main job ho. Title change, API call, localStorage etc sab side kaamharu hoon. useEffect testo extra kaamko lagi use huncha.

**useEffect vs useState : Core Difference:**

|                         | **useState**                              | **useEffect**                                           |
| ----------------------- | ----------------------------------------- | ------------------------------------------------------- |
| **Purpose**             | Stores values that persist across renders | Runs code **after** render is done                      |
| **When it runs**        | During render (synchronous)               | After render (asynchronous)                             |
| **What it returns**     | `[value, setValue]` : state + updater     | Nothing (`undefined`)                                   |
| **Triggers re-render?** | Yes : `setState` triggers re-render       | No : runs _because_ of a re-render                      |
| **Used for**            | UI data, form inputs, toggles, lists      | API calls, timers, title, localStorage, event listeners |

**Use Case Cheat Sheet - You want to... Use:**

| You want to...                         | Use...                                  |
| -------------------------------------- | --------------------------------------- |
| Store a value and show it in UI        | `useState`                              |
| Update UI when value changes           | `useState` + `setState`                 |
| Change browser tab title               | `useEffect`                             |
| Fetch data from API                    | `useEffect` (with cleanup for abort)    |
| Save to localStorage when data changes | `useEffect`                             |
| Set up a timer / interval              | `useEffect` (with cleanup)              |
| Log something when component mounts    | `useEffect(() => ..., [])`              |
| Log something when a value changes     | `useEffect(() => ..., [value])`         |
| Add event listener (scroll, resize)    | `useEffect` (with cleanup to remove it) |

**Mental Model:** `useState` is your component's **Notebook** : writes stuff down and remembers it between renders. `useEffect` is your component's **AI Assistant** : after the component finishes rendering, the assistant steps in to do extra work like updating the tab title, calling an API, or setting up a timer.

---

### 6. Event Handling

React ma hami jahile pani camelCase event name use garchau: onClick, onChange, onSubmit.

Event handler ma function pass garchau, string pass gardainau.

| File                  | Event                  | Code                                                            |
| --------------------- | ---------------------- | --------------------------------------------------------------- |
| `CarCard.jsx:55`      | Click to open modal    | `<span onClick={openModal}>Book Now</span>`                     |
| `BookingModal.jsx:76` | Change date            | `onChange={e => setStart(e.target.value)}`                      |
| `AddCarPage.jsx:23`   | Submit form            | `<form onSubmit={handleFormSubmit}>`                            |
| `CarHeader.jsx`       | Click to navigate      | `onClick={() => navigate('/login')}`                            |
| `BookingModal.jsx:19` | Overlay click to close | `onClick={e => e.target.id === 'modalOverlay' && closeModal()}` |

---

### 7. Conditional Rendering (Condition anusar UI dekhaune/lukaune)

Use `&&` or ternary `? :` to show or hide JSX based on conditions.

```jsx
// CarCard.jsx:53 : duitai condition true bhaye matra Book Now dekhaucha
{
  available && addBooking && <span onClick={openModal}>Book Now</span>
}

// CarCard.jsx:68 : two different badges
{
  available ? 'Available' : 'Rented'
}

// MyBookings.jsx:7 : empty state vs list
{
  bookings.length === 0 ? (
    <p>No bookings yet.</p>
  ) : (
    <ul>{/* list of bookings */}</ul>
  )
}
```

---

### 8. Lists and Keys

Array ko data dekhauna `.map()` use garchau. Pratyek item ma unique `key` prop hunu parcha, so that React le changes efficiently track garna sakos.

```jsx
// CarGrid.jsx
{
  cars.map(car => <CarCard key={car.id} car={car} addBooking={addBooking} />)
}

// MyBookings.jsx
{
  bookings.map((b, i) => (
    <li key={i}>
      {b.car.name} - {b.start} to {b.end}
    </li>
  ))
}
```

---

### 9. Lifting State Up (State mathi sarnu)

Jaba dherai components lai same state chahinchha, tyo state mathi common ancestor ma sarincha.

This is called lifting state up.

**Example in this project : cars state:**

`cars` array `CarGrid` lai display garna ra `AddCarPage` lai modify garna duitai lai chahinchha. So it is lifted to `App.jsx`:

```jsx
// App.jsx -- state mathi sarai (lifted) cha
const [cars, setCars] = useState(CARS)
const [bookings, setBookings] = useState([])

function addCar(newCar) {
  setCars([...cars, newCar]) // new car add garda state update
}

function addBooking(booking) {
  setBookings([...bookings, booking]) // new booking add garda state update
}
```

**Lifting up visualization:**

```
App.jsx (state lives here -- lifted up)
  |
  +--- Home (receives cars prop, no addBooking needed)
  |      |
  |      +--- CarGrid (receives cars prop, reads addBooking via context)
  |             |
  |             +--- CarCard (receives car prop, reads addBooking via context)
  |
  +--- AddCarPage (receives onAdd prop, calls it to update cars)
  |
  +--- MyBookings (receives bookings prop, displays list)
  |
  +--- Admin (receives cars prop, displays list without Book button)
```

---

### 10. Data Flows Down, Events Flow Up (Data tala jancha, UI event mathi auncha)

Yo React ko main pattern ho.

Data parent bata child ma props ko rupma tala pass huncha.

Child le callback call garera event mathi pathaucha.

### 11. Prop Drilling

Prop drilling tyo bela huncha jaba props lai dherai intermediate components bata pass garnu parchha, tara tyo components lai tyo data aafai chahindaina.

```
App -> Home -> CarGrid -> CarCard -> BookingModal (addBooking prop)
```

`Home`, `CarGrid`, and `CarCard` lai `addBooking` aafai chahindaina : they just pass it through. This is prop drilling. It keeps data flow explicit, but as the tree grows it adds noise to intermediate components.

**Why Context API here?**

`addBooking` is drilled through 3 components that don't use it. This branch uses Context API (`BookingContext`) to let `CarGrid` and `CarCard` consume `addBooking` directly: `Home` no longer needs to receive or pass it. The data still flows from `App.jsx`, but it skips the middlemen.

---

### 11a. Context API (Skipping the Middlemen)

When prop drilling gets deep, Context API lets a value skip straight to the components that need it.

**Before (prop drilling):**
```
App provides addBooking → Home passes it → CarGrid passes it → CarCard uses it
```

**After (context):**
```
App provides addBooking via BookingProvider
                              ↓
                         Home (unaware of addBooking)
                              ↓
                    CarGrid reads addBooking from context
                    CarCard reads addBooking from context
```

**Files involved:**
| File | Role |
|------|------|
| `context/BookingContext.jsx` | Creates context, exports `BookingProvider` + `useBooking` hook |
| `App.jsx` | Wraps Home route in `<BookingProvider>` |
| `CarGrid.jsx` | Calls `useBooking()` instead of receiving prop |
| `CarCard.jsx` | Calls `useBooking()` instead of receiving prop |

`Home.jsx` no longer receives `addBooking` at all: it is completely decoupled from booking logic. This is the benefit of context: intermediate components stay clean.

`Admin.jsx` is **not** wrapped in the provider, so its `CarGrid` and `CarCard` get `null` from `useBooking()`, naturally hiding the "Book Now" button: same behavior as before, without a special prop.

---

### 12. React Router : Navigation

React Router le page fully reload nagari navigate garna dincha.

Different URL anusar different component render huncha.

**Setup:**

```jsx
// src/main.jsx -- BrowserRouter le app wrap garcha
<BrowserRouter>
  <App />
</BrowserRouter>
```

**Routes defined in App.jsx:**

```jsx
<Routes>
  <Route element={<Layout />}>
    {' '}
    {/* Layout provides header + outlet */}
    <Route index element={<Home cars={cars} addBooking={addBooking} />} />
    <Route path='add-car' element={<AddCarPage onAdd={addCar} />} />
    <Route path='my-bookings' element={<MyBookings bookings={bookings} />} />
    <Route path='admin' element={<Admin cars={cars} />} />
    <Route path='login' element={<Login />} />
    <Route path='signup' element={<Signup />} />
  </Route>
</Routes>
```

**Link component:**

```jsx
// CarHeader.jsx
<Link to='/admin'>Admin</Link>
<Link to='/my-bookings'>My Bookings</Link>
<Link to='/'>Browse Dream Cars</Link>
```

**useNavigate hook (programmatic function vitra use garne):**

```jsx
const navigate = useNavigate()

// Button click ma navigate
<button onClick={() => navigate('/login')}>Log in</button>

// Form submit pachi navigate
function handleFormSubmit(e) {
  e.preventDefault()
  onAdd({...})
  navigate('/admin')
}
```

---

### 13. Layout Route with Outlet

Layout component le sabai pages ma common element (like header) render garcha, ra `<Outlet />` ma page-specific content render garcha.

```jsx
// src/components/Layout.jsx
import { Outlet } from 'react-router-dom'
import CarHeader from './CarHeader'

export default function Layout() {
  return (
    <div className='min-h-screen bg-brand-cream'>
      <CarHeader /> {/* Sabai page ma dekhincha */}
      <Outlet /> {/* Route anusar page render huncha */}
    </div>
  )
}
```

---

### 17. Key Takeaways

1. **React = Components + State + Props.** App component le state rakhcha, props tala pathaucha, events mathi aaucha.
2. **Data flows down, events flow up.** Yo pattern le data flow predictable ra debuggable banaucha.
3. **State vs Props:** State mutable (component ko aafnai memory). Props immutable (parent bata aako arguments).
4. **Lifting state up:** Jaba duita components lai same data chahinchha, common parent ma state rakhnu.
5. **Conditional rendering:** && ra ternary operator use garera state anusar UI dekhauna/lukauna sakincha.
6. **Props drilling is not always bad.** It makes data flow explicit. Use Context API only when drilling becomes too deep (5+ levels) - as done in this branch with `BookingContext`.
7. **useEffect for side effects.** Render pachi matra run huncha. Dependency array le kahile run garne control garcha.

---

## Running the Project

```bash
npm install        # Dependencies install garne
npm run dev        # Development server suru garne
npm build          # Production build garne
npm run lint       # Lint check garne
```

---

Happy coding!
