import { Outlet } from "react-router-dom";
import Nav from "./component/Nav/Nav";
import Footer from "./component/Footer/Footer";
import "./App.css";

function App() {
  return (
    <div className='app-layout'>
      <Nav />
      <main className='app-main'>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
