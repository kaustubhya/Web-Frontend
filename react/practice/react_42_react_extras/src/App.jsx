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

