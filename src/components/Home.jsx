import "./Home.css"
import Button from "./components2/Button";


function Card({number, description} ) {
    return(
       <div className="card">
           <h2>{number} </h2>
           <p>{description}</p>
       </div>
    );
}

function Home() {
    const Projects = [];
    const Events = [];
    const activ_member = [];

    return (
        <div className="Home">
            <div className="logo">
            <h1>information</h1>
             <h1>technology</h1>
              <h1>community <img src="src/pictur/Picsart_26-03-30_13-06-23-886 1.png" alt="" /></h1>
             </div>
             <h3>Where passionate minds come together to create, innovate, and shape the future of technology</h3>
             <div className="buttons">
                  <Button text="Discover More" color="red"/>
                  <Button text="View Events" color="neutral" /> 
             </div>
             <div className="cards">
               <Card number={`${activ_member.length}+`} description="Active Members" />
               <Card number={`${Projects.length}+`} description="Projects Completed" />
               <Card number={`${Events.length}+`} description="Events Per Year" />
              </div> 
        </div>
    );
}
export default Home;