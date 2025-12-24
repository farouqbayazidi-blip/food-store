import styles from "./Card.module.css"
import Location from "../icons/Location"
import Dollar from "../icons/Dollar"
import Link from "next/link";

function Card(props) {
    const {id,name,price,details,discount} = props;
  return (
    <div className={styles.container}>
        <div className={styles.image}>
            {discount ? (<span className={styles.badge}>{discount}%</span>) : null}
            <img src={`/images/${id}.jpeg`} alt={name} />
        </div>
        <div className={styles.details}>
            <h4>{name}</h4>
            <div>
                <Location />
                {details[0].Cuisine}
            </div>
        </div>
        <div className={styles.price}>
            <Dollar />
            {discount ? (
                <span className={styles.discount}>
                    {(price * (100 - discount)) / 100}$
                </span>
            ) :(<span>{price}$</span>)}
        </div>
        <Link className={styles.link} href={`/menu/${id}`}>See details</Link>
    </div>
  )
}

export default Card