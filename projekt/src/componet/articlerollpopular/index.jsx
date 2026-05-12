import './articlerollpopular.scss'
import { useEffect, useState } from "react";
import arrow from "../../assets/arrow-for-details.svg"
import ArticleRollHeadline from "../articleRollHeadline";
import Article from '../article';

export default function ArticleRollPopular({ articles, catagory }) {

    const [likedItems, setLikedItems] = useState(false);
    // skift Hjerte
    function handelHeartClick(name) {
        //     setLikedItems(prev => ({ ...prev, [name]: !prev[name] }));
        setLikedItems((prev) => {
            // 1. Lav en kopi af det gamle state
            const updated = { ...prev };
            // 2. Find nuværende værdi (true/false). Første gang er værdien = undefined
            const currentValue = prev[name];
            // 3. Toggle værdien
            updated[name] = !currentValue; // Første gang, !undefinded bliver til true
            // 4. Returnér det nye state
            return updated;
        });
    }
    useEffect(() => {
        // console.log(likedItems);

    }, [likedItems])

    return (
        <>
            <details className="articleRollPopular__box">
                <summary onClick={() => handelHeartClick("name")} className='articleRollPopular__summary'>
                    <ArticleRollHeadline catagory={catagory} />
                    <img className={'articleRollPopular__arrow--' + name} src={arrow} alt="" />
                </summary>
                {articles.map(article => (<Article key={article.slug_name} article={article} key={article.title} />))}
            </details>
        </>
    )
}