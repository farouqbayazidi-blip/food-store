import { useRouter } from "next/router";
import React from "react";
import DetailsPage from "../../components/templates/DetailsPage";

function Details({ data }) {
  console.log(data);
  const router = useRouter();

  if (router.isFallback) {
    return <h1>Loading Page ...</h1>;
  }

  return (
    <div>
      <DetailsPage {...data} />
    </div>
  );
}

export default Details;

export async function getStaticPaths() {
  const res = await fetch(`${process.env.BASE_URL}data`);
  const json = await res.json();
  const data = json.slice(0, 10);
  const paths = data.map((food) => ({
    params: { foodId: food.id.toString() },
  }));

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps(context) {
  const {
    params: { foodId },
  } = context;
  const response = await fetch(`${process.env.BASE_URL}data/${foodId}`);
  if (!response.ok) {
    return {
      notFound: true,
    };
  }
  const data = await response.json();
  return {
    props: { data },
    revalidate: 10,
  };
}
