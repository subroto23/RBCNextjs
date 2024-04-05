"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import Link from "next/link";
import Image from "next/image";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import UseSingleUserCada from "@/Components/utils/SingleUserCada";

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [stickyClass, setStickyClass] = React.useState("");
  const { user, loading, LogoutFirebase } = React.useContext(AuthContext);
  const { data, isLoading } = useGetSingleUserQuery();
  React.useEffect(() => {
    window.addEventListener("scroll", stickNavbar);
    return () => window.removeEventListener("scroll", stickNavbar);
  }, []);
  const stickNavbar = () => {
    if (window !== undefined) {
      let windowHeight = window.scrollY;
      // window height changed for the demo
      windowHeight > 100
        ? setStickyClass(
            `fixed top-0 transition z-50 duration-700 ease-out md:ease-in`
          )
        : setStickyClass("");
    }
  };
  //Due Month Values Count
  const dueCount = UseSingleUserCada();
  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const PageLink = (
    <>
      <Link href="/">
        <Button
          onClick={handleCloseNavMenu}
          sx={{ my: 2, color: "white", display: "block" }}
        >
          হোম
        </Button>
      </Link>
      <Link href="/upcomming">
        <Button
          onClick={handleCloseNavMenu}
          sx={{ my: 2, color: "white", display: "block" }}
        >
          উৎসব
        </Button>
      </Link>
      {!loading && user ? null : (
        <Link href="/signup">
          <Button
            onClick={handleCloseNavMenu}
            sx={{ my: 2, color: "white", display: "block" }}
          >
            রেজিস্টেশন
          </Button>
        </Link>
      )}
      {!loading &&
        !isLoading &&
        user?.email &&
        data &&
        data?.email &&
        data?.role !== "user" && (
          <>
            <Link href="/pujacada">
              <Button
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                পূজার প্রণামী
              </Button>
            </Link>
            <Link href="/pujacalculation">
              <Button
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                পূজার হিসাব
              </Button>
            </Link>
          </>
        )}
      {(!loading &&
        !isLoading &&
        user?.email &&
        data &&
        data?.email &&
        data?.role == "rbc") ||
        (data?.role == "admin" && (
          <>
            <Link href="/earn-view">
              <Button
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                আয়ের বিবারণ
              </Button>
            </Link>
            <Link href="/spend-view">
              <Button
                onClick={handleCloseNavMenu}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                ব্যায়ের বিবারণ
              </Button>
            </Link>
          </>
        ))}
    </>
  );

  const MenuItemLink = (
    <>
      <Link href="/">
        <MenuItem
          onClick={handleCloseUserMenu}
          className="text-black font-bold hover:text-violet-600"
        >
          <Typography textAlign="center">হোম</Typography>
        </MenuItem>
      </Link>
      <Link href="/upcomming">
        <MenuItem
          onClick={handleCloseUserMenu}
          className="text-black font-bold hover:text-violet-600"
        >
          <Typography textAlign="center">উৎসব</Typography>
        </MenuItem>
      </Link>
      {!loading &&
        !isLoading &&
        user?.email &&
        data &&
        data?.email &&
        data?.role !== "user" && (
          <>
            <Link href="/pujacada">
              <MenuItem
                onClick={handleCloseUserMenu}
                className="text-black font-bold hover:text-violet-600"
              >
                <Typography textAlign="center">পূজার প্রণামী</Typography>
              </MenuItem>
            </Link>
            <Link href="/pujacalculation">
              <MenuItem
                onClick={handleCloseUserMenu}
                className="text-black font-bold hover:text-violet-600"
              >
                <Typography textAlign="center">পূজার হিসাব</Typography>
              </MenuItem>
            </Link>
          </>
        )}
      {(!loading &&
        !isLoading &&
        user?.email &&
        data &&
        data?.email &&
        data?.role === "rbc") ||
        (data?.role === "admin" && (
          <>
            <Link href="/earn-view">
              <MenuItem
                onClick={handleCloseUserMenu}
                className="text-black font-bold hover:text-violet-600"
              >
                <Typography textAlign="center">আয়ের বিবারণ</Typography>
              </MenuItem>
            </Link>
            <Link href="/spend-view">
              <MenuItem
                onClick={handleCloseUserMenu}
                className="text-black font-bold hover:text-violet-600"
              >
                <Typography textAlign="center">ব্যায়ের বিবারণ</Typography>
              </MenuItem>
            </Link>
          </>
        ))}
      <Link href="/signup">
        <MenuItem
          onClick={handleCloseUserMenu}
          className="text-black font-bold hover:text-violet-600"
        >
          <Typography textAlign="center">রেজিস্টেশন</Typography>
        </MenuItem>
      </Link>
    </>
  );

  return (
    <AppBar position="static">
      <div
        className={` bg-gradient-to-br via-blue-600 z-50 from-violet-600 to-violet-500 backdrop-blur-2xl  text-gray-200 text-sm w-full ${stickyClass}`}
      >
        <Toolbar disableGutters className=" max-w-7xl mx-auto">
          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <Link href="/">
              <Image
                className="h-8 w-auto ring-offset-rbcPrimary contrast-200 hover:bg-dark hover:mix-blend-darken  bg-blend-overlay"
                src="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
                width="50"
                height="50"
                alt="Logo"
              />
            </Link>
          </Box>
          {/* Mobile SHOW */}

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
              }}
            >
              {MenuItemLink}
            </Menu>
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
            }}
          >
            <Link href="/">
              <Image
                className="h-8 w-auto ring-offset-rbcPrimary contrast-200 hover:bg-dark hover:mix-blend-darken  bg-blend-overlay"
                src="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
                width="50"
                height="50"
                alt="Logo"
              />
            </Link>
          </Box>
          {data?.role == "rbc" ? (
            <div>
              <span className="indicator-item badge badge-secondary">
                বকেয়া চাঁদা {Number(dueCount) * 50} /=
              </span>
            </div>
          ) : null}

          <Box
            sx={{
              flexGrow: { md: 1, sm: 0, xs: 0 },
              display: { xs: "none", md: "flex" },
            }}
            alignItems={"center"}
            justifyContent={"center"}
          >
            {PageLink}
          </Box>

          {!loading && user?.email ? (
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
          ) : (
            <>
              <Link href="/login">
                <Button
                  onClick={handleCloseNavMenu}
                  sx={{ my: 2, color: "white", display: "block" }}
                >
                  লগইন করুন
                </Button>
              </Link>
            </>
          )}
        </Toolbar>
      </div>
    </AppBar>
  );
}
export default Navbar;
