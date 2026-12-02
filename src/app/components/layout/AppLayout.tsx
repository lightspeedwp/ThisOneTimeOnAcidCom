import { Outlet } from "react-router";
import HeaderV2 from "../common/HeaderV2";

export function AppLayout() {
  return (
    <div className="app-container">
      <HeaderV2 />
      <Outlet />
    </div>
  );
}
