/* eslint-disable */
import { BiShoppingBag, BiPencil} from "react-icons/bi";
import { BsCodeSlash, BsClipboardData } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import {FcDeployment,FcSupport  } from "react-icons/fc"; 
import {GrHostMaintenance } from "react-icons/gr";
import { GiDatabase } from "react-icons/gi";
import { AiOutlineMail, AiFillAudio } from "react-icons/ai";
import { FaInternetExplorer,FaLaptopCode,FaGitSquare,FaChalkboardTeacher, FaCameraRetro, FaPinterest, FaVideo, FaTabletAlt, FaRegNewspaper } from "react-icons/fa";

 

export const servicesData = [
    {
        id: 1,
         title: 'Frontend Development',
       icon: <CgWebsite/>
    },
    {
        id: 2,
        title: 'backend Development',
        icon: <FaLaptopCode /> 
    },
    {
        id: 3,
        title: 'Email Marketing',
        icon: <AiOutlineMail />
    },
     {
         id: 4,
         title: 'DevOps & Deployment',
         icon: <FaGitSquare />
     },
     {
         id: 5,
        title: 'Maintenance & Support',
         icon: <FcSupport />
     },

    {
        id: 6,
        title: 'Web Design',
        icon: <BsCodeSlash />
    },
    {
        id: 7,
        title: 'DataBase Management',
        icon: <GiDatabase />
    },
    // {
    //     id: 8,
    //     title: 'Pinterest Virtual Assistant',
    //     icon: <FaPinterest />
    // }, 
    {
        id: 9,
        title: 'Video Editing',
        icon: <FaVideo />
    },
    // {
    //     id: 10,
    //     title: 'Data Entry', 
    //     icon: <BsClipboardData />
    // },
    {
        id: 11,
        title: 'Ebook Writing',
        icon: <FaTabletAlt />
    },
    // {
    //     id: 12,
    //     title: 'Audio Transcription',
    //     icon: <AiFillAudio />
    // },
    {
        id: 13,
        title: 'Blog Posting',
        icon: <FaRegNewspaper />
    },

]

// Uncomment your required service.
// Couldn't find the required services? Raise an issue on github at https://github.com/hhhrrrttt222111/developer-portfolio/issues/new
// You can also add on your own 😉.