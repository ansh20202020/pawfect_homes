import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Pets from "./components/Pets/Pets";
import Contact from "./components/Contact/Contact";
import PostPetForm from "./components/PostpetForm/PostPetForm";
import Admin from "./components/Admin/Admin"; 
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import { Auth0Provider } from "@auth0/auth0-react";

const domain = "dev-xtvbgva22tfmndj3.us.auth0.com";
const clientId = "DAqK8VtY72s1OrVPyVu9aLSqGmc5VE67";

const Layout = ({ children }) => (
  <>
    <Navbar title="PawfectHomes" />
    {children}
    <Footer title="PawfectHomes" />
  </>
);

function App() {
  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      redirectUri={window.location.origin}
    >
      <div className="app">
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <About />
              </Layout>
            }
          />
          <Route
            path="/pets"
            element={
              <Layout>
                <Pets />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route
            path="/postpetform"
            element={
              <Layout>
                <PostPetForm />
              </Layout>
            }
          />
          <Route
            path="/admin"
            element={
              <Layout>
                <Admin />
              </Layout>
            }
          />
        </Routes>
      </div>
    </Auth0Provider>
  );
}

export default App;
