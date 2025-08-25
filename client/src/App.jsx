import { Switch, Route } from "wouter";
import Home from "./pages/home";
//import Login from "./pages/login";
//import Register from "./pages/register";
//import Dashboard from "./pages/dashboard";
import { AboutUs } from "./pages/AboutUs";
import { Services } from "./pages/Services";
import { Features } from "./pages/Features";
import { ContactUs } from "./pages/ContactUs";

import Navigation from "./components/Navigation";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        
        <Route path="/about" component={AboutUs} />
        <Route path="/services" component={Services} />
        <Route path="/features" component={Features} />
        <Route path="/contact" component={ContactUs} />
        
      </Switch>
    </div>
  );
}

export default App;