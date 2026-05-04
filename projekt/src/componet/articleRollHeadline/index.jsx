import './articleRollHeadline.scss'
import logo from "../../assets/newsify_headerlogo.svg"


export default function ArticleRollHeadline() {
    return (
        <div className='ArticleRollHeadline__box'>
            <img className='ArticleRollHeadline__logo' src={logo} alt="newsify logo" />
            <h2 className='ArticleRollHeadline__headline'>Health</h2>
        </div>
    )
}