import './home.scss'
import ArticleRoll from "../../componet/articleRoll"
// import useFetchData from '../../hooks/useFetchData'
import useCachedquery from '../../hooks/usecachedquery'
import { useQueryClient } from '@tanstack/react-query';

export default function Home() {
    localStorage.getItem("Business") ?? localStorage.setItem("Business", "true");
    localStorage.getItem("euro") ?? localStorage.setItem("euro", "true");
    localStorage.getItem("sports") ?? localStorage.setItem("sports", "true");
    localStorage.getItem("Health") ?? localStorage.setItem("Health", "true");
    localStorage.getItem("Travel") ?? localStorage.setItem("Travel", "true");

    const showBusiness = JSON.parse(localStorage.getItem("Business"));
    const showEurope = JSON.parse(localStorage.getItem("euro"));
    const showSports = JSON.parse(localStorage.getItem("sports"));
    const showHealth = JSON.parse(localStorage.getItem("Health"));
    const showTravel = JSON.parse(localStorage.getItem("Travel"));
    console.log(showBusiness);

    const { data: dataBusiness, isPending: pendingBusiness, error: errorBusiness, } = showBusiness === true ? useCachedquery("Business") : { data: null, isPending: null, error: null, }
    const { data: dataEurope, isPending: pendingEurope, error: errorEurope, }
        = showEurope === true ? useCachedquery("euro") : { data: null, isPending: null, error: null, }
    const { data: dataSport, isPending: pendingSport, error: errorSport, }
        = showSports === true ? useCachedquery("sports") : { data: null, isPending: null, error: null, }
    const { data: dataHealth, isPending: pendingHealth, error: errorHealth, }
        = showHealth === true ? useCachedquery("Health") : { data: null, isPending: null, error: null, }
    const { data: dataTravel, isPending: pendingTravel, error: errorTravel, }
        = showTravel === true ? useCachedquery("Travel") : { data: null, isPending: null, error: null, }

    // data && console.log(data, pending, error);

    // console.log(dataEurope && dataEurope.results);
    // console.log(data && data.results);
    // console.log(data && data.results[0].title);
    // console.log(data && data.results[0].abstract);
    // console.log(data && data.results[0].multimedia[0].url);




    return (
        <>

            {showBusiness && (!pendingBusiness && <ArticleRoll catagory="Business" articles={dataBusiness.results} />)}
            {showEurope && (!pendingEurope && <ArticleRoll catagory="euro" articles={dataEurope.results} />)}
            {showSports && (!pendingSport && <ArticleRoll catagory="sports" articles={dataSport.results} />)}
            {showHealth && (!pendingHealth && <ArticleRoll catagory="Health" articles={dataHealth.results} />)}
            {showTravel && (!pendingTravel && <ArticleRoll catagory="Travel" articles={dataTravel.results} />)}


        </>
    )
}

// {data.response.docs.map(data => <ArticleRoll data={data} />)}////
//      // data && console.log(data.response.docs[0].subsection_name);

// data && console.log(data.response.docs[0].headline.main);

// data && console.log(data.response.docs[0].snippet);

// data && console.log(data.response.docs[0].multimedia.thumbnail.url);

{/* <ArticleRoll data={dataEurope} /> */ }
// <ArticleRoll data={dataSport} />
// <ArticleRoll data={dataHealth} />
// <ArticleRoll data={dataTravel} />
// const business = `https://api.nytimes.com/svc/news/v3/content/nyt/business.json?api-key=${apiKey}`;
// const europe = `https://api.nytimes.com/svc/news/v3/content/nyt/europe.json?api-key=${apiKey}`;
// const sport = `https://api.nytimes.com/svc/news/v3/content/nyt/sport.json?api-key=${apiKey}`;
// const health = `https://api.nytimes.com/svc/news/v3/content/nyt/health.json?api-key=${apiKey}`;
// const travel = `https://api.nytimes.com/svc/news/v3/content/nyt/travel.json?api-key=${apiKey}`;

// const baseUrlSearch = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=election&api-key=${apiKey}`;
// const baseUrlPopular = `https://api.nytimes.com/svc/mostpopular/v2/emailed/7.json?api-key=${apiKey}`;
// const baseUrlFeeds = `https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml`