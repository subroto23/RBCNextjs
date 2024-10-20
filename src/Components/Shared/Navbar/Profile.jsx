import * as React from "react";
import Tooltip from "@mui/material/Tooltip";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
const Profile = ({ user }) => {
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const { LogoutFirebase } = React.useContext(AuthContext);
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  return (
    <>
      <Box sx={{ flexGrow: 0 }}>
        <Tooltip title="Open settings">
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
            <Image
              width={55}
              height={50}
              alt="Remy Sharp"
              src={user?.photoURL}
              className="rounded-full border"
            />
          </IconButton>
        </Tooltip>
        <Menu
          sx={{ mt: "60px" }}
          id="menu-appbar"
          anchorEl={anchorElUser}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          keepMounted
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
          open={Boolean(anchorElUser)}
          onClose={handleCloseUserMenu}
        >
          <MenuItem
            onClick={handleCloseUserMenu}
            className="text-black font-bold hover:text-violet-600"
          >
            <Button>
              <Link href="/dashboard">
                <Typography textAlign="center">ড্যাশবোর্ড</Typography>
              </Link>
            </Button>
          </MenuItem>
          <MenuItem
            onClick={handleCloseUserMenu}
            className="text-black font-bold hover:text-violet-600"
          >
            <Button
              onClick={() => {
                LogoutFirebase();
              }}
            >
              <Typography textAlign="center">লগ আউট</Typography>
            </Button>
          </MenuItem>
        </Menu>
      </Box>
    </>
  );
};

export default Profile;
