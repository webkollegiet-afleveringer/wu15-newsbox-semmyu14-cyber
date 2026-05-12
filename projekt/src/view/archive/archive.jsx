import ArticleRoll from "../../componet/articleRoll";

export default function Archive() {
    const showBusiness = JSON.parse(localStorage.getItem("Business"));
    const showEurope = JSON.parse(localStorage.getItem("euro"));
    const showSports = JSON.parse(localStorage.getItem("sports"));
    const showHealth = JSON.parse(localStorage.getItem("Health"));
    const showTravel = JSON.parse(localStorage.getItem("Travel"));

    const archive = localStorage.getItem("archive");



    let data;
    if (!archive) {
        data = [];
    } else {
        data = JSON.parse(archive)
    }
    // data && console.log(data.filter(article => article.section));
    data && console.log(data.filter(article => article.section.toLowerCase() === "business"));

    const business = (data && data.filter(article => article.section.toLowerCase() === "business"));
    const euro = (data && data.filter(article => article.section.toLowerCase() !== "business" || "sports" || "health" || "travel"));
    const sports = (data && data.filter(article => article.section.toLowerCase() === "sports"));
    const health = (data && data.filter(article => article.section.toLowerCase() === "health"));
    const travel = (data && data.filter(article => article.section.toLowerCase() === "travel"));

    console.log(travel);

    return (
        <>
            {showBusiness && <ArticleRoll catagory="Business" articles={business} />}
            {showEurope && <ArticleRoll catagory="euro" articles={euro} />}
            {showSports && <ArticleRoll catagory="sports" articles={sports} />}
            {showHealth && <ArticleRoll catagory="Health" articles={health} />}
            {showTravel && <ArticleRoll catagory="Travel" articles={travel} />}
        </>
    )
}