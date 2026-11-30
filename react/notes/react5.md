# [How to Use TailwindCSS with React | The Complete React Course | Ep.43](https://www.youtube.com/watch?v=21E9M0NhqUA&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=44)

### Checkout this link here: [https://tailwindcss.com/docs/installation/using-vite](https://tailwindcss.com/docs/installation/using-vite)

Now in tailwind, it is good to sort the tailwind classes, for that, we can use this:

`npm install -D prettier prettier-plugin-tailwindcss`

---

# [NavLink in React | The Complete React Course | Ep.44](https://www.youtube.com/watch?v=2RvXYLrKuFA&list=PLfEr2kn3s-brb-vHE-c-QCUq-nFwDYtWu&index=45)

First we will use a normal react router dom, make some components and test routing:

We need react router dom

To install it, do `npm i react-router-dom`

Then main.jsx

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Contact_Us from "./components/Contact_Us.jsx";
import About_Us from "./components/About_Us.jsx";
import Home from "./components/Home.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About_Us />
      },
      {
        path: '/contact',
        element: <Contact_Us />
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

```

Now to keep the header intact across all pages, use Outlet in App.jsx

```jsx
import Header from './components/Header'
import './App.css'
import { Outlet } from 'react-router-dom'

function App() {

  return (
    <>
    <Header />
    <Outlet />
    <h1 className="font-bold text-amber-600">Hi Bro</h1>

    </>
  )
}

export default App
```

Now the components code

```jsx

const Contact_Us = () => {
  return (
    <>
      <h1>Contact Us at <a href="https://www.youtube.com" target="_blank">KSD SITE</a></h1>
    </>
  );
};

export default Contact_Us;
```

```jsx

const About_Us = () => {
  return (
    <>
      <h1>About Us</h1>
    </>
  );
};

export default About_Us;
```

```jsx

const Home = () => {
  return (
    <h1>
      Welcome to my website
    </h1>
  )
}

export default Home

```

Now we notice, the site is reloading every time we click on a link and go to a new component, to remove the reload, replace the `<a href=""></a>` with `<Link to=""></Link>`

---

Now we notice, even though we are visiting to a new component, it is not getting reflected in header, all look the same.

To solve this, we can use Navlink instead of Link, this will do 2 things:

- put `class="active"` on the current link
- also put an `aria-current="page"` attribute showing which link is currently active

Using any one of these, we can now style links


```jsx
import reactLogo from "../assets/react.svg";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className="flex items-center justify-between bg-gray-800 px-4 py-4 text-white md:px-8">
        <img src={reactLogo} alt="logo" />
        <ul className="flex gap-4">
          <li>
            <NavLink
             to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact Us</NavLink>
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;

```

In App.css

```css
[aria-current="page"] {
   color: #22c55e;
   font-weight: bold;
   text-decoration: underline;
 }
```

or

```css
a.active {
   color: #22c55e;
   font-weight: bold;
   text-decoration: underline;
 }
```

See the output now, active links are highlighted

Now what if we need to use tailwindcss

But how?? Output is conditional

For that we will use a function. 

So remove all from App.css

```jsx
import reactLogo from "../assets/react.svg";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <>
      <header className="flex items-center justify-between bg-gray-800 px-4 py-4 text-white md:px-8">
        <img src={reactLogo} alt="logo" />
        <ul className="flex gap-4">
          <li>
            <NavLink
            className={({ isActive }) => isActive ? "text-red-500 font-bold underline" : ''}
             to="/">Home</NavLink>
          </li>
          <li>
            <NavLink   className={({ isActive }) => isActive ? "text-red-500 font-bold underline" : ''} to="/about">About Us</NavLink>
          </li>
          <li>
            <NavLink className={({ isActive }) => isActive ? "text-red-500 font-bold underline" : ''} to="/contact">Contact Us</NavLink>
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;
```

So isActive is a property inside this function, hence we de-structure it. Then see if isActive is true, apply the needed css then

Now some general styling

---

# [Create Pop-up Using React Portal | The Complete React Course | Ep.45](https://www.youtube.com/watch?v=aIzNpTE3Or0&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=46)

```jsx
export default function Modal({ isOpen, setIsOpen }) {
  return (
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black/40 px-4 ${isOpen ? "" : "hidden"}`}
      onClick={() => setIsOpen(false)}
    >
      <div className="max-w-2xl grow rounded-lg bg-white p-4 shadow-lg" onClick={(e) => e.stopPropagation()}>
        <div className="text-xl font-bold text-black">Sign In</div>
        <div className="-mx-4 my-3 flex flex-wrap gap-4 border-y px-4 py-4">
          <input
            placeholder="Username"
            className="grow rounded border border-gray-600 px-2 py-1 text-black"
            type="text"
          />
          <input
            placeholder="Password"
            className="grow rounded border border-gray-600 px-2 py-1 text-black"
            type="password"
          />
        </div>
        <div className="flex justify-end gap-4">
          <button
            className="rounded-md bg-gray-300 px-6 py-2 font-semibold hover:bg-gray-400/80 active:bg-gray-400/60"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </button>
          <button className="rounded-md bg-blue-300 px-6 py-2 font-bold text-black hover:bg-blue-400/80 active:bg-blue-400/60">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
```

React Portals provide a first-class way to render child components into a DOM node that exists entirely outside the DOM hierarchy of the parent component. This behaves like an "escape hatch" or a teleportation device for your HTML structure. It allows you to maintain clean React component relationships while controlling precisely where elements display in the real DOM.

### Why Use Portals?

- When you render a component normally, it nests inside its nearest parent DOM node. This causes severe UI bugs when a parent element has CSS overflow: hidden or restrictive z-index properties.

- Overflow issues: Modals, dropdowns, or tooltips will cut off visually if a parent crops its content.

- Stacking context: Elements might get buried beneath other elements regardless of how high you set the z-index. By using a portal, you can render UI overlays directly at the root of the document structure (like body), ensuring they break out of parent layout limitations.

Now here we use portals for popup, so even though the popup is written inside the li, it is rendered inside popup.

First, to make the modal reusable, we will make introduce props, like header, footer and children

Modal.jsx

```jsx
import { createPortal } from "react-dom";

export default function Modal({ isOpen, setIsOpen, header, footer, children }) {
  return createPortal(
    <div
      className={`fixed inset-0 flex items-center justify-center bg-black/40 px-4 ${isOpen ? "" : "hidden"}`}
      onClick={() => setIsOpen(false)}
    >
      <div
        className="max-w-2xl grow rounded-lg bg-white p-4 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {header}
        <div className="-mx-4 my-3 flex flex-wrap gap-4 px-4 py-4">
          {children}
        </div>
        {footer}
      </div>
    </div>,
    document.getElementById("portal"),
  );
}

```

Header.jsx

Then we will call them in header like this:

```jsx
import reactLogo from "../assets/react.svg";
import { NavLink } from "react-router-dom";
import Modal from "./Modal";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className="flex items-center justify-between bg-gray-800 px-4 py-4 text-white md:px-8">
        <img src={reactLogo} alt="logo" />
        <ul className="flex gap-4">
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/about"
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "font-bold text-red-500 underline" : ""
              }
              to="/contact"
            >
              Contact Us
            </NavLink>
          </li>
          <li>
            <button onClick={() => setIsOpen(true)}>Sign In</button>
            {/* Modal with props that make it re-usable */}
            <Modal
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              header={
                <div className="text-xl font-bold text-black">Sign In</div>
              }
              footer={
                <div className="flex justify-end gap-4">
                  <button
                    className="rounded-md bg-gray-300 px-6 py-2 font-semibold hover:bg-gray-400/80 active:bg-gray-400/60"
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </button>
                  <button className="rounded-md bg-blue-300 px-6 py-2 font-bold text-black hover:bg-blue-400/80 active:bg-blue-400/60">
                    Sign In
                  </button>
                </div>
              }
            >
              <input
                placeholder="Username"
                className="grow rounded border border-gray-600 px-2 py-1 text-black"
                type="text"
              />
              <input
                placeholder="Password"
                className="grow rounded border border-gray-600 px-2 py-1 text-black"
                type="password"
              />
            </Modal>
            {/* keep children inside the modal tags */}
          </li>
        </ul>
      </header>
    </>
  );
};

export default Header;

```


Similarly just like header.js above, here is a popup as a resuable component, being used in Contact_Us page

```jsx
import { useState } from "react";
import Modal from "./Modal";

const Contact_Us = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <h1 className="text-center text-4xl font-bold">
        Contact Us at{" "}
        <a
          href="https://www.youtube.com"
          target="_blank"
          className="text-4xl text-blue-800 underline"
        >
          KSD SITE
        </a>
      </h1>

      <button
        onClick={() => {
          setIsOpen(true);
        }}
      >
        Open Popup
      </button>
      <Modal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        header={<p className="text-2xl font-bold text-red-400">Hiii</p>}
        footer={
          <div className="flex justify-end">
            <button
              onClick={() => setIsOpen(false)}
              className="rounded bg-slate-300 px-4 py-2 font-bold"
            >
              Ok
            </button>
          </div>
        }
      >
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates
          nam dolorem maiores architecto quisquam voluptate numquam adipisci
          sunt dignissimos temporibus. Consequuntur enim, minima aut quia
          debitis officiis quis reiciendis nisi!
        </p>
      </Modal>
    </>
  );
};

export default Contact_Us;
```

App.jsx

```jsx
import Header from "./components/Header";
import "./App.css";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <main className="px-4 py-4 md:px-8">
        <Outlet />
        <h1 className="font-bold text-amber-600">Hi Bro</h1>
      </main>
    </>
  );
}

export default App;

```

index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link href="/src/index.css" rel="stylesheet">
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>react_42_react_with_tailwindcss</title>
  </head>
  <body>
    <div id="root"></div>
     <!-- Using portals here -->
    <div id="portal"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

# [Code Splitting and Lazy Loading in React | React.lazy & Suspense | The Complete React Course | Ep.46](https://www.youtube.com/watch?v=fzLTHk4wr6E&list=PLfEr2kn3s-brb-vHE-c-QCUq-nFwDYtWu&index=47)

Lazy Loading is used when our react app is consisting of multiple pages and those pages start getting heavy.

Now for example, when in production, our vite, which is a bundler only serves one html file, one css file and one js file along with icons and images.

It'll not serve multiple files, all files are compressed into one. Now say someone never opens the Contact Us page, then why load it at the start, hence we use lazy loading and code splitting. It will only load the code of Contact Us when we visit that page.

Here is how we execute lazy loading:

main.jsx

```jsx
import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Contact_Us from "./components/Contact_Us.jsx";
import About_Us from "./components/About_Us.jsx";
import Home from "./components/Home.jsx";

const Contact_Us = lazy(() => import('../src/components/Contact_Us.jsx'))

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About_Us />
      },
      {
        path: '/contact',
        element: (
          <Suspense fallback={<h2>Loading...</h2>}>
            <Contact_Us />
          </Suspense>
        ),
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

```

Now when we do `npm run build`, it will make a separate js file of Contact_Us

Either wrap Contact_Us in suspense or outlet in suspense


```jsx
import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Contact_Us from "./components/Contact_Us.jsx";
// import About_Us from "./components/About_Us.jsx";
// import Home from "./components/Home.jsx";

const Contact_Us = lazy(() => import('../src/components/Contact_Us.jsx'))
const About_Us = lazy(() => import('../src/components/About_Us.jsx'))
const Home = lazy(() => import('../src/components/Home.jsx'))


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About_Us />
      },
      {
        path: '/contact',
        element: (
            <Contact_Us />
        ),
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

```

App.jsx
```jsx
import Header from "./components/Header";
import "./App.css";
import { Outlet } from "react-router-dom";
import { Suspense } from "react";

function App() {
  return (
    <>
      <Header />
      <main className="px-4 py-4 md:px-8">
        <Suspense fallback={<h2 className="text-xl">Loading...</h2>}>
          <Outlet />
        </Suspense>
        <h1 className="font-bold text-amber-600">Hi Bro</h1>
      </main>
    </>
  );
}

export default App;

```

--- 
Now suppose you exported a component via a name (did not use default). You can handle it in lazy loading like this:

```jsx
export const Home = () => {
  return <h1>Home</h1>;
};
```

Here we did not use default, but keep syntax like this for named components

main.jsx -> See home

```jsx
import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import Contact_Us from "./components/Contact_Us.jsx";
// import About_Us from "./components/About_Us.jsx";
// import Home from "./components/Home.jsx";

const Contact_Us = lazy(() => import('../src/components/Contact_Us.jsx'))
const About_Us = lazy(() => import('../src/components/About_Us.jsx'))
const Home = lazy(() =>
  import("./components/Home.jsx").then((module) => ({
    default: module.Home,
  }))
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>404 Not Found</h1>,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: <About_Us />
      },
      {
        path: '/contact',
        element: (
            <Contact_Us />
        ),
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

```

Now this was normal page loading via lazy loading.

What if we were to load large functions or large data:

We'll see one eg. for large data

About_Us.jsx

```jsx
import { useState } from "react";



const About_Us = () => {
  const [todosList, settodosList] = useState([]);
  return (
    <>
      <button onClick={() => import("../data.js").then((module) => settodosList(module.todos))}>Load Data</button>
      <h1 className="text-4xl font-bold text-center">About Us</h1>
      <ul>
        {todosList.map((todo) => (
          <li key={todo.id} className="text-lg font-semibold">
            {todo.title}
          </li>
        ))}
      </ul>
    </>
  );
};

export default About_Us;
```

Now, here also it is a named export in data.js `export const todos = []`, no default export.

---

# [Class Components in React | The Complete React Course | Ep.47](https://www.youtube.com/watch?v=gKs1J6RIGpg&list=PLfEr2kn3s-brb-vHE-c-QCUq-nFwDYtWu&index=48)

This is how a basic class component in react looks like

```jsx
import { Component } from "react";

class Old_Counter_Class extends Component {
    render() {
        return (
            <h1>Old Counter</h1>
        )
    }
}

export default Old_Counter_Class;
```

This `Component` is also a class for react, from which we extend

Now one thing which is a drawback of class component is.... we will use `this` a lot here, it is the reason why we moved on to functional components.

Now for state updation, we will use a `constructor()` method

```jsx
import { Component } from "react";

class Old_Counter_Class extends Component {
    constructor(props) {
        console.log("Constructor Method Called First");
        super(props);
        this.state = {
            count: 0,
            count2: 0
        }
    }
    render() {
        console.log("Render Method Called After Constructor");
        // props coming here
        const { name } = this.props;
        // alternatively, if not destructured, this.props.name can be used to access the prop value
        console.log(this);
        console.log(this.props);
        return (
            <>
                <h1>{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <button className="bg-blue-400 px-4 py-1" onClick={() => this.setState({ count: this.state.count - 1 })}>Count Decrease</button>
                    <h2>{this.state.count}</h2>
                    <button className="bg-blue-400 px-4 py-1" onClick={() => this.setState({ count: this.state.count + 1 })}>Count Increase</button>
                </div>
                <div className="flex items-center gap-4 mt-6">
                    <button className="bg-blue-400 px-4 py-1" onClick={() => this.setState({ count2: this.state.count2 - 1 })}>Count2 Decrease</button>
                    <h2>{this.state.count2}</h2>
                    <button className="bg-blue-400 px-4 py-1" onClick={() => this.setState({ count2: this.state.count2 + 1 })}>Count2 Increase</button>
                </div>
            </>

        )
    }
}

export default Old_Counter_Class;
```

Now new question, if we update count2 state, normally in function component, we would have to mention the status of count 1 state too, but in class component we need not do it, as it updates the state of count 2 only. This creates confusion among all regarding the class components.

Also instead of always writing `this.state.count` and `this.state.count2`, we can destructure them and then use `count` and `count2` normally.

Also, to access props inside the constructor via, this, we pass props inside the constructor and super keyword too

#### Lastly always remember, constructor method is called first, then render method is called. See code, console.logs when you run it.

---

# [Lifecycle Methods in React | The Complete React Course | Ep.48](https://www.youtube.com/watch?v=qC4CJ3hBvWE&list=PLfEr2kn3s-brb-vHE-c-QCUq-nFwDYtWu&index=49)

The complete cycle of mounting of components to updating and then unmounting after it has done its job is called Lifecycle of a component.

It has 3 stages:

![](./Life_Cycle.png)

1. Mounting
2. Updating
3. Unmounting

1. componentDidMount()
- This method is called once, immediately after the component is rendered (mounted) to the DOM.
- Used for accessing DOM elements, making API calls, setting up event listeners, and initializing external libraries.
- Similar to useEffect(() => {}, []) in functional components.

2. componentDidUpdate()
- This method is called after the component updates, whenever its state or props change.
- Used to perform operations after an update, such as making API calls based on changed props or state, or updating the DOM.
- Similar to useEffect() with dependencies in functional components.

3. componentWillUnmount()
- This method is called just before the component is removed from the DOM.
- Used for cleanup operations, such as clearing timers, removing event listeners, cancelling subscriptions, and aborting ongoing API requests.
- Similar to the cleanup function returned by useEffect() in functional components.

Quick comparison

| Class Component	| Functional Component |
| -----| ------ |
| componentDidMount()	| useEffect(() => {}, []) |
| componentDidUpdate() |	useEffect() with dependencies |
| componentWillUnmount() |	useEffect() cleanup function |

Important: componentDidUpdate() does not run after the initial render, whereas useEffect() runs after the initial render as well.

---

# [Binding of "this" Keyword in Event Handlers | The Complete React Course | Ep.49](https://www.youtube.com/watch?v=pbiTm0vSa6k&list=PLfEr2kn3s-brb-vHE-c-QCUq-nFwDYtWu&index=50)

Arrow functions run fine but normal functions have been causing some error.

In arrow functions, there are no `this` of their own, instead they take it from their parent.

It is not the case in normal functions.

To counter this, we use binding in `this` keyword

see code in `Old_Counter_Class2.jsx` in `react_42_react_extras`

```jsx
<button className="bg-blue-400 px-4 py-1" onClick={function() { this.setState({ count: this.state.count + 1 }) }.bind(this)}>Count Increase</button>
```
{/* used binding here */}

## JavaScript: call(), apply() and bind() Methods
In JavaScript, call(), apply(), and bind() are used to control the value of this inside a function.

All three methods allow us to explicitly specify which object should be treated as this when a function is executed.
1. call()
- The call() method invokes a function immediately.
- It allows us to explicitly pass the object that should be referenced by this.
- Additional arguments are passed individually, separated by commas.

Syntax:
`functionName.call(thisArg, arg1, arg2, ...);`


Example:
```jsx
const person = {
    name: "John"
};

function greet(age) {
    console.log(`Hello, I am ${this.name} and I am ${age}`);
}

greet.call(person, 25);
```

Output:
`Hello, I am John and I am 25`


2. apply()
- The apply() method works similarly to call().
- It invokes the function immediately while explicitly setting the value of this.
- The difference is that arguments are passed as an array rather than individually.

Syntax:
`functionName.apply(thisArg, [arg1, arg2, ...]);`


Example:
```jsx
const person = {
    name: "John"
};

function greet(age, city) {
    console.log(`Hello, I am ${this.name}, ${age}, from ${city}`);
}

greet.apply(person, [25, "Hyderabad"]);
```

Output:
`Hello, I am John, 25, from Hyderabad`


3. bind()
- The bind() method does not execute the function immediately.
- Instead, it returns a new function with this permanently bound to the specified object.
- The returned function can be executed later.
- Arguments can also be passed while binding or when invoking the returned function.

Syntax:
`const newFunction = functionName.bind(thisArg, arg1, arg2, ...);`


Example:
```jsx
const person = {
    name: "John"
};

function greet(age) {
    console.log(`Hello, I am ${this.name} and I am ${age}`);
}

const newGreet = greet.bind(person, 25);

newGreet();
```

Output:
`Hello, I am John and I am 25`



Difference between call(), apply() and bind()

|Feature	|call()|	apply()	|bind()|
|---|---|---|---|
|Executes |immediately|	Yes|	Yes|	No
|Sets this	|Yes|	Yes|	Yes|
|Arguments	|Individually|	As an array	|Individually|
|Returns	|Function result|	Function result	|New function|

Easy way to remember
- call() → Execute now, arguments separated by commas.
- apply() → Execute now, arguments passed as an array.
- bind() → Create a new function and execute it later.

Interview tip: All three methods are commonly used when we want to borrow a method from one object and execute it using another object's properties.

---

# [Higher-Order Components In React | The Complete React Course | Ep.50](https://www.youtube.com/watch?v=rl88xVwMFwE&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=51)

Higher Order components are used more with class components. They keep the re-usable piece of code at one place and with higher order components, we can share that re-usable piece of code to different components.

Nowadays for function components, that work is currently done by hooks.

Eg.

```jsx
// used in the 'this' keyword video, video 49
import { Component } from "react";

class Hover_Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        }
    }

    render() {
        return (
            <>
                <h1 id="counter-title">{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <h2 className="bg-gray-200 px-4 py-1 cursor-pointer" onMouseEnter={function() { this.setState({ count: this.state.count + 1 }) }.bind(this)}>{this.state.count}</h2>
                    {/* used binding here */}
                </div>
            </>

        )
    }
}

export default Hover_Counter;
```

```jsx
// used in the 'this' keyword video, video 49
import { Component } from "react";

class Click_Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        }
        this.timerId = null
        console.log("Constructor Method Called First");

    }

    render() {
        console.log("Render Method Called After Constructor");
        // props coming here
        const { name } = this.props;
        // alternatively, if not destructured, this.props.name can be used to access the prop value
        console.log(this);
        console.log(this.props);
        return (
            <>
                <h1 id="counter-title">{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <h2 className="bg-gray-200 px-4 py-1 cursor-pointer" onClick={function() { this.setState({ count: this.state.count + 1 }) }.bind(this)}>{this.state.count}</h2>
                    {/* used binding here */}
                </div>
            </>

        )
    }
}

export default Click_Counter;
```

I have 2 code blocks, one increases the count on clicking and other on hovering(mouse enter).

Now both of them do same task, repeating themselves, so why not use a higher order function.

Higher order component:
-  name starts with `with`
- is a function which accepts other components as parameters
- does some modification and returns a new component

So we will work with ClickCounter, use a withCounter as a higher order component on it and then make it re-usable.

So Click Counter goes to Home.jsx via withCounter as its parent

---

# [Build your own React.js Library | The Complete React Course | Ep.51](https://www.youtube.com/watch?v=yYDWtNu0kmw&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=52)

See react_43_making_react/deconstructing-react

See these files:
- App.css
- App.jsx
- React-DOM-Render.jsx
- React.jsx
- index.html

---

# [Recreating useState Hook | The Complete React Course | Ep.52](https://www.youtube.com/watch?v=LSD_d4_4bQE&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=53)

See react_43_making_react/deconstructing-react

See these files:
- App2.css
- App2.jsx
- React-DOM-Render.jsx
- React.jsx
- index.html

---

# [Virtual DOM, Reconciliation and Diffing Algorithm in React | The Complete React Course | Ep.53](https://www.youtube.com/watch?v=jiziEC8dPSE&list=PLfEr2kn3s-bqpPUbeTZP6iRXTxTLwNB7F&index=54)

### Virtual DOM, Reconciliation and Diffing Algorithm in React
These three concepts are closely interconnected and are fundamental to understanding how React works internally.

Since you have been building your own version of React using createElement(), a custom render() function and useState(), we can also relate these concepts to your implementation.

1. Real DOM (Document Object Model)
Before understanding the Virtual DOM, we need to understand the Real DOM.

Whenever a browser loads an HTML document, it converts the HTML into a tree-like structure of objects known as the DOM.

Consider the following HTML:

```html
<div id="root">
    <h1>Hello World</h1>
    <p>Welcome to React</p>
    <button>Click Me</button>
</div>
```

![](./DOM.png)

Using JavaScript, we can directly manipulate these DOM elements.

```js
const heading = document.querySelector("h1");

heading.textContent = "Hello JavaScript";
```

What is the problem with Real DOM manipulation?
Whenever we modify the DOM, the browser may need to perform several operations:

![](./DOM2.png)

Not every DOM modification triggers all these operations. Browsers also optimize and batch many updates. However, unnecessary DOM manipulation can become expensive in large applications.

Imagine an application containing 10,000 DOM elements. If only one element changes, recreating all 10,000 elements would be extremely inefficient.

React helps us manage such updates declaratively.

2. Virtual DOM
The Virtual DOM is an in-memory JavaScript representation of the desired UI, which React uses to determine how the actual DOM should be updated.

It is not the actual DOM, and it is not directly displayed on the browser.

Consider the following JSX:

```jsx
const element = (
    <div id="container">
        <h1>Hello World</h1>
        <p>Welcome to React</p>
    </div>
);
```

Conceptually, this gets converted into something like:

```js
const element = {
    type: "div",
    props: {
        id: "container",
        children: [
            {
                type: "h1",
                props: {
                    children: "Hello World"
                }
            },
            {
                type: "p",
                props: {
                    children: "Welcome to React"
                }
            }
        ]
    }
};
```

These are ordinary JavaScript objects describing what the UI should look like.

This is similar to what you have been creating in your custom React.createElement() function.

![](./DOM3.png)

### Real DOM vs Virtual DOM

| Real DOM	| Virtual DOM |
| ---- | ---- |
| Browser-managed DOM objects	| JavaScript representation of UI
| Directly involved in displaying UI |	Not directly displayed
| Updates may trigger browser rendering work	| Object changes do not directly trigger browser rendering work
| Manipulated using DOM APIs	| Created and processed by React
| document.createElement() |	React.createElement() or JSX

### Reconciliation
Reconciliation is the process through which React determines how to update the existing UI based on a newly rendered description of the UI.

During this process, React determines:
- Which elements have changed.
- Which elements can be reused.
- Which elements need to be created.
- Which elements need to be removed.
- Which component states should be preserved or reset.

![](./Reconciliation.png)

Reconciliation is the overall process, whereas diffing is the comparison technique used within that process.

### Diffing Algorithm
The Diffing Algorithm is the technique React uses to compare the newly rendered elements with the existing tree and determine what has changed.

React's diffing approach is based primarily on two assumptions:
1. Elements of different types produce different trees.
2. Developers can identify stable child elements using the key prop.

Important -> using `keys` help a lot in making the diffing algorithm faster

| Re-rendering	| DOM updating |
| ----- | -------- |
| Executes component functions	| Modifies actual DOM nodes
| Produces new React elements	| Applies necessary changes
| Happens during render phase	| Happens during commit phase
| May result in no DOM changes	| Changes the actual DOM

The main advantage of React is that you do not have to manually manage thousands of DOM elements and their dependencies as application complexity increases.

You describe what the UI should look like, and React determines how to update it.

This is known as declarative programming.

The easiest way to remember the three main concepts:
Virtual DOM describes what the UI should look like. The Diffing Algorithm identifies what has changed. Reconciliation determines how the existing UI should be updated, and the commit phase applies those changes.