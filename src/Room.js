import React from "react";

function Room(props) {
  return (
    <div>
      <p>
        Room: {props.name} — located in the <strong>{props.houseName}</strong> house.
      </p>
    </div>
  );
}

export default Room;
