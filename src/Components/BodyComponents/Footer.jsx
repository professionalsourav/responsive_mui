import { Box, IconButton, Typography, Button } from "@mui/material";
import React from "react";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import FavoriteIcon from "@mui/icons-material/Favorite";
export default function Footer() {

     var date = new Date();

     const scrollToTop = () => {
       window.scrollTo({
         top: 0,
         behavior: "smooth",
       });
     };

     
  return (
    <Box
      sx={{
        //footercontainer
        backgroundColor: "#143438",
        color: "#fff",
        padding: 3,
        position: "relative",
      }}
    >
      <IconButton
        sx={{
          position: "absolute",
          right: 5,
          top: -25,
          color: "#ffff",
          backgroundColor: "#0097a7",
        }}
        onClick={scrollToTop}
      >
        <ArrowUpwardIcon />
      </IconButton>
      <Typography variant="body1" component="h4" align="center" color="inherit">
        Developed and designed by Sourav , All Right Reserved ©
        {date.getFullYear()}
      </Typography>
    </Box>
  );
}
