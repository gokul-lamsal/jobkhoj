import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Loader from "../helpers/Loader";
import ErrorLoader from "../helpers/ErrorLoader";
import api from "../api/api";

const CompanyProfileGate = () => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await api.get("/api/companies/my");
        setCompany(res.data.data);
        setFailed(false);
      } catch (err) {
        if (err.response.status !== 404) setFailed(true);
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, []);

  if (loading) return <Loader />;

  if (failed) {
    return (
      <ErrorLoader
        message="Could not load your company profile. Please try again."
        btnText="Try again"
        redirectTo={null}
      />
    );
  }

  if (!company) {
    return (
      <ErrorLoader
      title={"Company not found!"}
        message="Please create your company profile first."
        btnText="Create Profile"
        redirectTo="/employer/profile"
      />
    );
  }

  if (company.status === "PENDING") {
    return (
      <ErrorLoader
        message="Your company profile is pending admin approval. Please wait for the admin's decision."
        btnText="View Profile"
        redirectTo="/employer/profile"
      />
    );
  }

  if (company.status === "REJECTED") {
    return (
      <ErrorLoader
        message="Your company profile has been rejected by the admin. Contact support if you think this is a mistake."
        btnText="Update Profile"
        redirectTo="/employer/profile"
      />
    );
  }

  return <Outlet  />;
};

export default CompanyProfileGate;
