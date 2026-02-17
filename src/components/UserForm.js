import { useForm } from "react-hook-form";
import { userFields } from "../config/UserSchema";

function UserForm({ onSubmit, initialData, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {userFields.map((field) => (
        <div key={field.name} style={{ marginBottom: "10px" }}>

          {/* Label */}
          <label>{field.label}</label>
          <br />

          {/* Input */}
          <input
            type={field.type}
            {...register(field.name, { required: field.required })}
          />

          {/* Validation Error */}
          {errors[field.name] && (
            <div style={{ color: "red" }}>
              {field.label} is required
            </div>
          )}
        </div>
      ))}

      {/* Buttons */}
      <button type="submit">Save</button>
      <button type="button" onClick={() => {
        reset();
        onCancel();
      }}>
        Cancel
      </button>
    </form>
  );
}

export default UserForm;
