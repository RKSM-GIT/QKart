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

      history.push("/");
    }

    return (
      <Box className="header">
        <Box className="header-title">
          <img src="logo_light.svg" alt="QKart-icon"></img>
        </Box>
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
    );
};

export default Header;
