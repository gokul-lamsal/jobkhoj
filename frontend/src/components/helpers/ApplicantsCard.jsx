import React, { useState } from 'react'
import Badge from '../global/Badge';
import { statusBadge } from './ColorAndBadge';
import { MdOutlineEmail } from "react-icons/md";
import { FiCheck, FiPhone, FiX } from "react-icons/fi";
import Button from '../global/Button';
import { LuDownload } from "react-icons/lu";
import Tag from '../global/Tag';



const ApplicantsCard = ({
  name,
  initials,
  email,
  phone,
  skills = [],
  coverletter = "",
  appliedDate,
  resumeUrl,
  status,
  onAccept,
  onReject,
  viewOnly = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  const isPending = status.toLowerCase() === "pending";
  const isLong = coverletter.length > 90;
  const redirectUrl = resumeUrl
    ? `${import.meta.env.VITE_API_URL}${resumeUrl.startsWith("/") ? "" : "/"}${resumeUrl}`
    : null;

  const MAX_VISIBLE_SKILLS = 6;
  const visibleSkills = (skills || []).filter(Boolean);
  const shownSkills = visibleSkills.slice(0, MAX_VISIBLE_SKILLS);
  const extraSkills = visibleSkills.length - shownSkills.length;

  return (
    <div className="flex h-full cursor-pointer flex-col gap-4 rounded-2xl border border-gray-300 bg-white p-4 transition-all duration-200 ease-out hover:scale-[1.02] hover:shadow sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-bl from-violet-500 to-fuchsia-500 text-xl font-bold text-white">
            {initials}
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-x-2">
              <div className='truncate text-lg font-bold sm:text-xl'>
                {name}
              </div>
              <div className="text-[14px] text-gray-500">
                ({appliedDate})

              </div>
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[14px]">
              <p className="flex min-w-0 items-center gap-1 break-all text-gray-500">
                <MdOutlineEmail className="shrink-0" />
                {email}
              </p>
              <p className="flex min-w-0 items-center gap-1 text-gray-500">
                <FiPhone className="shrink-0" />
                {phone}
              </p>
            </div>
          </div>
        </div>

        <div className="ml-auto flex shrink-0 flex-col items-end gap-2">
          <Badge
            type={statusBadge[status.toLowerCase()]}
            text={"● " + status}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {shownSkills.map((skill) => (
          <Tag key={skill} tag={skill} />
        ))}
        {extraSkills > 0 && (
          <span
            title={visibleSkills.slice(MAX_VISIBLE_SKILLS).join(", ")}
            className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500"
          >
            +{extraSkills} more
          </span>
        )}
        {visibleSkills.length === 0 && (
          <p className="text-sm text-gray-400">No skills listed</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex h-5 items-center justify-between">
          <p className="text-sm font-medium text-gray-500">Cover letter</p>

          {isLong && (
            <button
              type="button"
              onClick={() => {
                setExpanded((prev) => !prev);
              }}
              className="cursor-pointer text-sm font-medium text-violet-600 hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        <div className="min-h-18 w-full rounded-xl border border-gray-200 bg-gray-100 px-4 py-3">
          <p
            className={`whitespace-pre-line wrap-break-word leading-6 text-gray-600 ${expanded ? "" : "line-clamp-2"
              }`}
          >
            {coverletter}
          </p>
        </div>
      </div>

     
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 sm:h-10 sm:flex-nowrap sm:gap-4">
        <div className="h-10 w-full sm:w-auto">
          {redirectUrl && (
            <a href={redirectUrl} target="_blank" rel="noopener noreferrer">
              <Button
                type="button"
                text={
                  <>
                    <LuDownload className="mr-1" />
                    <p className="font-bold">Download resume</p>
                  </>
                }
                btnType="secondary"
                classname="text-gray-600!"
              />
            </a>
          )}
        </div>

        {!viewOnly && (isPending ? (
          <div className="flex w-full gap-2 sm:ml-auto sm:w-auto sm:gap-3">
            <div className="h-9 flex-1 sm:w-24 sm:flex-none">
              <Button
                type="button"
                onClick={onAccept}
                text={
                  <>
                    <FiCheck size={16} />
                    Accept
                  </>
                }
                classname="inline-flex items-center justify-center gap-1.5 border border-emerald-200 bg-emerald-50! text-sm font-medium text-emerald-700! hover:border-emerald-300 hover:bg-emerald-100!"
              />
            </div>
            <div className="h-9 flex-1 sm:w-24 sm:flex-none">
              <Button
                type="button"
                onClick={onReject}
                text={
                  <>
                    <FiX size={16} />
                    Reject
                  </>
                }
                classname="inline-flex items-center justify-center gap-1.5 border border-rose-200 bg-rose-50! text-sm font-medium text-rose-700! hover:border-rose-300 hover:bg-rose-100!"
              />
            </div>
          </div>
        ) : (
          <div className="flex w-full items-center justify-center sm:w-auto">
            <p className="text-center text-[14px] text-gray-500">
              Decision made. Candidate was notified.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApplicantsCard;