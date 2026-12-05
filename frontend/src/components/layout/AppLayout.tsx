import {Outlet} from "react-router-dom";

export default function AppLayout() {
    //todo : add topbar

    return (
        <div className={"bg-bg h-screen"}>
            <Outlet />
        </div>)
}