import {Link, useNavigate} from "react-router-dom";
import "./Sidebar.css";
import { IoMdHome } from "react-icons/io";
import { MdContentPaste } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { CgHashtag } from "react-icons/cg";
import { SiGoogleanalytics } from "react-icons/si";
import { IoSettingsSharp } from "react-icons/io5";

function Sidebar() {
    const navigate = useNavigate();

    return(
        <>
        <h2 className="ws">POSTFOLIO</h2>
        <ul className="list">
            <li className="sub-list"> <IoMdHome /> <span> Dashboard</span></li>
            <li className="sub-list"> <MdContentPaste /><span> Content Calender</span></li>
            <li className="sub-list"> <SlCalender /><span> Content Planner</span></li>
            <li className="sub-list"> <CgHashtag /><span> Hashtag Manager</span></li>
            <li className="sub-list"> <SiGoogleanalytics /><span> Analytics</span></li>
            <li className="sub-list"> <IoSettingsSharp /><span> Settings</span></li>
        </ul>

        </>
    )
}
export default Sidebar;