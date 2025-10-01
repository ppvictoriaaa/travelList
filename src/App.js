import React from "react";
import Header from "./components/Header";
import Trips from "./components/Trips";
import Modal from "./components/Addform";
import paris from "./img/paris.jpg";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TripDetails from "./components/TripDetails";
import Sidebar from "./components/Sidebar";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.openForm = this.openForm.bind(this);
    this.addTrip = this.addTrip.bind(this);
    this.deleteTrip = this.deleteTrip.bind(this);

    this.state = {
      isAdd: false,
      trips: [
        {
          id: 1,
          destination: "Paris",
          image: paris,
          description: "amazing buildings, tasty coiusine",
          map: "https://maps.app.goo.gl/2WkdyYKsBVr4HwDR8",
        },
        {
          id: 2,
          destination: "Paris",
          image: paris,
          description: "amazing buildings, tasty coiusine",
          map: "https://maps.app.goo.gl/2WkdyYKsBVr4HwDR8",
        },
      ],
    };
  }
  render() {
    return (
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <div className="main_container">
                <Header param="Travel Wishlist" />
                <Trips
                  onDelete={this.deleteTrip}
                  loading={this.state.loading}
                  trips={this.state.trips}
                  openForm={this.openForm}
                />
                {this.state.isAdd && (
                  <div className="modal-overlay">
                    <Modal onAdd={this.addTrip} openForm={this.openForm} />
                  </div>
                )}
                <Sidebar onAdd={this.addTrip} />
              </div>
            }
          />
          <Route
            path="/trip/:id"
            element={<TripDetails trips={this.state.trips} />}
          />
        </Routes>
      </Router>
    );
  }

  openForm() {
    this.setState({ isAdd: !this.state.isAdd });
  }

  addTrip(trip) {
    const newTrip = { id: this.state.trips.length + 1, ...trip, loading: true };
    this.setState({ trips: [...this.state.trips, newTrip] }, () => {
      setTimeout(() => {
        this.setState((prev) => ({
          trips: prev.trips.map((t) =>
            t.id === newTrip.id ? { ...t, loading: false } : t
          ),
        }));
      }, 1000); // 1.5 секунди, можна менше
    });
  }

  editTrip(trip) {
    console.log(trip);
  }

  deleteTrip(id) {
    this.setState({
      trips: this.state.trips.filter((t) => {
        return t.id !== id;
      }),
    });
  }
}

export default App;
