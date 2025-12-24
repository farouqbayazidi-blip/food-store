import styles from "./DetailsPage.module.css";
import Location from "../icons/Location";
import Dollar from "../icons/Dollar";

function DetailsPage(props) {
  const {
    id,
    name,
    price,
    discount,
    introduction,
    details,
    ingredients,
    recipe,
  } = props;

  return (
    <div className={styles.container}>
      <h2>Details</h2>
      <div className={styles.subContainer}>
        {/* Banner */}
        <div className={styles.banner}>
          {/*Banner > Image Wrapper */}
          <div className={styles.image}>
            <img src={`/images/${id}.jpeg`} />
          </div>
          {/*Banner > Details Food */}
          <div>
            <h3>{name}</h3>
            <span className={styles.location}>
              <Location />
              {details[0].Cuisine}
            </span>
            <span className={styles.price}>
              <Dollar />
              {discount ? (price * (100 - discount)) / 100 : price}$
            </span>
            {discount ? (
              <span className={styles.discount}>{discount}% OFF</span>
            ) : null}
          </div>
        </div>
        {/* `Introduction` */}
        <div className={styles.introduction}>
          <p>{introduction}</p>
        </div>
        {/* Details */}
        <div className={styles.details}>
          <h4>Details</h4>
          <ul>
            {details.map((detail, index) => (
              <li key={index}>
                <p>{Object.keys(detail)[0]}:</p>
                <span>{Object.values(detail)[0]}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Ingredients */}
        <div className={styles.ingredients}>
          <h4>Ingredients</h4>
          <ul>
            {ingredients.map((item, index) => (
              <li key={index}>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* Recipe */}
        <div className={styles.recipe}>
          <h4>Recipe</h4>
          {recipe.map((item, index) => (
            <div
              key={index}
              className={index % 2 === 0 ? styles.even : styles.odd}
            >
              <span>{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
        {/* Button Add to Cart */}
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default DetailsPage;
