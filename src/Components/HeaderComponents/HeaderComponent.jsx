import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { lime, purple } from "@mui/material/colors";
import React from "react";
import { keyframes } from "@mui/system";
import Button from "@mui/material/Button";
import theme from "./Theme";
import Navbar from "./Navbar";
import image from "../../image/brandBanner.jpg";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import { Decorator } from "../common/Commoncomponent";




const HeaderComponent = () => {
  return (
    <Box
      sx={{
        //headWrapper
        height: "auto",
        width: "100%",
        background: `linear-gradient(to bottom right,#04303140, #00606473), url(${image})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        minHeight: "90vh",
      }} id="Home"
    >
      <Navbar />
      <Box
        sx={{
          //headcontainer

          height: "auto",
          width: "80%",
          minHeight: "90vh",
          display: "flex",
          flexFlow: "column wrap",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          fontFamily: "roboto",
          color: "#fff",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Typography
            variant="h3"
            component="h4"
            sx={{
              //headerTitle
              fontSize: { xs: "2rem", sm: "3rem" },
              margin: {xs:0, sm:1},
              textAlign: "left",
            }}
          >
            hello people welcome.....
          </Typography>

          <Typography
            variant="h3"
            component="h4"
            sx={{
              //headerDesc
               margin: {xs:0, sm:"1"},
              fontSize: { xs: "1.5rem", sm: "2rem" },
            }}
          >
            Parsh the future of the world
          </Typography>

         
        {Decorator({label: "About Us", withIcon: true, Icon: <ArrowDownwardRoundedIcon/> })}
        
        </Box>
      </Box>
    </Box>
  );
};

export default HeaderComponent;
