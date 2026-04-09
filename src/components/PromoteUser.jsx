import React from "react";

const PromoteUser = ({ name, role }) => {
  return (
    <>
      <h2>
        {name} promoted to Senior {role} 🚀
      </h2>
    </>
  );
};

export default PromoteUser;
