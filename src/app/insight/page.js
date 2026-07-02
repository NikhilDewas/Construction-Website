import React from "react";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  return (
    <>
      <div className="nav-section ">
        <div className="container">
          <div className="nav-bar">
            <div className="logo">
              <Image
                src="/image/logo1.png"
                width={90}
                height={90}
                alt="Description of the image"
              />
            </div>
            <div className="menu-box">
              <ul className="menu-items">
                <li>
                  <a href="#" className="nav1">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/sectors" className="nav1">
                    Sectors
                  </a>
                </li>
                <li>
                  <a href="/services" className="nav1">
                    Services
                  </a>
                </li>
                <li>
                  <a href="/work" className="nav1">
                    Our Work
                  </a>
                </li>
                <li>
                  <a href="/blog" className="nav1">
                    Our Blogs
                  </a>
                </li>
                <li>
                  <a href="/features" className="nav1">
                    Our Features
                  </a>
                </li>
                <li>
                  <a href="/insight" className="nav1_1">
                    Insights
                  </a>
                </li>
              </ul>
            </div>
            <div className="search-box">
              <div>
                <a href="#" className="nav1">
                  U.S.(EN)
                </a>
              </div>
              <div>
                <select className="list">
                  <option value="0"></option>
                  <option value="1">U.S.(EN)</option>
                  <option value="2">Canada (EN)</option>
                  <option value="3">Canada (FR)</option>
                  <option value="4">AUS (EN)</option>
                </select>
              </div>
            </div>
            <div>
              <Image
                src="/image/search.png"
                width={25}
                height={25}
                alt="Description of the image"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="form-section">
        <div className="container">
          <div className="form-box">
            <div className="outer-box">
              <Image
                src="/image/form_1.png"
                width={540}
                height={540}
                alt="Description of the image"
              />
              <div className="inner-box"></div>
            </div>
            <div className="form-contents">
              <div className="form-content-box">
                <h1 className="heading">Welcome to the Consturction Page!</h1>
                <p className="paragraph">Sign in your account</p>
              </div>
              <div className="form-zone">
                <form action="/action_page.php">
                  <div className="form-portion">
                    <div>
                      <label className="form3">Email</label>
                      <input placeholder="Your email.." className="form1" />
                    </div>
                    <div className="form-mid-box">
                      <label className="form3">Password</label>
                      <input placeholder="Your password.." className="form2" />
                    </div>
                    <div>
                      <label className="form3">Forgot Password</label>
                    </div>
                    <div>
                      <input type="submit" value="Login" className="form_1" />
                    </div>
                  </div>
                </form>
              </div>
              <div>
                <p className="paraA">or login with</p>
              </div>
              <div className="form-lower-box">
                <div className="icon-part">
                  <div>
                    <Image
                      src="/image/facebook.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div>
                    <p className="paraB">Facebook</p>
                  </div>
                </div>
                <div className="icon-part_1">
                  <div>
                    <Image
                      src="/image/google.png"
                      width={22}
                      height={22}
                      alt="Description of the image"
                    />
                  </div>
                  <div>
                    <p className="paraC">Google</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-section">
        <div className="container">
          <div className="footer-box">
            <div className="right-part">
              <div>
                <Image
                  src="/image/logo2.png"
                  width={160}
                  height={160}
                  alt="Description of the image"
                />
              </div>

              <div>
                <div>
                  <h1 className="top-heading">Contact</h1>
                </div>
                <div className="sub-box">
                  <div>
                    <Image
                      src="/image/phone.png"
                      width={20}
                      height={20}
                      alt="Description of the image"
                    />
                  </div>
                  <div>
                    <p className="para1">602-744-4735</p>
                  </div>
                </div>
                <div className="sub-box_1">
                  <div>
                    <Image
                      src="/image/location.png"
                      width={20}
                      height={20}
                      alt="Description of the image"
                    />
                  </div>
                  <div>
                    <p className="para2">11022South51st</p>
                  </div>
                </div>
                <div className="sub-box">
                  <div>
                    <Image
                      src="/image/mail.png"
                      width={20}
                      height={20}
                      alt="Description of the image"
                    />
                  </div>
                  <div>
                    <p className="para1">hello@unifiedui.com</p>
                  </div>
                </div>
              </div>
              <div>
                <ul className="menu-items_3">
                  <li>
                    <a href="#" className="top-heading">
                      Navigate
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Success Stories
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Discover
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Care
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Download App
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="menu-items_3">
                  <li>
                    <a href="#" className="top-heading">
                      Solution
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Get in Touch
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Technology
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Who're We?
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Expertise
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="menu-items_3">
                  <li>
                    <a href="#" className="top-heading">
                      Discover
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Latest News
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      New Arrivals
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Solution
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Gain Profession
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Carrier
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="menu-items_3">
                  <li>
                    <a href="#" className="top-heading">
                      Follow Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Linkedin
                    </a>
                  </li>
                  <li>
                    <a href="#" className="nav3">
                      Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div>
            <h1 className="last-head">
              © Copyright 2026 PCI Construction. All rights reserved.
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
