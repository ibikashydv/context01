import {Outlet} from "react-router";

function Appshell()
{
    return <div className="app-shell">
        <Navbar/>
        <Outlet/>
    </div>
}

export default Appshell;