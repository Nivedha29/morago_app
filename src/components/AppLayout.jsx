import React from "react";
import { Outlet } from "react-router-dom";
import PhoneFrame from "./PhoneFrame";

export default function AppLayout() {
  return (
    <PhoneFrame>
      <Outlet />
    </PhoneFrame>
  );
}
