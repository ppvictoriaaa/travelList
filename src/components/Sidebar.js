import React from "react";
import axios from "axios";

import CityInfoSearch from "./CityInfoSearch";

class Sidebar extends React.Component {
  constructor(props) {
    super(props);
    this.typingTimeout = null;

    this.state = {
      searchCitiesList: [
        {
          name: "Kyiv",
          country: "Ukraine",
        },
        {
          name: "Kyiv",
          country: "Ukraine",
        },
        {
          name: "Kyiv",
          country: "Ukraine",
        },
      ],
    };
  }

  handleInputChange = (e) => {
    const value = e.target.value;

    clearTimeout(this.typingTimeout);

    this.typingTimeout = setTimeout(() => {
      this.findCity(value);
    }, 800);
  };
  render() {
    return (
      <div className="sidebar">
        <div className="input_container">
          <input
            onChange={this.handleInputChange}
            type="text"
            placeholder="enter city"
          />
        </div>
        <div className="cities_container">
          {this.state.searchCitiesList.map((cityInfo, key) => {
            return (
              <CityInfoSearch
                onAdd={this.props.onAdd}
                cityInfo={cityInfo}
                key={key}
              />
            );
          })}
        </div>
      </div>
    );
  }

  findCity = async (prefix) => {
    if (!prefix) return;
    const options = {
      method: "GET",
      url: "https://wft-geo-db.p.rapidapi.com/v1/geo/cities",
      params: {
        namePrefix: prefix,
        limit: 10,
        minPopulation: 80000,
        types: "city",
      },
      headers: {
        "X-RapidAPI-Key": "8fb9974c4emsh6b6a3616f60d838p136c61jsnfbab55a25780",
        "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
      },
    };

    const res = await axios.request(options);
    if (res.data.data.length === 0) {
      this.setState({ searchCitiesList: [{ name: "No cities found" }] });
      return;
    }
    this.setState({ searchCitiesList: res.data.data });
    console.log(res.data.data);
  };
}

export default Sidebar;
