import React, { useEffect, useState } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { RiDeleteBinLine } from "react-icons/ri";
import Badge from "../../components/global/Badge";
import {
  formattedDate,
  getInitials,
  gradients,
  roleType,
  statusBadge,
} from "../../components/helpers/ColorAndBadge";
import Pagination from "../../components/global/Pagination";
import api from "../../components/api/api";
import Loader from "../../components/helpers/Loader";
import ErrorLoader from "../../components/helpers/ErrorLoader";
import { modal } from "../../components/helpers/Modal";
import { toast } from "react-toastify";

const AdminUserList = () => {
 
  const [users, setUsers] = useState(null)
  const [loading, setLoading] = useState(true)

  const [currentStatus, setCurrentStatus] = useState("All");
  const fetchData = async () => {
    try {
      const getUsers = await api.get("/api/admin/users?limit=10")
      setUsers(getUsers.data.data);
    } catch (err) {

    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  if (loading) return <Loader />;
  if (!users) return <ErrorLoader />;
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/admin/users/${id}`)
      toast.success("User deleted")
      fetchData()
    } catch (err) {
      toast.error("Something went wrong")
    }
  }
  const deleteUser = (id) => {
    modal.negative(
      "Delete this user?",
      "This permanently removes the account and all its data. This can't be undone.",
      () => handleDelete(id)
    )
  }
  return (
    <div>
      <div>
        <h1 className="font-bold text-2xl">Users</h1>
        <p className="text-sm text-gray-400">
          Everyone registered on the platform. Name comes from the profile or
          company.
        </p>
      </div>

      <div className="border  mt-4 flex gap-3 border-gray-300  py-4.5 px-5 bg-white rounded-t-2xl">
        <div className="flex flex-col gap-2 md:flex-row md:justify-between md:items-center w-full">
          <div className="flex flex-col gap-2  w-full md:w-[25rem] mt-4">
            <div className="flex items-center gap-2 border border-purple-600 rounded-md p-2 focus-within:ring-4 focus-within:ring-purple-100 ">
              <p className="text-gray-600">
                <HiMagnifyingGlass />
              </p>

              <input
                type="text"
                name="search"
                id="search"
                className="outline-none w-full text-gray-600"
                placeholder="Search by name or email"
              />
            </div>
          </div>
          {/* <div className="flex flex-wrap gap-1.5 md:flex">
            {["All", "Seekers", "Companies", "Admins"].map((e) => {
              return (
                <button
                  onClick={() => setCurrentStatus(e)}
                  key={e}
                  className={`px-5 text-[14px] mx-1.5 font-semibold py-2 transition-all duration-200 ease-in-out cursor-pointer border  ${e === currentStatus ? "bg-primary  border-primary text-white" : "bg-white text-gray-600   border-gray-300"} rounded-full`}
                >
                  {e}
                </button>
              );
            })}
          </div> */}
        </div>
      </div>

      {/* Table head part */}
      <div className="w-full text-[12px] overflow-y-scroll lg:overflow-hidden lg:text-[14px] hide-scrollbar border border-t-0 border-gray-300 ">
        <table className="border w-full text-left">
          <thead className="border-b  border-gray-300">
            <tr className="text-[14px] uppercase tracking-wider  text-gray-500">
              <th className=" py-4.5 px-5 font-semibold">USERS</th>
              <th className=" py-4.5 px-5 font-semibold">ROLE</th>
              <th className=" py-4.5 px-5 font-semibold">COMAPANY STATUS</th>
              <th className=" py-4.5 px-5 font-semibold">JOINED</th>
              <th className=" py-4.5 px-5 font-semibold"></th>

            </tr>
          </thead>
          <tbody className="bg-white">
            {users.map(({ id, company, createdAt, email, profile, role }) => {
              const status = company?.status?.toLowerCase() || "-";
              const isAdmin = role === "ADMIN";

              const name = isAdmin
                ? "Admin"
                : company?.name || profile?.fullName;
              return (
                <tr key={id}>
                  <td className=" py-4.5 px-5 font-semibold">
                    <div className="flex gap-3 items-center">
                      <div
                        className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-bold text-sm bg-linear-to-b ${gradients[role]}`}
                      >
                        {getInitials(name)}
                      </div>
                      <div className="flex flex-col ">
                        <h3 className="font-bold -mt-0.5 ">{name}</h3>
                        <span className=" text-[13px]  -mt-0.5 font-semibold text-gray-400">
                          {email}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className=" py-4.5 px-5  text-gray-500">
                    <Badge text={role} type={roleType[role.toLowerCase()]} />
                  </td>
                  <td>
                    {role === "COMPANY" ? (
                      <Badge
                        text={"●  " + status}
                        type={statusBadge[status]}
                      />
                    ) : (
                      <span className="text-gray-400">{status}</span>
                    )}
                  </td>
                  <td className=" py-4.5 px-5 ">  {formattedDate(createdAt)}</td>

                  <td className="flex justify-center items-center  gap-2 py-4.5 px-5 font-semibold">
                    <button className="h-10 w-14 rounded-xl hover:cursor-pointer flex justify-center items-center bg-red-100" onClick={() => deleteUser(id)}>
                      <div className="text-red-600 hover:cursor-pointer">
                        <RiDeleteBinLine size={20} />
                      </div>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Pagination part */}
      {/* <div className="border justify-between   flex gap-3 border-gray-300  py-4.5 px-5 bg-white rounded-b-2xl">
        <div className="text-gray-400">Showing 1 to 7 of 1,789 userss</div>
        <div>
          <Pagination totalPages={22} />
        </div>
      </div> */}
    </div>
  );
};

export default AdminUserList;
