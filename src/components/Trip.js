import React from "react";
import { Link } from "react-router-dom";
import { MdOutlineDeleteForever } from "react-icons/md";

class Trip extends React.Component {
  render() {
    return (
      <div className="card">
        {this.props.trip.loading ? (
          <div className="spinner"></div>
        ) : (
          <>
            <div className="card-buttons"></div>
            <Link to={`/trip/${this.props.trip.id}`} className="card-linkTo">
              <div className="card-content">
                <div className="card-image">
                  <img
                    src={this.props.trip.image}
                    alt={this.props.trip.destination}
                  />
                </div>
                <h3>{this.props.trip.destination}</h3>
                <p>
                  {this.props.trip.description
                    .split(" ")
                    .slice(0, 5)
                    .join(" ") +
                    (this.props.trip.description.split(" ").length > 5
                      ? "..."
                      : "")}
                </p>
              </div>
            </Link>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={this.props.trip.map}>
              Look at Google Map
            </a>
            <MdOutlineDeleteForever
              style={{
                position: "relative",
                fontSize: "24px",
                cursor: "pointer",
                background: "rgba(255,255,255,0.7)",
                borderRadius: "50%",
                padding: "4px",
                alignSelf: "self-end",
              }}
              onClick={() => this.props.onDelete(this.props.trip.id)}
            />
          </>
        )}
      </div>
    );
  }
}

export default Trip;
