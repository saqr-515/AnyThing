import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page pt-20 pb-20">
      <div className="container">
        <h1 className="main-title p-r mb-40">Privacy Policy</h1>
        <div className="content-box bg-white p-20 rad-10 shadow-box">
          <p className="c-grey fs-15 mb-20" style={{ lineHeight: '1.8' }}>
            At SAQR World, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by SAQR World and how we use it.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Information We Collect</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.
          </p>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">How We Use Your Information</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            We use the information we collect in various ways, including to:
          </p>
          <ul className="c-grey fs-15 mb-20 pl-20" style={{ listStyleType: 'disc', lineHeight: '1.8' }}>
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you, either directly or through one of our partners</li>
            <li>Send you emails</li>
            <li>Find and prevent fraud</li>
          </ul>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Log Files</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            SAQR World follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services' analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Cookies and Web Beacons</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            Like any other website, SAQR World uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Third Party Privacy Policies</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            SAQR World's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Contact Us</h2>
          <p className="c-grey fs-15 mb-0" style={{ lineHeight: '1.8' }}>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;