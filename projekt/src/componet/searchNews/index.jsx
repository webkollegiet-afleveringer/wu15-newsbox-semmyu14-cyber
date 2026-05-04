import './searchNews.scss'

export default function SearchNews() {
    return (
        <form className='searchNews__from'>
            <label >
                <input placeholder="search news" type="search" className="searchNews__input" name='placeholder' />
            </label>
        </form>
    )
}