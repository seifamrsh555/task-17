import logo from "../../assets/logo-hostig.png"
import "./Navbar.css"
import { FaList} from "react-icons/fa";

export default function Navbar() {
    return (
        <nav>
            <a href="#"><img className="logo-icon" src={logo} alt="logo" /></a>
             <div className="list">
                 <FaList/>
             </div>
            <ul>
                <li>
                    <a href="#">Home</a>
                </li>
                <li>
                    <a className="pages" href="#">pages</a>
                </li>
                <li>
                    <a href="#">contact</a>
                </li>
            </ul>
        </nav>
    )
}
