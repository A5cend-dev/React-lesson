import Logo from "./Logo.jsx";
import Button from "../Button.jsx";
import Navlist from "./Navlist.jsx";

import React from 'react'

const Navbar = () => {
  return (
    <div className="Navbar">
      <Logo />
      <Navlist />
      <Button className="btn-sign-in" name="Sign In" />
    </div>
  )
}

export default Navbar
