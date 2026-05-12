import Navigaions from "../../componet/navigaions";
import './settinge.scss'
import logo from "../../assets/newsify_headerlogo.svg"
import ArticleRollHeadline from "../../componet/articleRollHeadline";

export default function Settinges() {
    const showBusiness = JSON.parse(localStorage.getItem("Business"))
    const showEurope = JSON.parse(localStorage.getItem("euro"));
    const showSports = JSON.parse(localStorage.getItem("sports"));
    const showHealth = JSON.parse(localStorage.getItem("Health"));
    const showTravel = JSON.parse(localStorage.getItem("Travel"));

    function inputHandler(event) {
        localStorage.setItem(event.target.dataset.category, event.target.checked);
    }
    return (
        <>
            <h2 className="settinges__headline">settings</h2>
            <p className="settinges__under-headline">categories</p>

            <article className="settinges__article-box">
                <ArticleRollHeadline catagory="Business" />
                <form action="#" className="settinges__form">
                    <div className="settinges__switch">
                        <input id="settinges__switch-one" type="checkbox" className="settinges__switch-input" data-category="Business" onInput={inputHandler} defaultChecked={showBusiness === true} />
                        <label for="settinges__switch-one" className="settinges__switch-label">Switch</label>
                    </div>
                </form>
            </article>

            <article className="settinges__article-box">
                <ArticleRollHeadline catagory="euro" />
                <form action="#" className="settinges__form">
                    <div className="settinges__switch">
                        <input id="settinges__switch-two" type="checkbox" className="settinges__switch-input" data-category="euro" onInput={inputHandler} defaultChecked={showEurope === true} />
                        <label for="settinges__switch-two" className="settinges__switch-label">Switch</label>
                    </div>
                </form>
            </article>

            <article className="settinges__article-box">
                <ArticleRollHeadline catagory="sports" />
                <form action="#" className="settinges__form">
                    <div className="settinges__switch">
                        <input id="settinges__switch-thee" type="checkbox" className="settinges__switch-input" data-category="sports" onInput={inputHandler} defaultChecked={showSports === true} />
                        <label for="settinges__switch-thee" className="settinges__switch-label">Switch</label>
                    </div>
                </form>
            </article>

            <article className="settinges__article-box">
                <ArticleRollHeadline catagory="Health" />
                <form action="#" className="settinges__form">
                    <div className="settinges__switch">
                        <input id="settinges__switch-four" type="checkbox" className="settinges__switch-input" data-category="Health" onInput={inputHandler} defaultChecked={showHealth === true} />
                        <label for="settinges__switch-four" className="settinges__switch-label">Switch</label>
                    </div>
                </form>
            </article>

            <article className="settinges__article-box">
                <ArticleRollHeadline catagory="Travel" />
                <form action="#" className="settinges__form">
                    <div className="settinges__switch">
                        <input id="settinges__switch-five" type="checkbox" className="settinges__switch-input" data-category="Travel" onInput={inputHandler} defaultChecked={showTravel === true} />
                        <label for="settinges__switch-five" className="settinges__switch-label">Switch</label>
                    </div>
                </form>
            </article>
            <div className="settinges__box-dark-mode">
                <button className="settinges__dark-mode">Toggle dark mode</button>
            </div>

            <p className="settinges__version">Version 4.8.15.16.23.42</p>
        </>
    )
}