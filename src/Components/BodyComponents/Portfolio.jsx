import { Box, Button, Container, Grid, Typography } from "@mui/material";

import React from "react";
import { RenderSectionHeading, Spacing } from "../common/Commoncomponent";
import image1 from "../../image/5-2.jpg";
import image2 from "../../image/5-3.jpg";
import image3 from "../../image/5-4.jpg";
import image4 from "../../image/5-6.jpg";
import image5 from "../../image/5-8.jpg";
import image6 from "../../image/5-9.jpg";
export default function Portfolio() {
  const portfolioData = [
    { url: image1, title: "", link: "" },
    { url: image2, title: "", link: "" },
    { url: image3, title: "", link: "" },
    { url: image4, title: "", link: "" },
    { url: image5, title: "", link: "" },
    { url: image6, title: "", link: "" },
  ];
  return (
    <Box
      sx={{
        //sectiondark
        backgroundColor: "#143438",
      }}
      id= "Portfolio"
    >
      {/* header
    Image Gallery */}
      <Grid
        container
        style={{
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
        }}
      >
        <Grid item xs={12} sm={8}>
          <RenderSectionHeading
            smallText={"Product"}
            heading={"Let's See Our Product"}
            alignCenter={true}
          />
        </Grid>
      </Grid>
      {/* image section */}
      <Container maxWidth="xl">
        <Grid container spacing={2}>
          {portfolioData.map((item, i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}>
              <Box
                sx={{
                  //imagecontainer
                  position: "relative",
                  //   "&: hover $imageOverlay": {
                  //     opacity: 1
                  //   }
                }}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  style={{ width: "100%", height: "auto" }}
                />
                <Box
                  sx={{
                    //imageoverlay
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    top: 0,
                    left: 0,
                    backgroundColor: "#0097a7",
                    color: "#fff",
                    display: "flex",
                    flexFlow: "column wrap",
                    justifyContent: "center",
                    alignItems: "center",
                    opacity: 0,
                    transition: "0.7s",
                  }}
                >
                  <Typography
                    sx={{
                      //overlayTitle

                      fontSize: "2rem",
                      marginBottom: "16px",
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Button variant="text" sx={{ color: "white" }}>
                    visit
                  </Button>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Spacing />
      <Spacing />
    </Box>
  );
}
