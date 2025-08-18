/** @format */

import React from "react";
import type { AdminInfoList } from "./types";
type AdminInfoProps = {
  admin: AdminInfoList;
};
const AdminInfo: React.FC<AdminInfoProps> = ({ admin }) => {
  const { id, name, age, email, role, isActive } = admin;
  return (
    <div>
      <h2>Admin Information</h2>
      <p>ID: {id}</p>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>Role: {role}</p>
      <p>Status: {isActive ? "Active" : "Inactive"}</p>
    </div>
  );
};

export default AdminInfo;
