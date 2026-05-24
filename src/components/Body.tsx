import Card from "./Card";
import {db} from  "../db";

function Body (){
    return (
        <main className ="container-xl mt-5"> 
          <h2 className="text-center">Nuesta celeccion</h2> 
<div className="row mt-5">   
        
    {db.map((guitarra) => (
        <Card
        key={guitarra.id}
        titulo={guitarra.name}
        descripcion={guitarra.description}
        precio={guitarra.price}
        imagen={guitarra.image}
        
        
     />
    ))}
    </div>
         
  </main>
     
  );
}
 export default Body;