import { useEffect, useState } from "react";
import styles from "./CategoriesPage.module.css";
import { useRouter } from "next/router";
import Card from "../modules/Card";

function CategoriesPage({ data }) {
    console.log(data);
  const router = useRouter();
  const [query, setQuery] = useState({ difficulty: "", time: "" });

  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setQuery((query) => ({ ...query, [name]: value }));
  };

  const searchHandler = () => {
    if(!query.difficulty && !query.time){
        router.push({ pathname: "/categories" });
        return
    } else if(!query.difficulty){
        router.push({ pathname: "/categories",query:{time:query.time} });
        return
    } else if(!query.time){
        router.push({ pathname: "/categories",query:{difficulty:query.difficulty} });
        return
    }
    router.push({ pathname: "/categories", query });
  };

  useEffect(() => {
    setQuery(router.query)
  } ,[])

  return (
    <div className={styles.container}>
      <h2>Categories</h2>
      <div className={styles.subContainer}>
        <div className={styles.select}>
          <select
            onChange={changeHandler}
            value={query.difficulty}
            name="difficulty"
          >
            <option value="">Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select onChange={changeHandler} value={query.time} name="time">
            <option value="">Cooking Time</option>
            <option value="more">More than 30 minute</option>
            <option value="less">Less than 30 minute</option>
          </select>
          <button onClick={searchHandler}>Search</button>
        </div>
      </div>
      <div className={styles.cards}>
        {!data.length && (<img src="/images/search.png" />)}
        {data.map((food) => (
          <Card key={food.id} {...food} />
        ))}
      </div>
    </div>
  );
}

export default CategoriesPage;
