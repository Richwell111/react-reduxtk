// import { useForm, SubmitHandler } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";

// // 1. Define Zod schema
// const schema = z.object({
//   email: z.string().email("Invalid email address"),
//   password: z
//     .string()
//     .min(6, "Password must be at least 6 characters")
// });

// // 2. Infer the TypeScript type from schema
// type FormFields = z.infer<typeof schema>;

// const App = () => {
//   const {
//     register,
//     handleSubmit,
//     setError,
//     formState: { errors, isSubmitting }
//   } = useForm<FormFields>({
//     resolver: zodResolver(schema),  // ✅ Integrate Zod here
//     defaultValues: {
//       email: "test@test.com"
//     }
//   });

//   const onSubmit: SubmitHandler<FormFields> = async (data) => {
//     try {
//       await new Promise((resolve) => setTimeout(resolve, 1000));
//       alert("Form submitted successfully!");
//       throw new Error(); // simulate error
//     } catch (error) {
//       setError("root", {
//         type: "manual",
//         message: "Failed to submit form. Please try again."
//       });
//       console.error("Error submitting form:", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)}>
//       <div className="mt-4">
//         <input
//           className="border border-amber-400 px-3 rounded-4xl"
//           {...register("email")}
//           type="text"
//           placeholder="Email"
//         />
//         {errors.email && (
//           <span className="text-red-500">{errors.email.message}</span>
//         )}
//       </div>

//       <div className="mt-4">
//         <input
//           className="border border-amber-600 rounded-4xl px-4"
//           {...register("password")}
//           type="password"
//           placeholder="Password"
//         />
//         {errors.password && (
//           <span className="text-red-500">{errors.password.message}</span>
//         )}
//       </div>

//       <button className="border" disabled={isSubmitting} type="submit">
//         {isSubmitting ? "Loading" : "Submit"}
//       </button>

//       {errors.root && (
//         <div className="text-red-500 mt-4">
//           {errors.root.message || "An unexpected error occurred."}
//         </div>
//       )}
//     </form>
//   );
// };

// export default App;
