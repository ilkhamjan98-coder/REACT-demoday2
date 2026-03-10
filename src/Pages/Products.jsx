import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";
import instance from '../utils/axios'
import { Link } from 'react-router-dom'
import { IoIosMore } from "react-icons/io";
import { IoMdRefresh } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
export function EcommerceCard() {

  let queryClient = useQueryClient()
  
  async function handleGetProducts(){
  let res = await instance.get('/Ilxom')
  return res.data
}
     const {isLoading, error, data} = useQuery({
      queryKey: ['getProducts'],
      queryFn: handleGetProducts
     })
      

 async function handdleDelete(id){
  let res = await instance.delete(`/Ilxom/${id}`)
  alert("exercise deleted successfully!")
  return res

}
   const productUsemutation = useMutation({
    mutationFn: handdleDelete,
    onSuccess: () => {
      alert("exercise deleted successfully!");
      queryClient.invalidateQueries({queryKey: ['getProducts']})
    }
   }) 


   if(isLoading) return <h1>Loading...</h1>
    if(error) return <h1>{error.message}</h1>
  return (
    <div className="grid grid-cols-2 gap-10 px-1 dark:bg-blue-gray-900 dark:text-white">
{data.map((product) => (
     <Card 
     className="p-10 dark:bg-blue-gray-900 dark:text-white">
      <CardHeader shadow={false} floated={false} className="h-80 dark:bg-blue-gray-900 dark:text-white">
        <img
          src={product.img}
          alt="card-image"
          className="w-full h-full object-cover"
        />
      </CardHeader>
      <CardBody>
        <div className="pb-2 flex items-center justify-between">
          <Typography color className="font-medium">
            {product.title}
          </Typography>
          <Typography color className="font-medium">
            {product.exercise}
          </Typography>
        </div>
        <Typography
          variant="small"
          
          className="font-normal opacity-75"
        >
            
        </Typography> 
      </CardBody>
<div className="flex justify-between ">
        <Link to={`/more/${product.id}`}>
      <CardFooter className="pt-0">
        <Button
        className="dark:bg-white dark:text-black"
          ripple={false}
          fullWidth={true}        >
          <IoIosMore />

        </Button>
      </CardFooter>
      </ Link>  
      <Link to={`/edit/${product.id}`}>
      <CardFooter className="pt-0">
        <Button
          ripple={false}
          fullWidth={true}
          className="flex items-center justify-center dark:bg-white dark:text-black"
        >
          <IoMdRefresh />

        </Button>
      </CardFooter>
      </Link> 
      <CardFooter className="pt-0">
        <Button
        
        onClick={() => productUsemutation.mutate(product.id)}
          ripple={false}
          fullWidth={true}
          className=" text-white shadow-none hover:scale-105 hover:shadow-none focus:scale-105 focus:shadow-none active:scale-100 dark:bg-white dark:text-black"
        >
          <MdDelete />

        </Button>
      </CardFooter>
</div>
    </Card>
))}
   
    </div>
  );
 } export default EcommerceCard;