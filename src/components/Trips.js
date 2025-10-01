import React from "react";
import Trip from "./Trip";

class Trips extends React.Component {
  render() {
    return (
      <div className="cards_container">
        <div onClick={() => this.props.openForm()} className="card add-card">
          <button className="add-btn">
            + Add Trip
          </button>
        </div>
        {this.props.trips.map((trip) => {
          return (
            <Trip
              onDelete={this.props.onDelete}
              loading={this.props.loading}
              trip={trip}
              key={trip.id}
            />
          );
        })}
      </div>
    );
  }
}

export default Trips;
