import { Button, Input } from "@material-tailwind/react";
import { useNavigate, useParams } from "react-router-dom";
import instance from "../utils/axios";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { ClimbingBoxLoader } from "react-spinners";

export function InputColors() {
  const { id } = useParams();
  const nav = useNavigate(); 

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // GET
  async function handleGetProduct(id) {
    const res = await instance.get(`/Ilxom/${id}`);
    return res.data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["getUser", id],
    queryFn: () => handleGetProduct(id),
    enabled: !!id,
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  async function handlePutProduct({ id, ...product }) {
    return instance.put(`/Ilxom/${id}`, product);
  }

  const productMutation = useMutation({
    mutationFn: handlePutProduct,
    onSuccess: () => {
      toast.info("exercise updated successfully!");
      nav("/");
    },
  });

  const handleUpdate = (formData) => {
    productMutation.mutate({ ...formData, id });
  };

  if (isLoading)
    return  (
      <div className="min-h-screen flex items-center justify-center">
        <ClimbingBoxLoader color="#3b82f6" />
       
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-500">
        Something went wrong!
      </div>
    );

  return (
    <div className="flex flex-col gap-6 dark:bg-blue-gray-900 dark:text-white">
      <form
        className="flex flex-col gap-4 p-5"
        onSubmit={handleSubmit(handleUpdate)}
      >
        <Input
          {...register("img", { required: true })}
          color="blue"
          label="Img"
        />
        {errors.img && (
          <span className="text-red-500">This field is required</span>
        )}

        <Input
          {...register("title", { required: true })}
          color="purple"
          label="Title"
        />
        {errors.title && (
          <span className="text-red-500">This field is required</span>
        )}

        <Input
          {...register("price", { required: true })}
          color="indigo"
          label="Price"
        />
        {errors.price && (
          <span className="text-red-500">This field is required</span>
        )}

        <Input
          {...register("desc", { required: true })}
          color="teal"
          label="Description"
        />
        {errors.desc && (
          <span className="text-red-500">This field is required</span>
        )}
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
        <Button type="submit" disabled={productMutation.isPending}>
          {productMutation.isPending ? "Updating..." : "Update Book"}
        </Button>
      </form>
    </div>
  );
}

export default InputColors;
