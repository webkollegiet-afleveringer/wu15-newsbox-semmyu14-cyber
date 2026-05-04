import logo from "../../assets/newsify_headerlogo.svg"
import './header.scss';

export default function Header() {
    return (
        <div className='header__box'>
            <img src={logo} alt="newsify logo" />
            <h1 className="header__headline">Newsify</h1>
        </div>
    )
}