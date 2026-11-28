import React from "react";

// Split text on line breaks and turn each one into a <br />.
export default text => {
  const regex = /(\n)/g;
  return text.split(regex).map((line, i) => (line.match(regex) ? <br key={i} /> : line));
};
