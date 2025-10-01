import React from "react";
import axios from "axios";

class CityInfoSearch extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      img: "",
      description: "",
      mapLink: "",
    };
  }

  render() {
    return (
      <div
        onClick={async () => {
          const description = await this.addCityDes(this.props.cityInfo.name);
          console.log(description);
          const img = await this.addCityImg(this.props.cityInfo.name);
          const map = this.addMapLink(this.props.cityInfo.name);
          this.setState(
            { img: img, description: description, mapLink: map },
            () => {
              this.props.onAdd({
                image: this.state.img,
                destination: this.props.cityInfo.name,
                description: this.state.description,
                map: this.state.mapLink,
              });
            }
          );
        }}
        className="city_info">
        <h2>{this.props.cityInfo.name}</h2>
        <p>{this.props.cityInfo.country}</p>
      </div>
    );
  }

  addCityImg = async (city) => {
    try {
      const resImg = await axios.get(
        `https://api.unsplash.com/search/photos?query=${city}&client_id=R2KYxZkFZcgHLBDwjMxm9bJyEfWz1awsF7yTzTv7HYo`
      );
      return await resImg.data.results[0].urls.raw;
    } catch (err) {
      console.error("Image fetch error:", err);
    }
  };

  addCityDes = async (city) => {
    try {
      const resSum = await axios.get(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
          city
        )}`
      );

      return resSum.data.extract;
    } catch (err) {
      console.error("Wikipedia fetch error:", err);
    }
  };

  addMapLink = (city) => {
    const mapLink = "https://www.google.com/maps/place/" + city;
    return mapLink;
  };
}

export default CityInfoSearch;
