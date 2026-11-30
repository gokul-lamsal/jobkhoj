import { formatDistanceToNow } from "date-fns";

export const gradients = {
  indigo: "from-indigo-600 to-indigo-900",
  blue: "from-blue-600 to-blue-900",
  emerald: "from-emerald-600 to-emerald-900",
  purple: "from-purple-600 to-purple-900",
  pink: "from-pink-700 to-purple-900",
  green: "from-green-700 to-green-900",
  SEEKER: "from-purple-600 to-purple-900",
  COMPANY: "from-blue-600 to-blue-900",
  ADMIN: "from-orange-300 to-orange-700",
   PART_TIME: "from-amber-500 to-orange-700",
  FULL_TIME: "from-blue-600 to-blue-900",
  INTERNSHIP: "from-indigo-600 to-indigo-900",
  CONTRACT: "from-emerald-600 to-emerald-900",
};

export const badgeType = {
  contract: "success",
  "part time": "warning",
  internship: "primary",
  "full time": "info",
  PART_TIME: "warning",
  FULL_TIME: "info",
  INTERNSHIP: "primary",
  CONTRACT: "success",
};
export const roleType = {
  admin: "warning",
  company: "primary",
  seeker: "info",
};
export const statusBadge = {
  accepted: "success",
  approved: "success",
  rejected: "danger",
  pending: "warning",
  active: "success",
  closed: "close",
};

export const formattedDate = (deadline) => {
  return formatDistanceToNow(new Date(deadline), { addSuffix: true })
};
export const getInitials = (title) => {
  if (!title || !title.trim()) return "DO";

  const words = title.trim().split(/\s+/);

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }


  const caps = words[0].match(/[A-Z]/g);
  if (caps && caps.length >= 2) return (caps[0] + caps[1]).toUpperCase();

  return words[0].slice(0, 2).toUpperCase();
};


export const SKILL_OPTIONS = [
    { value: "HTML", label: "HTML" },
    { value: "CSS", label: "CSS" },
    { value: "JavaScript", label: "JavaScript" },
    { value: "React", label: "React" },
    { value: "Tailwind", label: "Tailwind" },
    { value: "Node.js", label: "Node.js" },
  ]