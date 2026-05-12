import home from "../../assets/home-icon.svg"
import archive from "../../assets/archive-icon.svg"
import popular from "../../assets/popular-icon.svg"
import settinges from "../../assets/settinges-icon.svg"
import './navigaions.scss'
import { Link, NavLink } from "react-router-dom"
import HomeIcon from "../icon/homeicon"
import ArchiveIcon from "../icon/archiveicon"
import PopularIcon from "../icon/popularicon"
import SettingesIcon from "../icon/settingesicon"

export default function Navigaions() {

    return (
        <nav className="navigaions__box">
            <ul className="navigaions__ul">
                <li className="navigaions__li">
                    <NavLink to="/" className={({ isActive }) => isActive ? "navigaions__link--active" : "navigaions__link"} >
                        <HomeIcon />
                        Home
                    </NavLink>
                </li>
                <li className="navigaions__li">
                    <NavLink to="/Archive" className={({ isActive }) => isActive ? "navigaions__link--active" : "navigaions__link"} >
                        <ArchiveIcon />
                        Archive
                    </NavLink>
                </li>
                <li className="navigaions__li">
                    <NavLink to="/Popular" className={({ isActive }) => isActive ? "navigaions__link--active" : "navigaions__link"} >
                        <PopularIcon />
                        Popular
                    </NavLink>
                </li>
                <li className="navigaions__li">
                    <NavLink to="/settinges" className={({ isActive }) => isActive ? "navigaions__link--active" : "navigaions__link"} >
                        <SettingesIcon />
                        Settinges
                    </NavLink>
                </li>
            </ul>
        </nav >
    )
}