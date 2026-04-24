import { Avatar, Box, Typography, useTheme } from '@mui/material'
import React from 'react'
import { Menu, MenuItem, Sidebar } from 'react-pro-sidebar'
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import SourceOutlinedIcon from "@mui/icons-material/SourceOutlined";
import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import StyleOutlinedIcon from "@mui/icons-material/StyleOutlined";

function SideNav() {

    const theme = useTheme();
  return (
    <Sidebar
      style={{
        height: "100%",
        top: "auto",
      }}
      breakPoint="md"
    
    >
      <Box sx={styles.avatarContainer}>
        <Avatar sx={styles.avatar}  src="src/image/5-2.jpg" />
        <Typography variant="body2" sx={styles.yourChannel}>
          Sourav
        </Typography>
        <Typography variant="overline" >
          Admin
        </Typography>
      </Box>
      <Menu>
        <MenuItem active icon={<DashboardOutlinedIcon />}>
          <Typography variant="body2">Dashboard</Typography>
        </MenuItem>
        <MenuItem active icon={<SourceOutlinedIcon />}>
          <Typography variant="overline">heading</Typography>
        </MenuItem>
        <MenuItem active icon={<AnalyticsOutlinedIcon />}>
          <Typography variant="body2">Analytics</Typography>
        </MenuItem>
        <MenuItem active icon={<StyleOutlinedIcon />}>
          <Typography variant="body2">Customization</Typography>
        </MenuItem>
      </Menu>
    </Sidebar>
  );
}


/**@type {import("@mui/material").SxProps} */
const styles = {
avatarContainer: {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    my: 5
},
avatar: {
    width: "40%",
    height: "auto",
},
yourChannel: {
    mt:1
}
}

export default SideNav