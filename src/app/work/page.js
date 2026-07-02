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
                  <a href="/work" className="nav1_1">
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
                  <a href="/insight" className="nav1">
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
      <div className="section03">
        <div className="container">
          <div className="section03_wr">
            <div className="img-box_1">
              <span></span>
              <div>
                <Image
                  src="/image/diamond.png"
                  width={50}
                  height={50}
                  alt="Description of the image"
                />
              </div>
              <span></span>
            </div>
            <div>
              <h1 className="main-heading">
                VALUES AND STANDARDS THAT SET PCI APART
              </h1>
            </div>
            <div className="content-box">
              <div>
                <Image
                  src="/image/pict2.png"
                  width={476}
                  height={373}
                  alt="Description of the image"
                />
              </div>
              <div className="menu-box">
                <ul className="menu-items_1">
                  <li className="nav2">
                    Accountability to our employees, clients and communities
                  </li>
                  <li className="nav2">
                    Successful and consistent training, certification,
                    licensure, and equipment education
                  </li>
                  <li className="nav2">
                    Exceptional reputation and relationships with employees,
                    clients, suppliers, and municipalities
                  </li>
                  <li className="nav2">
                    High employee, client, and community partnership retention
                    rate
                  </li>
                  <li className="nav2">
                    Dedicated towards excellence, PCI projects are
                    professionally completed in a safe working environment by a
                    knowledgeable and conscientious workforce.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section04">
        <div className="container">
          <div className="section04_wr">
            <div>
              <h1 className="main-head">Providing Expertise in:</h1>
            </div>
            <div className="img-container">
              <div>
                <div className="img1">
                  <Image
                    src="/image/img1.png"
                    width={385}
                    height={285}
                    alt="Description of the image"
                  />
                </div>
                <div>
                  <h1 className="sub-head">Fabricated Systems</h1>
                  <p className="sub-para">
                    Our fabrication shop has long delivered successful modular
                    skid and piping systems to support field installs. Now, we
                    offer complete turnkey solutions for skid-mounted modular
                    projects, serving industries like oil and gas,
                    pharmaceuticals, chemical processing, and more.
                  </p>
                </div>
              </div>
              <div>
                <div className="img2">
                  <Image
                    src="/image/img2.png"
                    width={385}
                    height={285}
                    alt="Description of the image"
                  />
                </div>
                <div>
                  <h1 className="sub-head">Custom Piping</h1>
                  <p className="sub-para">
                    With a facility totaling 55,000 square feet full of welders,
                    fitters, pipe, steel, and equipment, our fabrication
                    capabilities are endless. Our experience and innovative
                    staff continue to make us the best in the business when it
                    comes to commercial and industrial piping installation.
                  </p>
                </div>
              </div>
              <div>
                <div className="img3">
                  <Image
                    src="/image/img3.png"
                    width={385}
                    height={285}
                    alt="Description of the image"
                  />
                </div>
                <div>
                  <h1 className="sub-head">HVAC</h1>
                  <p className="sub-para">
                    Timeliness and quality production from first rate
                    technicians is what defines PCI Services. The various skill
                    sets of our HVAC technicians allow us to handle a wide range
                    of commercial HVAC installation jobs as well as provide
                    emergency service 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="work-section">
        <div className="container">
          <div className="container-box">
            <div>
              <h1 className="head">60+</h1>
              <p className="para">YEARS EXPERIENCE</p>
            </div>
            <div>
              <h1 className="head">52</h1>
              <p className="para">INDUSTRY-LEADING EMR</p>
            </div>
            <div>
              <h1 className="head">40+</h1>
              <p className="para">U.S. BRANCHES</p>
            </div>
            <div>
              <h1 className="head">8,800+</h1>
              <p className="para">EMPLOYEES</p>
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
