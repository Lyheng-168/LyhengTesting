import { Link } from 'react-router-dom';

const Card = ({ id, img, title, price }) => {
  return (
    <>
      <article key={id} className="card">
        <img className="card-img" src={img} alt={title} />
        <h3 className="card-title">{title}</h3>
        <div className="detail">
          <h4 className="card-price">{price}</h4>
          <Link to={id.toString()} className="btn">Detail</Link>
        </div>
      </article>
    </>
  );
};

export default Card;
