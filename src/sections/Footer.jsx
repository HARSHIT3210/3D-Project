import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container mb-10 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Terms & Conditions */}
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-left cursor-pointer hover:underline">
            Terms & Conditions
          </p>
        </div>

        {/* Social Icons */}
        <div className="socials flex gap-4">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.link}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <img
                src={socialImg.imgPath}
                alt="social icon"
                className="w-6 h-6"
              />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Harshit Mehta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
