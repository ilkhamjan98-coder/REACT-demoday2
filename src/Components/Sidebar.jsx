// import React from 'react'
// import { Link } from 'react-router-dom'
 import { FaCloudMoon, FaCloudSun } from 'react-icons/fa'
 import { useState } from 'react'
// const Sidebar = () => {
//    let [isDark, setIsDark] = useState(false);
  
//     function darkMode(){
//       document.body.classList.toggle("dark")
//       setIsDark(!isDark);
//     }
//   return (
//     <div className='w-1/5 h-[100vh] sticky top-0 left-0 flex flex-col gap-4 py-5 px-10  shadow-2xl shadow-gray-400 dark:bg-blue-gray-900 dark:text-white'>
//       <h1 className='text-4xl font-bold'>Logo</h1>
//       <ul className='flex flex-col gap-4 text-2xl'>
//         <Link to={"/"}>Products</Link>
//        <Link to={"/create"}>Create Product</Link>
//          <button onClick={darkMode} className='px-4 py-2 text-4xl'
//               >
//                {isDark ? <FaCloudSun /> : <FaCloudMoon />}
//               </button>
//       </ul>
//     </div>
//   )
// }

// export default Sidebar

import React from "react";
import {
  Card,
  Typography,
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Accordion,
  AccordionHeader,
  AccordionBody,
  Alert,
  Input,
} from "@material-tailwind/react";
import {
  PresentationChartBarIcon,
  ShoppingBagIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  InboxIcon,
  PowerIcon,
} from "@heroicons/react/24/solid";
import {
  ChevronRightIcon,
  ChevronDownIcon,
  CubeTransparentIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { Link } from 'react-router-dom';
 
export function SidebarWithSearch() {

let [isDark, setIsDark] = useState(false);
  
     function darkMode(){
       document.body.classList.toggle("dark")
       setIsDark(!isDark);
     }



  const [open, setOpen] = React.useState(0);
  const [openAlert, setOpenAlert] = React.useState(true);
 
  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };
 
  return (
    <Card className="h-[calc(100vh-2rem)] w-full max-w-[20rem] sticky top-0 left-0 p-4 shadow-xl shadow-blue-gray-900/5 dark:bg-blue-gray-900 dark:text-white">
      <div className=" left-0  flex items-center gap-4 p-4 dark:bg-blue-gray-900 dark:text-white">
        <img src="https://docs.material-tailwind.com/img/logo-ct-dark.png" alt="brand" className="h-8 w-8 dark: text-white" />
        <Typography variant="h5" className='dark:text-white' >
          Sidebar
        </Typography>
      </div>
      <div className="p-2 dark: text-white">
        <Input icon={<MagnifyingGlassIcon className="h-5 w-5" />} label="Search" />
      </div>
      <List className=' dark:text-white'>
        <Accordion
          open={open === 1}
          icon={
            <ChevronDownIcon
              strokeWidth={2.5}
              className={`mx-auto h-4 w-4 transition-transform ${open === 1 ? "rotate-180" : ""}`}
            />
          }
        >
          <ListItem className="p-0" selected={open === 1}>
            <AccordionHeader onClick={() => handleOpen(1)} className="border-b-0 p-3">
              <ListItemPrefix>
                <PresentationChartBarIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography className="mr-auto font-normal dark:text-white">
                Dashboard
              </Typography>
            </AccordionHeader>
          </ListItem>
          <AccordionBody className="py-1">
            <List className="p-0">
              <ListItem className='dark:text-white'>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Analytics
              </ListItem>
              <ListItem className='dark:text-white'>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Reporting
              </ListItem>
              <ListItem className='dark:text-white'>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Projects
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
        <Accordion
          open={open === 2}
          icon={
            <ChevronDownIcon
              strokeWidth={2.5}
              className={`mx-auto h-4 w-4 transition-transform ${open === 2 ? "rotate-180" : ""}`}
            />
          }
        >
          <ListItem className="p-0" selected={open === 2}>
            <AccordionHeader onClick={() => handleOpen(2)} className="border-b-0 p-3">
              <ListItemPrefix>
                <ShoppingBagIcon className="h-5 w-5" />
              </ListItemPrefix>
              <Typography  className="mr-auto font-normal dark:text-white">
                E-Commerce
              </Typography>
            </AccordionHeader>
          </ListItem>
          <AccordionBody className="py-1">
            <List className="p-0">
              <ListItem className='dark:text-white'>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                <Link to="/create">Create Product</Link>
              </ListItem>
              <ListItem className='dark:text-white'>
                <ListItemPrefix>
                  <ChevronRightIcon strokeWidth={3} className="h-3 w-5" />
                </ListItemPrefix>
                Products
              </ListItem>
            </List>
          </AccordionBody>
        </Accordion>
        <hr className="my-2 border-blue-gray-50" />
        <ListItem>
          <ListItemPrefix>
            <InboxIcon className="h-5 w-5" />
          </ListItemPrefix>
          Inbox
          <ListItemSuffix>
            <Chip value="14" size="sm" variant="ghost"  className="rounded-full" />
          </ListItemSuffix>
        </ListItem>
        <ListItem>
          <ListItemPrefix>
            <UserCircleIcon className="h-5 w-5" />
          </ListItemPrefix>
          Profile
        </ListItem>

         <button onClick={darkMode} className='px-4 py-2 text-4xl'
               >
                {isDark ? <FaCloudSun /> : <FaCloudMoon />}
              </button>
        <ListItem className='dark:bg-blue-gray-900 dark:text-white'>
          <ListItemPrefix>
            <PowerIcon className="h-5 w-5" />
          </ListItemPrefix>
          Log Out
        </ListItem>
      </List>
      <Alert open={openAlert} className="mt-auto" onClose={() => setOpenAlert(false)}>
        <CubeTransparentIcon className="mb-4 h-12 w-12" />
        <Typography variant="h6" className="mb-1">
          Upgrade to PRO
        </Typography>
        <Typography variant="small" className="font-normal opacity-80">
          Upgrade to Material Tailwind PRO and get even more components, plugins, advanced features
          and premium.
        </Typography>
        <div className="mt-4 flex gap-3">
         
        </div>
      </Alert>
    </Card>
  );
} export default SidebarWithSearch;