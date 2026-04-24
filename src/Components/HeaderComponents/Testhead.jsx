import React from "react";
import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const Testhead = () => {
  return(
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
        Logo
      </Typography>
      <IconButton
        size="large"
        edge="start"
        color="inherit"
        aria-label="menu"
        sx={{ display: { xs: "block", md: "none" } }} // Hide on larger screens
      >
        <MenuIcon />
      </IconButton>
      <Button color="inherit">Button 1</Button>
      <Button color="inherit">Button 2</Button>
      <Button color="inherit">Button 3</Button>
      <Button color="inherit">Button 4</Button>
    </Toolbar>
  </AppBar>
  )
};

export default Testhead;
