import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { Home, ArrowBack } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import "./NotFound.scss";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <Box className="not-found-container">
      <Container maxWidth="md">
        <Box className="not-found-content">
          <Typography variant="h1" className="error-code">
            404
          </Typography>

          <Typography variant="h4" className="error-title">
            Page Not Found
          </Typography>

          <Typography variant="body1" className="error-description">
            The page you're looking for doesn't exist or has been moved.
          </Typography>

          <Box className="action-buttons">
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={handleGoBack}
              className="back-button"
            >
              Go Back
            </Button>

            <Button
              variant="contained"
              startIcon={<Home />}
              component={Link}
              to="/dashboard"
              className="home-button"
            >
              Go Home
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;
