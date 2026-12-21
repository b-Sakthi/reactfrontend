import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import PageLoader from "../components/PageLoader";

function NotFound() {
  return (
    <PageLoader title="Tandora | Page Not Found">
      <section className="section">
        <div
          className="tandora-container"
          style={{ textAlign: "center", maxWidth: 640 }}
        >
          <span className="eyebrow">404</span>
          <h1>Page Not Found</h1>
          <p className="lead">
            The page you are looking for does not exist or has been moved. Let
            us guide you back to the studio floor.
          </p>
          <div
            className="btn-group-tandora"
            style={{ justifyContent: "center" }}
          >
            <Button
              component={Link}
              to="/home"
              variant="contained"
              color="primary"
              className="btn-shimmer"
            >
              Return Home
            </Button>
            <Button
              component={Link}
              to="/classes"
              variant="outlined"
              color="secondary"
            >
              Explore Classes
            </Button>
          </div>
        </div>
      </section>
    </PageLoader>
  );
}

export default NotFound;
