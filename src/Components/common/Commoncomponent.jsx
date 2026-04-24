import React from 'react'
import { Box, Grid, Typography } from "@mui/material";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import Avatar from "@mui/material/Avatar";
export const Decorator = ({label,withIcon, Icon, styles}) => {
  return (
    <Box
      sx={{
        //decorator
        display: "flex",
        fontWeight: "bolder",
        fontFamily: "roboto",
        position: "relative",
        marginTop: "20px",
        "&:before": {
          width: "40px",
          height: "40px",
          backgroundColor: "#0097a7",
          content: '""',
          borderRadius: "50%",
          marginLeft: { xs: 1, md: 0 },
        },
      }}
      style={styles}
    >
      <Typography
        variant="span"
        sx={{
          //decorator Text
          lineHeight: "40px",
          position: "absolute",
          left: "20px",
          color: "white",
        }}
      >
        {label}
      </Typography>

      {withIcon ? (
        <Typography
          variant="span"
          sx={{
            //arrow
            lineHeight: "55px",
            position: "absolute",
            left: "95px",
            animationName: "upDown",
            animationDuration: "0.7s",
            animationIterationCount: "infinite",

            //creating the animationn
            "@global": {
              "@keyFrames upDown": {
                "0%": {
                  padding: "0px",
                  transform: "scale(1,1)",
                },
                "100%": {
                  padding: "10px",
                  transform: "scale(1,2)",
                },
              },
            },
          }}
        >
         
          {Icon}
        </Typography>
      ) : null}
    </Box>
  );
};

export const Spacing = () => {
    return(
        <Box sx={{ width: "100%", height: "5vh"}}>

        </Box>
    )
}

export const Divider = ({style}) => {
    return (
      <Box
        variant="span"
        sx={{
          width: "60px",
          height: "4px",
          backgroundColor: "#0097a7",
          marginLeft: { xs: 1, md: 0 },
        }}
        style={style}
       
      ></Box>
    );
}

export const RenderSectionHeading = ({smallText, description,heading, alignCenter}) => {
  return (
    <Box
      sx={{
        //heading container
        paddingTop: 1,
        paddingBottom: 1,
      }}
    >
      <Decorator
        label={smallText}
        withIcon={false}
        styles={alignCenter ? { width: "100px", margin: "10px auto" } : {}}
      />
      <Typography
        variant="h4"
        align={alignCenter ? "center" : "left"}
        sx={{
          //sectionHeading
          color: "white",
          paddingTop: 1,
          paddingBottom: 1,
          marginTop: 2,

          marginLeft: { xs: 1, md: 0 },
        }}
      >
        {heading}
      </Typography>
      <Divider
        style={alignCenter ? { margin: "16px auto" } : { margin: "0px 8px" }}
      />
      <Typography
        //description
        variant="body1"
        align={alignCenter ? "center" : "left"}
        component="h6"
        sx={{ color: "white", marginTop: 2, marginLeft: { xs: 1, md: 0 } }}
      >
        {description}
      </Typography>
    </Box>
  );
};


export const CardMedia = ({label, description, Icon}) => {
return (
  <Grid container>
    <Grid
      item
      xs={3}
      sx={{
        //avatarcont
        display: "flex",
        flexFlow: "row",
        justifyContent: "center",
        // alignItems: "center",
        marginTop: 2
      }}
    >
      <Avatar
        sx={{
          //avatar
          backgroundColor: "#0097a7",
          color: "#fff",
        }}
      >
        {Icon}
      </Avatar>
    </Grid>
    <Grid
      item
      xs={9}
      sx={{
        //label

        color: "#fff",
      }}
    >
      <br />
      <Typography variant="body1" component="h6" gutterBottom>
        {label}
      </Typography>

      <Typography variant="caption" gutterBottom
     >
        {description}
      </Typography>
    </Grid>
  </Grid>
);

};