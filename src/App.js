import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Header from "./componet/Header";
import Mainheader from "./componet/Mainheader";
import BannerSlider from "./componet/BannerSlider";
import Allmovies from "./componet/Allmovies";
import Moviedatails from "./componet/Moviedatails";
import BookingPage from "./componet/BookingPage";
import SeatBooking from "./componet/SeatBooking";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

function Layout() {
  const location = useLocation();

  return (
    <>
      <Header />
      <Mainheader />

      {location.pathname === "/" && (
        <BannerSlider />
      )}

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={<Allmovies />}
        />

        {/* Movie Details */}
        <Route
          path="/movie/:id"
          element={<Moviedatails />}
        />

        {/* Show Slots Page */}
        <Route
          path="/booking/:id"
          element={<BookingPage />}
        />

        {/* Seat Selection Page */}
        <Route
          path="/seat-booking/:id/:slotId"
          element={<SeatBooking />}
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Layout />
      </div>
    </BrowserRouter>
  );
}

export default App;