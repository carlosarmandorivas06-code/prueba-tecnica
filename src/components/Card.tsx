
interface CardProps {
    titulo: string;
    descripcion: string;
    precio: number;
    imagen: string;

}
function Card({ titulo,descripcion,precio,imagen }: CardProps) {
    
    return (
    <div className="col-md-6 col-lg-4 my-4 row align-items-center">
<div className="col-4">
    <img className="img-fluid" src={`/img/${imagen}.jpg`} alt={titulo}/>
</div>
<div className="col-8">
<h3 className="text-black fs-4 fw-bold text-uppercase">{titulo}</h3>
<p>{descripcion}</p>
 <p className="fw-black text-primary fs-3">${precio}</p>
<button type="button" className="btn btn-dark w-100">Agregar al Carrito</button>
      </div>
    </div>
  );
}
   
export default Card;