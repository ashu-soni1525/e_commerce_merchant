import React from "react";
import errorIcon from "assets/icons/error.svg";
const OImage = ({ src, fallbackUrl, ...rest }) => {
  return (
    <>
      <img
        loading="lazy"
        src={src}
        onError={({ currentTarget }) => {
          currentTarget.onerror = null; // prevents looping
          currentTarget.src = fallbackUrl || errorIcon;
        }}
        {...rest}
      />
    </>
  );
};

export default OImage;
