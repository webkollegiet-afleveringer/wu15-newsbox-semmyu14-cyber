import { useEffect, useRef, useState } from 'react'
import './article.scss'
import BookmarkIcon from '../icon/bookmarkicon';
import TrashIcon from '../icon/trashicon';
import { useLocation } from 'react-router-dom';

export default function Article({ article }) {
    const articleRef = useRef();
    const [diff, setDiff] = useState(0)
    const location = useLocation()
    // console.log(article);
    let locationPopular

    useEffect(function () {


        // locationPopular = article.media && article.media[0]['media-metadata'][0].url(<img className='article__img' key={article.multimedia} src={article['media-metadata'][0].url} alt="news img" />)
    }, [location])

    function handleTouchStart(event) {
        // console.log("start", event.touches[0].screenX);
        setDiff(event.touches[0].screenX)
    }

    function handleTouchEnd(event) {

        // console.log("end", event.changedTouches[0].screenX);
        if (diff > 80) {
            const distance = diff - event.changedTouches[0].screenX;
            articleRef.current.style.transform = `translateX(-107px)`;
            const archive = localStorage.getItem("archive");

            let data;
            if (!archive) {
                data = [];
            } else {
                data = JSON.parse(archive)
            }
            data.push({
                slug_name: article.slug_name,
                title: article.title,
                abstract: article.abstract,
                multimedia: article.multimedia,
                section: article.section,
                url: article.url,
            });

            // data = data.slice(objectindex)

            localStorage.setItem("archive", JSON.stringify(data))
            // console.log(data.findIndex(slug_name));

            setTimeout(function () {
                articleRef.current.style.transform = "translateX(0px)";
            }, 1500)

        }
    }

    return (
        <article className="article__box" ref={articleRef} key={article.section} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            <div className='article__article-box'>
                <img className='article__img' key={article.multimedia} src={location.pathname === "/Popular" ? article.media[0]['media-metadata'][0].url : article.multimedia?.[0]?.url} alt="news img" />
                <div className='article__text-box'>
                    <h3 className='article__headline' key={article.title}>{article.title}</h3>
                    <p className='article__text' key={article.abstract}>{article.abstract}</p>
                </div>
            </div>
            <div className='article__archive-box'>
                {location.pathname === "/" ? <BookmarkIcon /> : <TrashIcon />}
            </div>
        </article>
    )
}