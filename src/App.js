import React from "react";
import { BrowserRouter, useLocation } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Approutes from "./Routers/Approutes";
import "./Assets/Css/theme.css";
import "./Assets/Css/global.css";

function AppShell() {
  const { pathname } = useLocation();
  const isLoginPage = pathname === "/" || pathname === "/login";
  const hideFooter = isLoginPage || pathname === "/signup";

  return (
    <div className="tandora-app">
      <ScrollToTop />
      <Navbar minimalAuth={isLoginPage} />
      <Approutes />
      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
