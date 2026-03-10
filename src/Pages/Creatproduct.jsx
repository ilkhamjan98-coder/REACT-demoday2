import { Button, Input } from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import instance from "../utils/axios";
import { useMutation } from "@tanstack/react-query";
import { toast, ToastContainer } from "react-toastify";
 
export function InputColors() {



  const {
     register,
     handleSubmit,
     formState: { errors },
   } = useForm()
let nav = useNavigate();

async function handlePostProduct(product){
  let res = await instance.post("/Ilxom",product)
  return res
}


const productMutation = useMutation({
  mutationFn: handlePostProduct,
onSuccess: () => {
  toast.success("exercise created successfully!");
  nav("/")
  
}
})
const handleCreate = (data) => {
  productMutation.mutate(data)

};
  return (
    <div className="flex w-72 flex-col gap-6">
     <form 
     className="flex flex-col gap-4 p-5 mx-auto"
     onSubmit={handleSubmit(handleCreate)}>
       <Input 
      {...register("img", { required: true })}
        color="blue" 
        label="Img" 
      />

      <Input 
      {...register("title", { required: true })}
        color="purple" 
        label="Title" 
      />
      {errors.title && <span className="text-red-500">This field is required</span>}
      <Input 
      {...register("price", { required: true })}
        color="indigo" 
          label="Price" 
      />
      {errors.price && <span className="text-red-500">This field is required</span>}
      <Input 
      {...register("desc", { required: true })}
        color="teal" 
        label="Description" 
      />
      {errors.desc && <span className="text-red-500">This field is required</span>}
       <Input 
      {...register("location", { required: true })}
        color="teal" 
        label="Location" 
      />
       <Input 
      {...register("telefon", { required: true })}
        color="teal" 
        label="Telefon" 
      />
      <Button  type="submit">Creat exercise</Button>
     
     </form>
    </div>
  );
} export default InputColors;