import home from "../../assets/home-icon.svg"
import archive from "../../assets/archive-icon.svg"
import popular from "../../assets/popular-icon.svg"
import settinges from "../../assets/settinges-icon.svg"
import './navigaions.scss'
import { Link } from "react-router-dom"

export default function Navigaions() {
    return (
        <nav className="navigaions__box">
            <ul className="navigaions__ul">
                <Link className="navigaions__link" to={"/home"}><li className="navigaions__li"><img className="navigaions__icon" src={home} alt="home icon" />Home</li></Link>
                <Link className="navigaions__link" to={"/Archive"}><li className="navigaions__li"><img className="navigaions__icon" src={archive} alt="archive icon" />Archive</li></Link>
                <Link className="navigaions__link" to={"/Popular"}><li className="navigaions__li"><img className="navigaions__icon" src={popular} alt="popular icon" />Popular</li></Link>
                <Link className="navigaions__link" to={"/settinges"}><li className="navigaions__li"><img className="navigaions__icon" src={settinges} alt="settinges icon" />Settinges</li></Link>
            </ul>
        </nav>
    )
}