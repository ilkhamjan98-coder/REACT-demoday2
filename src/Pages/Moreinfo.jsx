// import { Link,  } from "react-router-dom";
// import instance from "../utils/axios";
// import { useQuery } from "@tanstack/react-query";
// import { Button } from "@material-tailwind/react";
 
// export function CarouselCustomNavigation() {
   
//   async function handleGetProduct(id){
//   let res = await instance.get(`/Ilxom/${id}`)
//   return res.data
// }
 
//  const {isLoading, error, data} = useQuery({
//   queryKey: ['get_Product'],
//   queryFn: () => handleGetProduct(1)
//  }) 
//   if(isLoading) return <h1>Loading...</h1>
//   if(error) return <h1>{error.message}</h1>
//   return (
//     <div>
//    <img src={data.img} alt="" />
//    <h2>{data.title}</h2>
//     <h3>{data.writer}</h3>
//     <h4>{data.desc}</h4>

//        <Link to="/">
//       <Button>Back to Books</Button>
//       </Link>
//     </div>
//   );
  
// } export default CarouselCustomNavigation;
import { Link, useParams } from "react-router-dom";
import instance from "../utils/axios";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@material-tailwind/react";

export function CarouselCustomNavigation() {
  const { id } = useParams();

  async function handleGetProduct(id) {
    const res = await instance.get(`/Ilxom/${id}`);
    return res.data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["get_Product", id],
    queryFn: () => handleGetProduct(id),
  });

  if (isLoading) return <h1>Loading...</h1>;
  if (error) return <h1>{error.message}</h1>;

  return (
    <div className="p-4">
      <img src={data.img} alt={data?.title} />
      <h2>{data.title}</h2>
      <h3>{data.exercise}</h3>
      <h4>{data.desc}</h4>

      <Link to="/">
        <Button>Back to Books</Button>
      </Link>
    </div>
  );
}

export default CarouselCustomNavigation;
