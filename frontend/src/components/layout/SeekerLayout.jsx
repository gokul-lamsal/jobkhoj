import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import SeekerNavBar from "../../pages/seeker/SeekerNavBar";
import Footer from "../global/Footer";
import api from "../api/api";

const SeekerLayout = () => {
  const [hasUnread, setHasUnread] = useState(false);

  const fetchData = async () => {
    try {
      const res = await api.get("/api/notifications");
      const unread = res.data.data.filter((n) => !n.isRead);


      setHasUnread(unread.length > 0);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  }
  

  useEffect(() => {
    fetchData(); 
  }, []);

  return (
    <>
      <SeekerNavBar
        hasUnread={hasUnread}
        setHasUnread={setHasUnread}
        navLinks={[
          {
            title: "Browse Jobs",
            location: "/seeker/browse",
          },
          {
            title: "Companies",
            location: "/seeker/company",
          },
          {
            title: "My application",
            location: "/seeker/application",
          },
          {
            title: "Saved job",
            location: "/seeker/saved",
          },
        ]}
      />
      <Outlet context={{ setHasUnread }} />
      <Footer />
    </>
  );
};

export default SeekerLayout;
