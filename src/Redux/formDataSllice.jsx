import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  formData: {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  },
  errors: {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
  },
};

const formDataSlice = createSlice({
  name: "formData",
  initialState,
  reducers: {
    setFormData(state, action) {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    setError(state, action) {
      const { name, error } = action.payload;
      state.errors[name] = error;
    },
    
  },
});

export const { setFormData, setError } = formDataSlice.actions;
export default formDataSlice.reducer;