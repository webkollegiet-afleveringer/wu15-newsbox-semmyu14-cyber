import './home.scss'
import Header from "../../componet/header"
import SearchNews from "../../componet/searchNews"
import ArticleRoll from "../../componet/articleRoll"
import Navigaions from '../../componet/navigaions'
import UseFetchData from '../../hooks/useFetchData'

export default function Home() {

    const apiKey = "2oDMGyzYwDuX2AQ9ZK1wr8E2pEJbuST4thLt9ieDxVY3FgPf";

    const baseUrlSearch = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=election&api-key=${apiKey}`;
    const baseUrlPopular = `https://api.nytimes.com/svc/mostpopular/v2/emailed/7.json?api-key=${apiKey}`;
    const baseUrlFeeds = `https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml`

    const { data, pending, error } = UseFetchData("carsten", baseUrlSearch)

    // data && console.log(data, pending, error);

    // data && console.log(data.response.docs[0].subsection_name);

    data && console.log(data.response.docs[0]);


    return (
        <>
            <header className="home__header">
                <Header />
                <SearchNews />
            </header>
            <ArticleRoll />
            <p></p>
            <Navigaions />
        </>
    )
}