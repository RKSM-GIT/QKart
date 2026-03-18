import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Avatar, Button, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import "./Header.css";

const Header = ({ children, hasHiddenAuthButtons }) => {
    const history = useHistory();

    const [username, setUsername] = useState(undefined);

    useEffect(() => {
      setUsername(localStorage.getItem("username"));
    }, []);

    function logout() {
      localStorage.removeItem("username");
      localStorage.removeItem("balance");
      localStorage.removeItem("token");

      setUsername(undefined);

      if (history.location.pathname === "/") {
        window.location.reload();
      } else {
        history.push("/");
      }
    }

    return (
      <Box className="header">
        <Box className="header-title" sx={{order: 1}}>
          <img src="logo_light.svg" alt="QKart-icon"></img>
        </Box>

        {children && (
          <Box
            sx={{
              width: { xs: "100%", md: "30vw" },
              order: { xs: 3, md: 2 },
              flexBasis: { xs: "100%", md: "auto" },
              flexGrow: { md: 0 },
              mt: { xs: 2, md: 0 }
            }}
          >
            {children}
          </Box>
        )}

        <Box sx={{ order: { xs: 2, md: 3 } }}>
          { hasHiddenAuthButtons &&
            <Button
              className="explore-button"
              startIcon={<ArrowBackIcon />}
              variant="text"
              onClick={() => history.push("/")}
            >
              Back to explore
            </Button>
          }
          { !hasHiddenAuthButtons && !username &&
            <Stack spacing={2} direction="row">
              <Button variant="text" onClick={() => history.push("/login")}>
                LOGIN
              </Button>
              <Button variant="contained" onClick={() => history.push("/register")}>
                REGISTER
              </Button>
            </Stack>
          }
          { !hasHiddenAuthButtons && username &&
            <Stack spacing={2} direction="row" alignItems="center">
              <Avatar alt={username} src="/avatar.png" />
            
              <p>{username}</p>
            
              <Button variant="text" onClick={logout}>
                LOGOUT
              </Button>
            </Stack>
          }
        </Box>
      </Box>
    );
};

export default Header;
