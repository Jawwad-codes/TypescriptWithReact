/** @format */

import React, { use } from "react";
import Button from "./Button";
import UserInfo from "./UserInfo";
import AdminInfo from "./AdminInfo";
import type { info, AdminInfoList } from "./types";
import Form from "./Form";

const App = () => {
  const user: info = {
    id: 1,
    name: "John Doe",
    age: 30,
    email: "jawwadnadeem78@gmail.com",
  };
  const admin: AdminInfoList = {
    id: 2,
    name: "Admin User",
    age: 35,
    email: "",
    role: "admin",
    isActive: true,
  };
  return (
    <>
      <Form />
    </>
  );
};

export default App;
