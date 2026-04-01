import FooterSocialLinks from "./FooterSocialLinks";

const FooterCopyright: React.FC = () => {
  return (
    <div className="footer__copyright">
      <div className="container">
        <div className="footer__copyright__inner">
          <p className="footer__copytext">
            © 2025{" "}
            <a
              href="https://themeforest.net/user/thememarch"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__copylink"
            >
              Thememarch
            </a>
            . All Rights Reserved.
          </p>

          <FooterSocialLinks />
        </div>
      </div>
    </div>
  );
};

export default FooterCopyright;
