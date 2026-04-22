"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Link from "next/link";
import Image from "next/image";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
import UseSingleUserCada from "@/Components/utils/SingleUserCada";
import { userAgentFromString } from "next/server";
import dynamic from "next/dynamic";

function Navbar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [stickyClass, setStickyClass] = React.useState("");
  const { user, loading, LogoutFirebase } = React.useContext(AuthContext);
  const { data, isLoading } = useGetSingleUserQuery();

  const Profile = dynamic(() => import("./Profile"), {
    ssr: false,
  });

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

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  // if (loading || isLoading) {
  //   return (
  //     <div class="flex items-center justify-center h-screen">
  //       <div class="relative">
  //         <div class="h-24 w-24 rounded-full border-t-8 border-b-8 border-gray-200"></div>
  //         <div class="absolute top-0 left-0 h-24 w-24 rounded-full border-t-8 border-b-8 border-blue-500 animate-spin"></div>
  //       </div>
  //     </div>
  //   );
  // }
  const isNotUserRole =
    user?.email && data && data?.email && data?.role !== "user";
  const isRbcRole = user?.email && data && data?.email && data?.role === "rbc";

  const isAdminRole =
    user?.email && data && data?.email && data?.role === "admin";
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
      {user ? null : (
        <Link href="/signup">
          <Button
            onClick={handleCloseNavMenu}
            sx={{ my: 2, color: "white", display: "block" }}
          >
            রেজিস্টেশন
          </Button>
        </Link>
      )}
      {isNotUserRole && (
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
      {(isRbcRole || isAdminRole) && (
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
      )}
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
      {isNotUserRole && (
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
      {(isRbcRole || isAdminRole) && (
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
      )}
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
              <Profile user={user} />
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
// "use client";
// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import IconButton from "@mui/material/IconButton";
// import Typography from "@mui/material/Typography";
// import Menu from "@mui/material/Menu";
// import MenuIcon from "@mui/icons-material/Menu";
// import Button from "@mui/material/Button";
// import MenuItem from "@mui/material/MenuItem";
// import Link from "next/link";
// import Image from "next/image";
// import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
// import { useGetSingleUserQuery } from "@/redux/services/authUser/authUserSlice";
// import UseSingleUserCada from "@/Components/utils/SingleUserCada";
// import dynamic from "next/dynamic";

// const Profile = dynamic(() => import("./Profile"), {
//   ssr: false,
//   loading: () => <div className="w-8 h-8 bg-gray-300 rounded-full animate-pulse"></div>
// });

// function Navbar() {
//   const [anchorElNav, setAnchorElNav] = React.useState(null);
//   const [anchorElUser, setAnchorElUser] = React.useState(null);
//   const [stickyClass, setStickyClass] = React.useState("");
//   const { user, loading, LogoutFirebase } = React.useContext(AuthContext);
//   const { data, isLoading } = useGetSingleUserQuery();
//   const dueCount = UseSingleUserCada();

//   const stickNavbar = React.useCallback(() => {
//     if (typeof window !== "undefined") {
//       let windowHeight = window.scrollY;
//       windowHeight > 100
//         ? setStickyClass(`fixed top-0 transition z-50 duration-700 ease-out md:ease-in`)
//         : setStickyClass("");
//     }
//   }, []);

//   React.useEffect(() => {
//     window.addEventListener("scroll", stickNavbar);
//     return () => window.removeEventListener("scroll", stickNavbar);
//   }, [stickNavbar]);

//   const handleOpenNavMenu = (event) => {
//     setAnchorElNav(event.currentTarget);
//   };

//   const handleCloseNavMenu = () => {
//     setAnchorElNav(null);
//   };

//   const handleCloseUserMenu = () => {
//     setAnchorElUser(null);
//   };

//   const isNotUserRole = user?.email && data && data?.email && data?.role !== "user";
//   const isRbcRole = user?.email && data && data?.email && data?.role === "rbc";
//   const isAdminRole = user?.email && data && data?.email && data?.role === "admin";

//   const PageLink = React.useMemo(() => (
//     <>
//       <Link href="/">
//         <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//           হোম
//         </Button>
//       </Link>
//       <Link href="/upcomming">
//         <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//           উৎসব
//         </Button>
//       </Link>
//       {!user && (
//         <Link href="/signup">
//           <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//             রেজিস্টেশন
//           </Button>
//         </Link>
//       )}
//       {isNotUserRole && (
//         <>
//           <Link href="/pujacada">
//             <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//               পূজার প্রণামী
//             </Button>
//           </Link>
//           <Link href="/pujacalculation">
//             <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//               পূজার হিসাব
//             </Button>
//           </Link>
//         </>
//       )}
//       {(isRbcRole || isAdminRole) && (
//         <>
//           <Link href="/earn-view">
//             <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//               আয়ের বিবারণ
//             </Button>
//           </Link>
//           <Link href="/spend-view">
//             <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//               ব্যায়ের বিবারণ
//             </Button>
//           </Link>
//         </>
//       )}
//     </>
//   ), [user, isNotUserRole, isRbcRole, isAdminRole]);

//   const MenuItemLink = React.useMemo(() => [
//     <Link key="home" href="/">
//       <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//         <Typography textAlign="center">হোম</Typography>
//       </MenuItem>
//     </Link>,
//     <Link key="upcoming" href="/upcomming">
//       <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//         <Typography textAlign="center">উৎসব</Typography>
//       </MenuItem>
//     </Link>,
//     ...(isNotUserRole ? [
//       <Link key="pujacada" href="/pujacada">
//         <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//           <Typography textAlign="center">পূজার প্রণামী</Typography>
//         </MenuItem>
//       </Link>,
//       <Link key="pujacalculation" href="/pujacalculation">
//         <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//           <Typography textAlign="center">পূজার হিসাব</Typography>
//         </MenuItem>
//       </Link>,
//     ] : []),
//     ...((isRbcRole || isAdminRole) ? [
//       <Link key="earn" href="/earn-view">
//         <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//           <Typography textAlign="center">আয়ের বিবারণ</Typography>
//         </MenuItem>
//       </Link>,
//       <Link key="spend" href="/spend-view">
//         <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//           <Typography textAlign="center">ব্যায়ের বিবারণ</Typography>
//         </MenuItem>
//       </Link>,
//     ] : []),
//     !user && (
//       <Link key="signup" href="/signup">
//         <MenuItem onClick={handleCloseUserMenu} className="text-black font-bold hover:text-violet-600">
//           <Typography textAlign="center">রেজিস্টেশন</Typography>
//         </MenuItem>
//       </Link>
//     ),
//   ].filter(Boolean), [user, isNotUserRole, isRbcRole, isAdminRole]);

//   // লোডিং স্টেট
//   if (loading || isLoading) {
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <div className="relative">
//           <div className="h-24 w-24 rounded-full border-t-8 border-b-8 border-gray-200"></div>
//           <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-t-8 border-b-8 border-blue-500 animate-spin"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <AppBar position="static">
//       <div className={`bg-gradient-to-br via-blue-600 z-50 from-violet-600 to-violet-500 backdrop-blur-2xl text-gray-200 text-sm w-full ${stickyClass}`}>
//         <Toolbar disableGutters className="max-w-7xl mx-auto">
//           {/* Desktop Logo */}
//           <Box sx={{ display: { xs: "none", md: "flex" } }}>
//             <Link href="/">
//               <Image
//                 className="h-8 w-auto ring-offset-rbcPrimary contrast-200 hover:bg-dark hover:mix-blend-darken bg-blend-overlay"
//                 src="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
//                 width={50}
//                 height={50}
//                 alt="Logo"
//               />
//             </Link>
//           </Box>

//           {/* Mobile Menu Button */}
//           <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
//             <IconButton
//               size="large"
//               aria-label="account of current user"
//               aria-controls="menu-appbar"
//               aria-haspopup="true"
//               onClick={handleOpenNavMenu}
//               color="inherit"
//             >
//               <MenuIcon />
//             </IconButton>
//             <Menu
//               id="menu-appbar"
//               anchorEl={anchorElNav}
//               anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
//               keepMounted
//               transformOrigin={{ vertical: "top", horizontal: "left" }}
//               open={Boolean(anchorElNav)}
//               onClose={handleCloseNavMenu}
//               sx={{ display: { xs: "block", md: "none" } }}
//             >
//               {MenuItemLink}
//             </Menu>
//           </Box>

//           {/* Mobile Logo */}
//           <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
//             <Link href="/">
//               <Image
//                 className="h-8 w-auto ring-offset-rbcPrimary contrast-200 hover:bg-dark hover:mix-blend-darken bg-blend-overlay"
//                 src="https://cdn.freebiesupply.com/logos/thumbs/1x/red-radio-integridad-min-logo.png"
//                 width={50}
//                 height={50}
//                 alt="Logo"
//               />
//             </Link>
//           </Box>

//           {/* Due Count */}
//           {data && data?.role === "rbc" && (
//             <div>
//               <span className="indicator-item badge badge-secondary">
//                 বকেয়া চাঁদা {Number(dueCount) * 50} /=
//               </span>
//             </div>
//           )}

//           {/* Desktop Links */}
//           <Box
//             sx={{ flexGrow: { md: 1, sm: 0, xs: 0 }, display: { xs: "none", md: "flex" } }}
//             alignItems="center"
//             justifyContent="center"
//           >
//             {PageLink}
//           </Box>

//           {/* Auth Section */}
//           {!loading && user?.email ? (
//             <Profile user={user} />
//           ) : (
//             <Link href="/login">
//               <Button onClick={handleCloseNavMenu} sx={{ my: 2, color: "white", display: "block" }}>
//                 লগইন করুন
//               </Button>
//             </Link>
//           )}
//         </Toolbar>
//       </div>
//     </AppBar>
//   );
// }

// export default Navbar;