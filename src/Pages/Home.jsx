import { Box, CssBaseline, ThemeProvider, Typography } from "@mui/material";
import React from "react";
import theme from "../config/Hometheme";
import SideNav from "../Components/DashboardComponent/SideNav";
import { AppHeader } from "../Components/DashboardComponent/AppHeader";

const Home = () => {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <AppHeader/>
        <Box sx={styles.container}>
            <SideNav/>
            <Box component={"main"} sx={styles.mainSection}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe quas veritatis blanditiis quisquam earum est eius, consectetur temporibus modi illum assumenda quia non commodi deserunt voluptates error corrupti dolorum magni?
            </Box>
          </Box>
      </ThemeProvider>
    </>
  );
};

/**@type {import("@mui/material").SxProps} */
const styles = {
container: {
  display: "flex",
  bgcolor: "netural.light",
  height: "calc(100% - 64px)"
},
mainSection: {
  p: 1,
  width: "100%",
  height: "100%",
  overflow: "auto"
}
}

export default Home;
