import React from "react";

class ShowWeather extends React.Component {
  render() {
    const { weatherData } = this.props;

    console.log(this.props.error);
    if (!weatherData || this.props.error) {
      return (
        <div className="weather_container">
          <p style={{ textAlign: "center", margin: "50px" }}>
            No weather data available
          </p>
        </div>
      );
    }

    const {
      main: { temp, feels_like, humidity },
      weather,
      name,
    } = weatherData;

    const { main: condition, description, icon } = weather[0];

    return (
      <div className="weather_container">
        <h3>Weather Today</h3>
        <p>Weather in {name}</p>
        <div className="weather-main">
          <img
            className="weather_icon"
            src={`http://openweathermap.org/img/wn/${icon}@2x.png`}
            alt={description}
          />
          <p>
            <strong>Temperature:</strong> {(temp - 273.15).toFixed(1)} °C
          </p>
          <p>
            <strong>Feels like:</strong> {(feels_like - 273.15).toFixed(1)} °C
          </p>
          <p>
            <strong>Humidity:</strong> {humidity}%
          </p>

          <p>
            <strong>Condition:</strong> {condition}
          </p>
          <p>
            <strong>Description:</strong> {description}
          </p>
        </div>
      </div>
    );
  }
}

export default ShowWeather;
