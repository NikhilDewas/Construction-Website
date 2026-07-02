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
                  <a href="#" className="nav1_1">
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
      <div className="banner-section">
        <div className="container">
          <div className="banner-box">
            <h1 className="heading">Future Trends</h1>
            <p className="para1">
              2026 Construction Outlook: Key Trends & Insights
            </p>
            <p className="para2">Read the story</p>
            <div className="para-box">
              <p className="para4">Crafting Excellence</p>
              <p className="para5">Industry Outlook</p>
              <p className="para4">Smart Manufacturing</p>
            </div>
          </div>
        </div>
      </div>
      <div className="features-section">
        <div className="container">
          <div className="features-box">
            <div className="header-box">
              <span></span>
              <h1 className="heading">FEATURED PROJECT</h1>
              <span></span>
              <h1 className="small-head">All PROJECTS</h1>
            </div>
            <div className="img-box">
              <div className="picture_box">
                <Image
                  src="/image/picture1.png"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                    <div className="icon2">
                      <Image
                        src="/image/save.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                    <div className="icon1">
                      <Image
                        src="/image/plus.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                </div>
              </div>
              <div className="picture_box">
                <Image
                  src="/image/picture2.png"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                  <div className="icon2">
                    <Image
                      src="/image/save.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div className="icon1">
                    <Image
                      src="/image/plus.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                </div>
              </div>
              <div className="picture_box">
                <Image
                  src="/image/picture3.png"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                  <div className="icon2">
                    <Image
                      src="/image/save.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div className="icon1">
                    <Image
                      src="/image/plus.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                </div>
              </div>
              <div className="picture_box">
                <Image
                  src="/image/picture4.jpg"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                  <div className="icon2">
                    <Image
                      src="/image/save.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div className="icon1">
                    <Image
                      src="/image/plus.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                </div>
              </div>
              <div className="picture_box">
                <Image
                  src="/image/picture5_1.jpg"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                  <div className="icon2">
                    <Image
                      src="/image/save.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div className="icon1">
                    <Image
                      src="/image/plus.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                </div>
              </div>
              <div className="picture_box">
                <Image
                  src="/image/picture6.jpg"
                  width={478}
                  height={375}
                  alt="Description of the image"
                />

                <div className="text_info">
                  <p>Click me</p>
                  <div className="icon2">
                    <Image
                      src="/image/save.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                  <div className="icon1">
                    <Image
                      src="/image/plus.png"
                      width={32}
                      height={32}
                      alt="Description of the image"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="button-box">
              <a href="#" className="button">
                LOAD MORE
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="section03">
        <div className="container">
          <div className="section03_wr">
            <div className="img-box_1">
              <span></span>
              <div className="diamond">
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
              <div className="pict2">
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
                  <div className="text_info_1">
                    <p>Click me</p>
                    <div className="icon2">
                      <Image
                        src="/image/save.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                    <div className="icon1">
                      <Image
                        src="/image/plus.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                  </div>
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
                <div className="img1">
                  <Image
                    src="/image/img2.png"
                    width={365}
                    height={255}
                    alt="Description of the image"
                  />
                  <div className="text_info_1">
                    <p>Click me</p>
                    <div className="icon2">
                      <Image
                        src="/image/save.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                    <div className="icon1">
                      <Image
                        src="/image/plus.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                  </div>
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
                <div className="img1">
                  <Image
                    src="/image/img3.png"
                    width={385}
                    height={285}
                    alt="Description of the image"
                  />
                  <div className="text_info_1">
                    <p>Click me</p>
                    <div className="icon2">
                      <Image
                        src="/image/save.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                    <div className="icon1">
                      <Image
                        src="/image/plus.png"
                        width={32}
                        height={32}
                        alt="Description of the image"
                      />
                    </div>
                  </div>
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
      <div className="blog-section">
        <div className="container">
          <div className="blog-box">
            <div>
              <h1 className="mid-heading">Blogs</h1>
            </div>
            <div className="box1">
              <div className="left-box">
                <Image
                  src="/image/left-img.jpg"
                  width={640}
                  height={450}
                  alt="Description of the image"
                />
              </div>
              <div className="right-box">
                <div>
                  <h1 className="top-head">
                    Where Quality and Craftsmanship Converge.
                  </h1>
                  <p className="top-para">
                    For more than six decades, Performance Contracting has
                    delivered top-tier construction services. We’re not
                    satisfied with the status quo – our drive to be creative and
                    trailblazing is what sets us apart. As an employee-owned
                    company, we’ve been at the forefront of the commercial and
                    industrial sectors, providing a vast range of services that
                    have made us leaders in the industry.
                  </p>
                </div>
                <div>
                  <a href="#" className="btn3">
                    See What We Can Do
                  </a>
                </div>
              </div>
            </div>
            <div className="box1">
              <div className="right-box_1">
                <div>
                  <h1 className="top-head">
                    Bundle Services & Maximize Efficiency.
                  </h1>
                  <p className="top-para">
                    PCI’s integrated service offerings provide a comprehensive
                    solution designed to streamline your project and increase
                    overall efficiency. With a focus on minimizing hand-offs and
                    delays between craft workers and subcontractors, PCI can
                    improve work efficiencies and scheduling while eliminating
                    duplication with a single point of contact and management
                    team.
                  </p>
                </div>
                <div>
                  <a href="#" className="btn3">
                    Explore Integrated Services
                  </a>
                </div>
              </div>
              <div className="left-box_1">
                <Image
                  src="/image/right-img.jpeg"
                  width={640}
                  height={450}
                  alt="Description of the image"
                />
              </div>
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
                      <label className="form3">Forgot Password...</label>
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
              <div className="logo2">
                <Image
                  src="/image/logo2.png"
                  width={90}
                  height={90}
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
