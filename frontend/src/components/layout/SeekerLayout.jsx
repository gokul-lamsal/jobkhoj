import React, { useCallback, useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import SeekerNavBar from "../../pages/seeker/SeekerNavBar";
import Footer from "../global/Footer";
import api from "../api/api";
import { toast } from "react-toastify";

const SeekerLayout = () => {
  const [hasUnread, setHasUnread] = useState(false);
  const seenIdsRef = useRef(new Set()); // ids of notifications we've already seen
  const isFirstLoadRef = useRef(true); // skip toast on the first fetch

  const fetchData = useCallback(async () => {
    try {
      const res = await api.get("/api/notifications");
      const unread = res.data.data.filter((n) => !n.isRead);

      // find unread notifications we haven't seen before
      const newOnes = unread.filter((n) => !seenIdsRef.current.has(n.id));

      if (!isFirstLoadRef.current && newOnes.length > 0) {
        toast.success(
          newOnes.length === 1
            ? "You have a new notification"
            : `You have ${newOnes.length} new notifications`,
        );
      }

      // remember everything currently unread
      unread.forEach((n) => seenIdsRef.current.add(n.id));
      isFirstLoadRef.current = false;

      setHasUnread(unread.length > 0);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  }, []);

  useEffect(() => {
    fetchData(); // initial fetch
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval); // cleanup on unmount
  }, [fetchData]);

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
