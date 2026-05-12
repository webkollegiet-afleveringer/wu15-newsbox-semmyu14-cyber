import ArticleRoll from "../../componet/articleRoll";
import ArticleRollPopular from "../../componet/articlerollpopular";
import useCachedquerypopular from "../../hooks/usecachedquerypopular"

export default function Popular() {


    const { data, isPending, error } = useCachedquerypopular("news")
    // console.log(data);


    // data && console.log(data);
    // data && console.log(data.results.filter(article => article.section === "Business"));
    // data && console.log(data.results[0].section);
    // data && console.log(data.results[0].title);
    // data && console.log(data.results[0].media[0]['media-metadata'][0].url);
    // data && console.log(data.results[0].abstract);
    const business = (data && data.results.filter(article => article.section.toLowerCase() === "business"));
    const euro = (data && data.results.filter(article => article.section.toLowerCase() === "euro"));
    const sports = (data && data.results.filter(article => article.section.toLowerCase() === "sports"));
    const health = (data && data.results.filter(article => article.section.toLowerCase() === "health"));
    const travel = (data && data.results.filter(article => article.section.toLowerCase() === "travel"));


    return (
        <>
            {(!isPending && <ArticleRollPopular catagory="Business" articles={business} />)}
            {(!isPending && <ArticleRollPopular catagory="euro" articles={euro} />)}
            {(!isPending && <ArticleRollPopular catagory="sports" articles={sports} />)}
            {(!isPending && <ArticleRollPopular catagory="Health" articles={health} />)}
            {(!isPending && <ArticleRollPopular catagory="Travel" articles={travel} />)}
        </>
    )
}