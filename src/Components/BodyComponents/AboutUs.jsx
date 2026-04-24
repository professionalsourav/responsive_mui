import { Box, Container, Grid, useMediaQuery } from "@mui/material";
import React from "react";
import {
  CardMedia,
  Divider,
  RenderSectionHeading,
  Spacing,
} from "../common/Commoncomponent";
import { useTheme } from "@mui/material/styles";
import image from "../../image/About.jpg";
import AddLocationIcon from "@mui/icons-material/AddLocation";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import AlbumIcon from "@mui/icons-material/Album";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
const AboutUs = () => {
  const theme = useTheme();
  

  const CardMediaData = [
    {
      title: "Token",
      description:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus.",
      Icon: <AdminPanelSettingsIcon />,
    },
    {
      title: "Game",
      description:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus.",
      Icon: <SportsEsportsIcon />,
    },
    {
      title: "Odessy",
      description:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus.",
      Icon: <AlbumIcon />,
    },
    {
      title: "Crypto",
      description:
        "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus.",
      Icon: <CurrencyBitcoinIcon />,
    },
  ];
  return (
    <>
      <Box
        sx={{
          backgroundColor: "#1e464a",
          padding: "10, 0, 8, 0",
          margin: "10",
        }}

        id="About"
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
                smallText={"ABOUT Us"}
                heading={"Hello This is parsh"}
                description={
                  "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis, hic eligendi vel voluptas quibusdam aut fuga pariatur dolorum at exercitationem voluptatem adipisci maxime iusto eum recusandae quam illo temporibus."
                }
              />
              <br />
              {/* <CardMedia
                label={"label1"}
                description={"desc"}
                Icon={<AddLocationIcon />}
              /> */}
              <Grid container>
                {CardMediaData.map((item, i) => (
                  <Grid item xs={12} sm={6}>
                    <CardMedia
                      key={i}
                      label={item.title}
                      description={item.description}
                      Icon={item.Icon}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Spacing />
      </Box>
    </>
  );
};

export default AboutUs;
