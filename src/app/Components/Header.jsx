"use client"; // Required in Next.js App Router

import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Styles/Header.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../Images/logo1.png";
import { Facebook, Twitter, GitHub, LinkedIn } from "@mui/icons-material";
import IconButton from "@mui/material/IconButton";

function CustomLink({ href, children, ...props }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

  return (
    <Link rel="prefetch" href={href} {...props} className={`${isActive ? "activatedLINK" : "inactive"} nav-link`}>
      {children}
    </Link>
  );
}

function Header() {
  const pathname = usePathname();

  return (
    <Navbar
      bg="light"
      expand="md"
      bsPrefix="navbar"
      className={pathname.includes("/About") ? "WhiteMode" : ""}
    >
      <Container fluid="sm">
        <Navbar.Brand as={Link} href="/Home">
          <img className="logo" src={logo.src} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto align-end justify-content-center" style={{width:"90%"}}>
            <CustomLink href="/">Home</CustomLink>
            <CustomLink href="/Projects">Projects</CustomLink>
            <CustomLink href="/FAQs">FAQs</CustomLink>
            <CustomLink href="/Contact">Contact</CustomLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
