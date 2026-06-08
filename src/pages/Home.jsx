import Card from '../Components/Card';
import { data } from '../data/data';
const Home = () => {
  return (
    <section>
      <h2 className="product-heading">All Products</h2>
      <div className="card-container">
        {data.map(({ id, img, title, price }) => (
          <Card id={id} img={img} title={title} price={price} />
        ))}
      </div>
    </section>
  );
};

export default Home;
