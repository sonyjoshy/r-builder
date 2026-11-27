import React from 'react'
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="container-fluid bg-dark text-light py-4 px-4 px-md-5">

      <div className="row g-4">

        {/* About Section */}
        <div className="col-lg-6">
          <h5 className="mb-3">AI rBuilder</h5>

          <p className="small">
            An AI rBuilder is a web application that helps users
            create professional resumes quickly and efficiently.
            The main goal of the AI rBuilder is to simplify the
            resume creation process and help job seekers build
            professional, well-structured resumes in a few minutes.
          </p>
        </div>

        {/* Contact Section */}
        <div className="col-lg-4 offset-lg-1">

          <h5 className="mb-3">Contact Us</h5>

          <p className="small d-flex align-items-center gap-2">
            <IoMdMail />
            <a href="mailto:resumebuilder@gmail.com"
               className="text-light text-decoration-none">
              resumebuilder@gmail.com
            </a>
          </p>

          <p className="small d-flex align-items-center gap-2">
            <FaPhone />
            <a href="tel:9087654321"
               className="text-light text-decoration-none">
              9087654321
            </a>
          </p>

          <h5 className="mb-3">Connect With Us</h5>

          <div className="d-flex gap-3 fs-5">
            <FaInstagram />
            <FaFacebookF />
            <FaWhatsapp />
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer