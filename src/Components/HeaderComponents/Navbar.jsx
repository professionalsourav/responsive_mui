import React, { useEffect, useState } from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-scroll";
import {

  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useNavigate } from "react-router-dom";



const Navbar = () => {


const navigate = useNavigate();

  const [isVisible, setIsVisible] = useState(true);

   const [open, setOpen] = useState(false);

   const handleToggleDrawer = () => {
     setOpen(!open);
   };

   useEffect(() => {
    const handleResize = () => {
      setIsVisible(window.innerWidth >= 600); // Assuming 'sm' corresponds to a width of 600px
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);


    const handleLogin = () => {
       setOpen(!open);
      navigate("/login")
    }


  return (
    <AppBar
      position="fixed"
      sx={{
        //navbar
        backgroundColor: "#1e464a",
        color: "#fff",
      }}
    >
      <Toolbar
        sx={{
          //toolbar
          display: "flex",
          flexFlow: "row wrap",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h5" component="h6" sx={{ flexGrow: 1 }}>
          Parsh
        </Typography>
        {/* navlinks */}

        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ display: { xs: "block", sm: "none" } }}
          onClick={() => {
            setOpen(!open);
          }} // Hide on larger screens
        >
          <MenuIcon />
        </IconButton>

        <Drawer
          anchor="right"
          open={open}
          onClose={handleToggleDrawer}
          sx={{
            width: 150, // Change the width here
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: 150, // Change the width here as well
              boxSizing: "border-box",
            },
          }}
        >
          <List sx={{ marginTop: "25px", textAlign: "center" }}>
            <ListItem>
              <ListItemText />
              <IconButton
                onClick={() => setOpen(!open)}
                sx={{
                  margin: "auto",
                  "&:hover": { backgroundColor: "#f0f0f0" },
                  cursor: "pointer",
                }}
              >
                <CloseRoundedIcon />
              </IconButton>
            </ListItem>
            <Link to="Home" spy={true} smooth={true} duration={500}>
              <ListItem
                onClick={() => {
                  setOpen(!open);
                }}
              >
                <ListItemText
                  primary="Home"
                  sx={{
                    textAlign: "center",
                    "&:hover": { backgroundColor: "#f0f0f0" },
                    cursor: "pointer",
                  }}
                />
              </ListItem>
            </Link>

            <Link to="About" spy={true} smooth={true} duration={500}>
              <ListItem
                onClick={() => {
                  setOpen(!open);
                }}
              >
                <ListItemText
                  primary="About"
                  sx={{
                    textAlign: "center",
                    "&:hover": { backgroundColor: "#f0f0f0" },
                    cursor: "pointer",
                  }}
                />
              </ListItem>
            </Link>

            <Link to="Portfolio" spy={true} smooth={true} duration={500}>
              <ListItem
                onClick={() => {
                  setOpen(!open);
                }}
              >
                <ListItemText
                  primary="Product"
                  sx={{
                    "&:hover": { backgroundColor: "#f0f0f0" },
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                />
              </ListItem>
            </Link>

            <Link to="Contact" spy={true} smooth={true} duration={500}>
              <ListItem
                onClick={() => {
                  setOpen(!open);
                }}
              >
                <ListItemText
                  primary="Contact"
                  sx={{
                    "&:hover": { backgroundColor: "#f0f0f0" },
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                />
              </ListItem>
            </Link>

            <ListItem onClick={handleLogin}>
              <ListItemText
                primary="Login"
                sx={{
                  "&:hover": { backgroundColor: "#f0f0f0" },
                  cursor: "pointer",
                  textAlign: "center",
                }}
              />
            </ListItem>
          </List>
        </Drawer>

        <Box sx={{ display: isVisible ? "block" : "none" }}>
          <Box>
            <Button sx={{ color: "white" }}>
              <Link to="Home" spy={true} smooth={true} duration={500}>
                Home
              </Link>
            </Button>
            <Button sx={{ color: "white" }}>
              <Link to="About" spy={true} smooth={true} duration={500}>
                about
              </Link>
            </Button>
            <Button sx={{ color: "white" }}>
              <Link to="Portfolio" spy={true} smooth={true} duration={500}>
                Product
              </Link>
            </Button>

            <Button sx={{ color: "white" }}>
              <Link to="Contact" spy={true} smooth={true} duration={500}>
                Contact
              </Link>
            </Button>

            <Button sx={{ color: "white" }} onClick={handleLogin}>
              Login
            </Button>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
