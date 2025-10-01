import React from "react";
import { CiCircleRemove } from "react-icons/ci";

class Addform extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      destination: "",
      image: "",
      description: "",
      map: "",
    };
  }
  render() {
    return (
      <div className="modal-window">
        <form>
          <div className="file-upload">
            <input
              id="fileInput"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  this.setState({ image: URL.createObjectURL(file) });
                }
              }}
            />
            <label htmlFor="fileInput">Choose photo</label>
            <div className="file-name">
              {this.state.image
                ? this.state.image.split("/").pop()
                : "File is not chosen"}
            </div>
          </div>
          <input
            placeholder="Destination"
            value={this.state.destination}
            onChange={(e) => this.setState({ destination: e.target.value })}
          />
          <textarea
            placeholder="Description"
            value={this.state.description}
            onChange={(e) =>
              this.setState({ description: e.target.value })
            }></textarea>
          <input
            placeholder="Google Maps link"
            value={this.state.map}
            onChange={(e) => this.setState({ map: e.target.value })}
          />

          <button
            type="button"
            onClick={() => {
              this.props.onAdd({
                destination: this.state.destination,
                image: this.state.image,
                description: this.state.description,
                map: this.state.map,
              });
                this.props.openForm();
            }}>
            Add Trip
          </button>
        </form>
        <CiCircleRemove onClick={this.props.openForm} className="close-btn" />
      </div>
    );
  }
}

export default Addform;
