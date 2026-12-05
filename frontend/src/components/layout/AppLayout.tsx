import {Outlet} from "react-router-dom";
import LeftBarComponent from "./LeftBarComponent.tsx";
import TopBarComponent from "./TopBarComponent.tsx";

export default function AppLayout() {
    //todo : check if org exists, if true then continue else return 404 page

    return (
        <div className={"bg-bg h-screen w-screen"}>
            <TopBarComponent />
            <div className={"h-[92vh] w-screen flex"}>
                <LeftBarComponent />
                <Outlet />
            </div>
        </div>
    )
}