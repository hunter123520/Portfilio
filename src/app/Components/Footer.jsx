"use client"; // Required for Next.js App Router

import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/Footer.css";
import me1 from "../Images/meExpanded-transformed (1).jpeg";
import logo from "../Images/logo1.png";
import { Facebook, Twitter, GitHub, LinkedIn } from "@mui/icons-material";
import IconButton from "@mui/material/IconButton";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Custom Link Component
function CustomLink({ href, children, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href);

  return (
    <Link rel="prefetch" href={href} {...props} className={`but ${isActive ? "activebut" : "inactivebut"}`}>
      {children}
    </Link>
  );
}

function Footer() {
  return (
    <div className="footer container-fluid text-white">
      <img className="imgloft position-absolute" src={me1.src} alt="Profile" />
      
      <div className="row">
        <div className="col pb-0 pe-5 pt-5 ps-5" style={{ height: "fit-content", zIndex: 5 }}>
          <img className="img-fluid" src={logo.src} alt="Logo" style={{ width: "30%", height: "30%" }} />
          <div className="font-weight-bold ps-4 pe-5">
            Sellami Mohammed Abdelhadi | Programmer & IT Specialist  
            Unlock the potential of your data with AI & web development. Let's turn your vision into reality.
          </div>

          <div className="p-4 h2" style={{ zIndex: 5 }}>
            <div className="d-flex flex-row pt-3" style={{ gap: "25px", zIndex: 5 }}>
              <CustomLink href="/Home">Home</CustomLink>
              <CustomLink href="/Projects">Projects</CustomLink>
              <CustomLink href="/FAQs">FAQs</CustomLink>
              <CustomLink href="/Contact">Contact</CustomLink>
            </div>
          </div>
        </div>

        <div className="col p-5" style={{ height: "fit-content", zIndex: 5 }}>
          <div className="d-flex flex-row pt-3 justify-content-end" style={{ gap: "25px", zIndex: 5 }}>
            <IconButton href="https://www.linkedin.com/in/mohammed-abdelhadi-sellami-241880209/" className="iconbutton" color="primary" aria-label="LinkedIn" style={{ color: "var(--white)" }}>
              <LinkedIn fontSize="large" />
            </IconButton>
            <IconButton href="https://www.facebook.com/profile.php?id=100012502147526" className="iconbutton" color="primary" aria-label="Facebook" style={{ color: "var(--white)" }}>
              <Facebook fontSize="large" />
            </IconButton>
            <IconButton href="https://twitter.com/XxHUNTERx5" className="iconbutton" color="primary" aria-label="Twitter" style={{ color: "var(--white)" }}>
              <Twitter fontSize="large" />
            </IconButton>
            <IconButton href="https://github.com/hunter123520" className="iconbutton" color="primary" aria-label="Github" style={{ color: "var(--white)" }}>
              <GitHub fontSize="large" />
            </IconButton>
          </div>

          <div className="d-flex flex-row pt-3 justify-content-end" style={{ gap: "25px", zIndex: 5 }}>
            <a className="but" href="mailto:philippe.fernandez.2002@gmail.com">philippe.fernandez.2002@gmail.com</a>
          </div>
        </div>
      </div>

      <div className="row pt-0 pe-5 ps-5">
        <hr className="col me-4 ms-4 mt-0 text-opi" />
      </div>

      <div className="row justify-content-md-center pb-2">
        <div className="col-md-auto col-md-6 text-center text-opi">
          Copyright © 2024 Sellami Mohammed Abdelhadi All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default Footer;
