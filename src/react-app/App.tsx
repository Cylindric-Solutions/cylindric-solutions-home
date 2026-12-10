import cylindricLogo from "./assets/images/image-one.png"
import "./App.css";
import { Box } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import Header from "./header/Header";
import Footer from "./footer/Footer";

function App() {

	return (
		<BrowserRouter>
			<Header />
			<Routes>
				<Route path="/" element={<Home />} />
			</Routes>
			<Footer />
		</BrowserRouter>
	);
}

export default App;
