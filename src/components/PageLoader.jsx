import React, { useEffect } from "react";

function PageLoader({ title, children }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  return <main>{children}</main>;
}

export default PageLoader;
