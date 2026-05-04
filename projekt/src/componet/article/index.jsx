import './article.scss'

export default function Article() {
    return (
        <article className="article__box">
            <img className='article__img' src="https://placehold.co/72x72" alt="news img" />
            <div className='article__text-box'>
                <h3 className='article__headline'>headline</h3>
                <p className='article__text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem ipsam ea, pariatur, quisquam illum id eum mollitia quasi maiores nam architecto. Sequi, dicta et! Ea deserunt quia molestias nobis placeat debitis sit ex, cumque, doloremque dolores quos quo illum non aperiam beatae nemo. Maiores non architecto consequuntur commodi, adipisci provident.</p>
            </div>
        </article>
    )
}