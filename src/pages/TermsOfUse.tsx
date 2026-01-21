import React from 'react';

const TermsOfUse = () => {
  return (
    <div className="terms-of-use-page pt-20 pb-20">
      <div className="container">
        <h1 className="main-title p-r mb-40">Terms of Use</h1>
        <div className="content-box bg-white p-20 rad-10 shadow-box">
          <p className="c-grey fs-15 mb-20" style={{ lineHeight: '1.8' }}>
            Welcome to SAQR World! These terms and conditions outline the rules and regulations for the use of SAQR World's Website.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Acceptance of Terms</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            By accessing this website we assume you accept these terms and conditions. Do not continue to use SAQR World if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Cookies</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            We employ the use of cookies. By accessing SAQR World, you agreed to use cookies in agreement with the SAQR World's Privacy Policy.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">License</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            Unless otherwise stated, SAQR World and/or its licensors own the intellectual property rights for all material on SAQR World. All intellectual property rights are reserved. You may access this from SAQR World for your own personal use subjected to restrictions set in these terms and conditions.
          </p>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            You must not:
          </p>
          <ul className="c-grey fs-15 mb-20 pl-20" style={{ listStyleType: 'disc', lineHeight: '1.8' }}>
            <li>Republish material from SAQR World</li>
            <li>Sell, rent or sub-license material from SAQR World</li>
            <li>Reproduce, duplicate or copy material from SAQR World</li>
            <li>Redistribute content from SAQR World</li>
          </ul>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">User Comments</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            Parts of this website offer an opportunity for users to post and exchange opinions and information in certain areas of the website. SAQR World does not filter, edit, publish or review Comments prior to their presence on the website. Comments do not reflect the views and opinions of SAQR World,its agents and/or affiliates.
          </p>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Hyperlinking to our Content</h2>
          <p className="c-grey fs-15 mb-10" style={{ lineHeight: '1.8' }}>
            The following organizations may link to our Website without prior written approval:
          </p>
          <ul className="c-grey fs-15 mb-20 pl-20" style={{ listStyleType: 'disc', lineHeight: '1.8' }}>
            <li>Government agencies;</li>
            <li>Search engines;</li>
            <li>News organizations;</li>
          </ul>

          <h2 className="fs-20 mb-10 mt-20 border-left-blue pl-15">Disclaimer</h2>
          <p className="c-grey fs-15 mb-0" style={{ lineHeight: '1.8' }}>
            To the maximum extent permitted by applicable law, we exclude all representations, warranties and conditions relating to our website and the use of this website. Nothing in this disclaimer will: limit or exclude our or your liability for death or personal injury; limit or exclude our or your liability for fraud or fraudulent misrepresentation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;