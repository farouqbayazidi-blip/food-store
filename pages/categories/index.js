import React from "react";
import CategoriesPage from "../../components/templates/CategoriesPage";

function Categories({ data }) {
  return <CategoriesPage data={data} />;
}

export default Categories;

export async function getServerSideProps(context) {
  const {
    query: { difficulty, time },
  } = context;

  const res = await fetch(`${process.env.BASE_URL}data`);
  const data = await res.json();

  const filteredData = data.filter(item => {

      if(!difficulty && !time ) {
          return false
      }
    // پیدا کردن difficulty
    const difficultyDetail = difficulty ? item.details.some(detail => detail?.Difficulty === difficulty) : true;
  
    // پیدا کردن cooking time
    const cookingTimeDetail = time ? item.details.some(detail => {
        const cookingTime = detail["Cooking Time"];
        const minute = +cookingTime?.split(" ")[0];
        return (time === "less" && minute <=30) || (time === "more" && minute>30);
    }) : true;
    return difficultyDetail && cookingTimeDetail;
  });
  return {
    props: { data: filteredData },
  };
}
