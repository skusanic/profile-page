import React from "react";

export class ProfileCard extends React.Component {
  render() {
    return (
      <p>
        <p>Name: {this.props.name} </p>
        <p>Age: {this.props.age}</p>
        <p>Email: {this.props.email}</p>
      </p>
    );
  }
}
