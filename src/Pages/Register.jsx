import React, { useRef, useState } from 'react'
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import { Box, Typography, useMediaQuery, makeStyles } from "@mui/material";
import img from "../image/pexels-samphan-korwong-6949272.jpg";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import HowToRegOutlinedIcon from "@mui/icons-material/HowToRegOutlined";

import { MuiTelInput } from "mui-tel-input";
const Register = () => {


  

      const navigate = useNavigate();
      const [isValid, setIsValid] = useState(true);

     const [formData, setFormData] =
       useState (
       {
         firstName: "",
         lastName: "",
         email: "",
         password: "",
         confirmPassword: "",
         phoneNumber: "",
       });

         const [errors, setErrors] =
           useState({});



           const isSmallScreen = useMediaQuery("(max-width:300px)");
      const phoneInputRef = useRef(null) ;



         const handleKeyPress = (event) => {
           if (event.key.length === 1 && !/\d/.test(event.key)) {
             // Prevent non-digit characters from being typed
             event.preventDefault();
           }
         };

       const handleChange = (e) => {
         const { name, value } = e.target;
         setFormData({
           ...formData,
           [name]: value,
         });

         //clear errors when the input chnages
         setErrors({
           ...errors,
           [name]: "",
         });
         setIsValid(true); // Reset validation flag on input change
       };

        const handlePhoneChange = (value) => {
          if (value.length <= 15) {
            setFormData({
              ...formData,
              phoneNumber: value,
            });
          }
          //clear errors when the input chnages
          setErrors({
            ...errors,
            phoneNumber: "",
          });
        };



     
   

     

          const handleSubmit = (e) => {
            e.preventDefault();


              let newErrors = {};

              if (!formData.firstName.trim()) {
                newErrors.firstName = "First name is required";
                setErrors(newErrors);
                return;
              } else if (!/^[a-zA-Z\s']+$/.test(formData.firstName)) {
                newErrors.firstName =
                  "name can not have number or spacial character";
                setErrors(newErrors);
                return;
              }

              if (!formData.lastName.trim()) {
                newErrors.lastName = "Last name is required";
                setErrors({});
                return;
              } else if (!/^[a-zA-Z\s']+$/.test(formData.lastName)) {
                newErrors.lastName =
                  "name can not have number or spacial character";
                setErrors({});
                return;
              }

              if (!formData.email.trim()) {
                newErrors.email = "Email is required";
                setErrors(newErrors);
                return;
              } else if (
                !/^[^\s@]+@[^\s@]+\.(?:com|in)$/.test(formData.email)
              ) {
                newErrors.email = "Invalid email address";
                setErrors(newErrors);
                return;
              }

              if (!formData.password.trim()) {
                newErrors.password = "Password is required";
                setErrors(newErrors);
                return;
              } else if (formData.password.length < 6) {
                newErrors.password =
                  "Password must be at least 6 characters long";
                setErrors(newErrors);
                return;
              }

              if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Passwords do not match";
                setErrors(newErrors);
                return;
              }

              if (!formData.phoneNumber.trim()) {
                newErrors.phoneNumber = "Phone number is required";
                setErrors(newErrors);
                return;
              } 
           
            console.log(formData);
            localStorage.setItem("formData", JSON.stringify(formData));
              navigate("/home");
          };


  return (
    <div
      style={{
        height: "120vh",
        paddingTop: "5vh",
        paddingBottom: "7vh",
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Box
          display="flex"
          flexDirection={"column"}
          maxWidth={{ xs: 200, sm: 400, md: 400, lg: 400, xl: 400 }}
          minHeight={{ xs: 500, md: 600 }}
          alignItems="center"
          justifyContent={"center"}
          margin={"auto"}
          padding={3}
          borderRadius={5}
          boxShadow={"5px 5px 10px #ccc"}
          sx={{
            ":hover": {
              boxShadow: "10px 10px 20px #ccc",
            },
            backgroundColor: "white",
          }}
        >
          <Typography
            variant={isSmallScreen ? "body1" : "h3"}
            padding={3}
            textAlign="center"
          >
            Signup
          </Typography>

          <TextField
            label="First Name"
            variant="outlined"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.firstName}
            helperText={errors.firstName}
          />
          <TextField
            label="Last Name"
            variant="outlined"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.lastName}
            helperText={errors.lastName}
          />

          <TextField
            label="Email"
            variant="outlined"
            name="email"
            value={formData.email}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            type="password"
            label="Password"
            variant="outlined"
            name="password"
            value={formData.password}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.password}
            helperText={errors.password}
          />

          <TextField
            type="password"
            label="Confirm Password"
            variant="outlined"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            size={isSmallScreen ? "small" : "medium"}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.75rem" : "1rem" },
            }}
            fullWidth
            margin="normal"
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword}
          />

          <MuiTelInput
            inputRef={(ref) => {
              phoneInputRef.current = ref;
            }}
            name="phoneNumber"
            label="Phone Number"
            onChange={handlePhoneChange}
            onKeyDown={handleKeyPress}
            value={formData.phoneNumber}
            InputProps={{
              style: { fontSize: isSmallScreen ? "0.5rem" : "1rem" },
            }}
            size={isSmallScreen ? "small" : "medium"}
            defaultCountry="IN"
            fullWidth
            margin="normal"
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
          />

          <Button
            endIcon={<HowToRegOutlinedIcon />}
            disabled={!isValid}
            size={isSmallScreen ? "small" : "large"}
            sx={{ marginTop: 3, borderRadius: 3 }}
            type="submit"
            variant="contained"
            color="warning"
          >
            signup
          </Button>

          <br />
          <Typography variant={isSmallScreen ? "body2" : "body1"}>
            <p>
              already have a account?{" "}
              <Link to={"/login"} style={{textDecoration: "none", color: "red"}}>
                Login
              </Link>
            </p>
          </Typography>
        </Box>
      </form>
    </div>
  );
}

export default Register