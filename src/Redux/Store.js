import { configureStore } from "@reduxjs/toolkit";
import formDataReducer from "./formDataSllice";


const store = configureStore({
  reducer: {
    formData: formDataReducer,
  },
});

export default store;