import React from "react";
import { paramsWithRouter } from "../utilities/paramsWithRouter";
import axios from "axios";

import ShowWeather from "./ShowWeather";
import { Link } from "react-router-dom";

class TripDetails extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isWeather: false,
      weather: null,
      loading: false,
      error: null,
    };
  }
  render() {
    const { id } = this.props.params;
    const trip = this.props.trips.find((trip) => trip.id === Number(id));
    return (
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#000",
        }}>
        <div
          style={{
            backgroundImage: `url(${trip.image})`,
            filter: "brightness(30%) blur(8px)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center",
            position: "absolute",
            top: 0,
            left: 0,
            width: "calc(100% + 20px)",
            height: "calc(100% + 20px)",
            pointerEvents: "none",
          }}
        />

        <div className="card_details">
          <div className="card_details_content">
            <h3>{trip.destination}</h3>
            <p>{trip.description}</p>
            <div style={{ width: "90%", height: "60%" }}>
              <iframe
                style={{ borderRadius: "15px" }}
                title="destination map"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBXYooGMy4UVD0S-pM9Ks-mV9iwgeVHiAk&q=${encodeURIComponent(
                  trip.destination + ", city"
                )}`}
                width="100%"
                height="100%"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
            <div className="buttons_container">
              <Link className="btn-back" to={`/`}>
                Main Page
              </Link>
              <button
                className="btn-back"
                onClick={() => this.showWeather(trip.destination)}>
                Show the weather now
              </button>
            </div>
          </div>

          {this.state.loading && <div className="spinner"></div>}
          {this.state.isWeather && (
            <ShowWeather
              error={this.state.error}
              weatherData={this.state.weather}
            />
          )}
        </div>
      </div>
      // </div>
    );
  }

  showWeather = async (city) => {
    this.setState({ loading: true });
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2f6eda8a8af558ce4ff7adf8d766b986`
      );
      console.log(res.data);
      this.setState({ isWeather: !this.state.isWeather });
      this.setState({ weather: res.data });
      this.setState({ loading: false });
    } catch {
      this.setState({
        error: "No data found",
        loading: false,
        isWeather: !this.state.isWeather,
      });
    }
  };
}

export default paramsWithRouter(TripDetails);
