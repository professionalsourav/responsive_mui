import { Box, Button, Container, Grid, TextField, useMediaQuery } from "@mui/material";
import React, { useState } from "react";
import { RenderSectionHeading, Spacing } from "../common/Commoncomponent";
import { useTheme } from "@mui/material/styles";
import image from "../../image/contact.jpg";

const Contact = () => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("xs"));
const [isValid, setIsValid] = useState(true);

  const [state, setState] = useState({
    
      Name: "",
      email: "",
      messages: "",
    
  });

         const [errors, setErrors] = useState({});


   const handleChange = (e) => {
     const { name, value } = e.target;
     setState({
       ...state,
       [name]: value,
     });

     //clear errors when the input chnages
     setErrors({
       ...errors,
       [name]: "",
     });
     setIsValid(true); // Reset validation flag on input change
   };
  const handleSubmit = (e) => {
   e.preventDefault()


    let newErrors = {};

                    if (!state.Name.trim()) {
                      newErrors.Name = " name is required";
                      setErrors(newErrors);
                      return;
                    } else if (!/^[a-zA-Z\s']+$/.test(state.Name)) {
                      newErrors.Name =
                        "name can not have number or spacial character";
                      setErrors(newErrors);
                      return;
                    }

                       if (!state.email.trim()) {
                         newErrors.email = "Email is required";
                         setErrors(newErrors);
                         return;
                       } else if (
                         !/^[^\s@]+@[^\s@]+\.(?:com|in)$/.test(state.email)
                       ) {
                         newErrors.email = "Invalid email address";
                         setErrors(newErrors);
                         return;
                       }

                        
                    if (!state.messages.trim()) {
                      newErrors.messages = " name is required";
                      setErrors(newErrors);
                      return;
                    } 


                    console.log(state)
                    setState(   {Name: "",
      email: "",
      messages: ""}
    )

                       
  }

  return (
    <>
      <Box
        sx={{
          backgroundColor: "#1e464a",
          padding: "10, 0, 8, 0",
          margin: "10",
        }}
        id="Contact"
      >
        <Spacing />

        <Box sx={{ padding: "10" }}>
          <Grid container spacing={2}>
            <Grid item sm={5} xs={12}>
              <Container maxWidth="xl">
                <img
                  src={image}
                  alt=" about us"
                  style={{
                    width: "100%",
                    height: "auto",
                  }}
                />
              </Container>
            </Grid>

            <Grid item xs={12} sm={7}>
              <RenderSectionHeading
                smallText={"Contact Us"}
                heading={"Seems to be interested"}
                description={
                  "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus."
                }
              />
              <br />
              <form onSubmit={handleSubmit}>
                <Grid container>
                  <Grid
                    item
                    xs={12}
                    sm={10}
                    sx={{ marginBottom: 1, marginRight: 1, marginLeft: 1 }}
                  >
                    <TextField
                      label="Name"
                      variant="outlined"
                      fullWidth={true}
                      name="Name"
                      error={!!errors.Name}
                      helperText={errors.Name}
                      value={state.Name}
                      onChange={handleChange}
                      sx={{
                        "& label.Mui-focused": {
                          color: "green", // Color when focused
                        },
                        "& label": {
                          color: "white", // Color of the label
                        },
                        "& input": {
                          color: "white", // Color of the text inside the input
                        },

                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "white", // Border color
                          },
                          "&:hover fieldset": {
                            borderColor: "blue", // Border color on hover
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "green", // Border color when focused
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={10}
                    sx={{ marginBottom: 1, marginRight: 1, marginLeft: 1 }}
                  >
                    <TextField
                      label="Email"
                      variant="outlined"
                      fullWidth={true}
                      name="email"
                      value={state.email}
                      onChange={handleChange}
                      error={!!errors.email}
                      helperText={errors.email}
                      sx={{
                        "& label.Mui-focused": {
                          color: "green", // Color when focused
                        },
                        "& label": {
                          color: "white", // Color of the label
                        },
                        "& input": {
                          color: "white", // Color of the text inside the input
                        },

                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "white", // Border color
                          },
                          "&:hover fieldset": {
                            borderColor: "blue", // Border color on hover
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "green", // Border color when focused
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={10}
                    sx={{ marginBottom: 1, marginRight: 1, marginLeft: 1 }}
                  >
                    <TextField
                      label="message"
                      variant="outlined"
                      fullWidth={true}
                      name="messages"
                      value={state.messages}
                      onChange={handleChange}
                      error={!!errors.messages}
                      helperText={errors.messages}
                      multiline
                      rows={5}
                      sx={{
                        "& label.Mui-focused": {
                          color: "green", // Color when focused
                        },
                        "& label": {
                          color: "white", // Color of the label
                        },
                        "& input": {
                          color: "white", // Color of the text inside the input
                        },

                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            borderColor: "white", // Border color
                          },
                          "&:hover fieldset": {
                            borderColor: "blue", // Border color on hover
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "green", // Border color when focused
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={8}
                    sm={4}
                    sx={{
                      margin: { xs: "0px 14%", sm: "0px 25%", md: "0px 13rem" },
                    }}
                  >
                    <Button
                      variant="outlined"
                      disabled={!isValid}
                      type="submit"
                      fullWidth={true}
                      sx={{ backgroundColor: "#0097a7", color: "#fff" }}
                    >
                      Submit
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Grid>
          </Grid>
        </Box>
        <Spacing />
      </Box>
    </>
  );
};

export default Contact;
