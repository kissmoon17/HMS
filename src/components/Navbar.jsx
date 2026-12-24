function Navbar() { //We're creating a React functional component. 
                    //A React component is essentially a JavaScript function that returns UI.
    return(
        <header className="navbar">
            <div className="search">
                <input type="text" placeholder="Search patients, doctors and more...."/>
            </div>
            <div className="profile">
                <span>Administrator</span>
                <div className="Profile-icon">A</div>
            </div>
        </header>
    );

}
export default Navbar; //This makes our Navbar available to other files.
