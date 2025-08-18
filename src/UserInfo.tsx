/** @format */

import React from "react";
import type { info } from "./types";
type userinfo = {
  user: info;
};
const UserInfo: React.FC<userinfo> = ({ user }) => {
  const { id, name, age, email } = user;
  return (
    <div>
      <h2>User Information</h2>
      <p>ID: {id}</p>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
    </div>
  );
};

export default UserInfo;
