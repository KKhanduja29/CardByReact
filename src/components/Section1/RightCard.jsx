import React from "react";
import RightCardContent from "./RightCardContent";

function RightCard(props) {
  return (
    <div className="h-full shrink-0 w-80 rounded-4xl overflow-hidden relative">
      <img
        src={props.img}
        className="w-full h-full object-cover"
      />
      <RightCardContent id={props.id} color={props.color} tag={props.tag}/>
    </div>
  );
}

export default RightCard;
