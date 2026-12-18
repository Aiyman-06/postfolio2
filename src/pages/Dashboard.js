import "./Dashboard.css";
import { FaSearch } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import Sidebar from "../component/Sidebar";
import { HiMiniSparkles } from "react-icons/hi2";
import { LuStickyNote } from "react-icons/lu";
import { FaRegClock } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { GiSandsOfTime } from "react-icons/gi";
import { VscGraph } from "react-icons/vsc";
import { VscTriangleRight } from "react-icons/vsc";
import { SlCalender } from "react-icons/sl";

function Dashboard() {
    return (
        <>
            <section className="dashboard">
                <div className="container">
                    <div className="db-main">
                        <div className="down">
                            <div className="left-db">
                                <Sidebar />
                            </div>
                            <div className="right-db">
                                <div className="first">

                                    <div className="heading">
                                        <h2 className="greeting">Hello, Creator! <HiMiniSparkles /></h2>
                                        <p>Plan, organize, manage and track all your social media content <br /> in one creative space.</p>

                                    </div>
                                </div>
                                <div className="second">
                                    <div className="one">
                                        <div className="conh">
                                            <LuStickyNote className="con1" />
                                            <h3> Total Content </h3>
                                        </div>
                                        <div className="conh2"> 
                                            <p>24</p>
                                        </div> 
                                    </div>
                                    <div className="two">
                                        <div className="conh">
                                            <FaRegClock className="con2" />
                                            <h3>In Progress </h3>
                                        </div>
                                        <div className="conh2"> 
                                            <p>08</p>
                                        </div> 
                                    </div>
                                    <div className="three">
                                        <div className="conh">
                                            <GiSandsOfTime className="con3" />
                                            <h3>Remaining </h3>
                                        </div>
                                       <div className="conh2"> 
                                            <p>06</p>
                                        </div> 
                                    </div>
                                    <div className="four">
                                        <div className="conh">
                                            <FaRegCheckCircle className="con4" />
                                            <h3>Completed</h3>
                                        </div>
                                        <div className="conh2"> 
                                            <p>10</p>
                                        </div> 
                                    </div>
                                </div>
                            <div className="third">
                                <div className="third-one">
                                <h3> <VscGraph className="graph" />Content Progress</h3>
                                <p>42%</p>
                                </div>
                                <div className="progress"></div>
                                <p>10 of 24 content pieces completed</p>
                            </div>
                            <div className="fourth">
                                <div className="fourth-heading">
                                    <VscTriangleRight className="resume" />
                                    <h3>Recent Content</h3>
                                </div>
                                <div className="tabs">
                                    <div className="tab1">
                                        <div className="tabimage1">
                                            <img src={require("../assets/tab1.png")} className="content_img" />
                                        </div>
                                        <div className="inner-tab1">
                                            <h4>Social Media Growth tips</h4>
                                            <p> <SlCalender /> 20 Dec, 2026</p>
                                        </div>

                                    </div>

                                    <div className="tab2">
                                        <div className="tabimage2">
                                            <img src={require("../assets/tab2.png")} className="content_img" />
                                        </div>
                                        <div className="inner-tab2">
                                            <h4>Content Strategy 2026</h4>
                                            <p> <SlCalender /> 22 Dec, 2026</p>
                                        </div>
                                    </div>

                                    <div className="tab3">
                                        <div className="tabimage3">
                                            <img src={require("../assets/tab3.png")} className="content_img" />
                                        </div>
                                        <div className="inner-tab3">

                                            <h4>Marketing trends</h4>
                                            <p> <SlCalender /> 25 Dec, 2026</p>
                                        </div>

                                    </div>

                                    <div className="tab4">
                                        <div className="tabimage4">
                                            <img src={require("../assets/tab4.png")} className="content_img" />
                                        </div>
                                        <div className="inner-tab4">
                                            <h4>Engagement hacks</h4>
                                            <p> <SlCalender /> 28 Dec, 2026</p>
                                        </div>

                                    </div>

                                </div>
                            </div>
                            </div>
                        </div>

                    </div>
                </div>



            </section >


        </>

    )
}
export default Dashboard;