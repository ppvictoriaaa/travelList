import React from "react";

class Header extends React.Component {
  render() {
    return (
      <header className="header">
        <div>{this.props.param}</div>
      </header>
    );
  }
}

export default Header;
