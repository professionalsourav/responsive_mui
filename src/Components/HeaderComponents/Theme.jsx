import { createTheme } from "@mui/material/styles";
// import { ColorTheme } from "../ColorTheme";
import image from "../../image/brandBanner.jpg"
const theme = createTheme({
  palette: {
    redBox: {
      color: "red",
    
    background: `linear-gradient(to bottom right,#04303140, #00606473), url(${image})`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat"
    },
  },
  sizes: {
    boxHeight: "90vh",
    boxWidth: "100%",
  },
});


const buttonTheme = createTheme({
    palette: {
        color: "white"
    }
})

export default theme;
