import team from "../../assets/team-4-min.png"
import "./Section1.css"
export default function Section1() {
  return (
    <div className="section1"> 
         <img src={team} alt="" />
         <div className="content1">
            <h2>24/7/365 Support</h2>
            <p>Sample text. Click to select the Text Element. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                  <div className="about-section">
                        <h3 className="hero-section-h3"> Image from</h3>
                        <span>freepik</span>
                    </div>
                    <div className="content-heroSection">
                        <button>get started</button>
                        </div>
         </div>


    </div>
  )
}
