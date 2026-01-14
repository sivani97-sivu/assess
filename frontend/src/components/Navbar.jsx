
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#9c27b0" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* App Title */}
        <Typography variant="h6" component="div">
          EmployeeApp
        </Typography>

        {/* Icons */}
        <div>
          <IconButton color="inherit" component={Link} to="/">
            <HomeIcon />
          </IconButton>

          <IconButton color="inherit" component={Link} to="/add">
            <AddIcon />
          </IconButton>
        </div>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;



