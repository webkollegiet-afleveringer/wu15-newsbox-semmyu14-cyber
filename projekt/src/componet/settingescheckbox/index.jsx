export default function SettingesCheckbox({ show }) {
    function inputHandler(event) {
        localStorage.setItem(event.target.dataset.category, event.target.checked);
    }
    return (
        <>
            <form action="#" className="settinges__form">
                <div className="settinges__switch">
                    <input id="settinges__switch-one" type="checkbox" className="settinges__switch-input" data-category="Business" onInput={inputHandler} defaultChecked={show === "true"} />
                    <label for="settinges__switch-one" className="settinges__switch-label">Switch</label>
                </div>
            </form>
        </>
    )
}