import React from "react";
import Room from "./Room";

function House(props) {
  return (
    <div>
      <h3>House Name: {props.name}</h3>

      {/* Calling the Room component */}
      <Room name="bedroom" houseName={props.name} />
    </div>
  );
}

export default House;
