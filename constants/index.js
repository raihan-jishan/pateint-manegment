import { Users } from "lucide-react";
import { UserStar } from "lucide-react";
import { FileHeart } from "lucide-react";
import { CircleUser } from "lucide-react";
import { AlignEndHorizontal } from "lucide-react";

export const navLink = [
  {
    icon: <AlignEndHorizontal size={25} />,
    label: "Dashboard",
    path: "/admin/dashboard",
  },
  {
    icon: <FileHeart size={25} />,
    label: "All appoitments",
    path: "/admin/all-appoitments",
  },
  {
    icon: <Users size={25} />,
    label: "Doctors",
    path: "/admin/doctors",
  },
  {
    icon: <UserStar size={25} />,
    label: "All Patients",
    path: "/admin/all-patients",
  },
  {
    icon: <CircleUser size={25} />,
    label: "Profile",
    path: "/admin/profile",
  },
];
