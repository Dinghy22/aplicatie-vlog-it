import "./Footer.css";
import instagramImage from "../../assets/insta.png";
import facebookImage from "../../assets/facebook.png";
import youtubeImage from "../../assets/youtube.png";
import twitchImage from "../../assets/twitch.png";

const socialLinks = [
  {
    name: "Instagram",
    image: instagramImage,
    href: "https://www.instagram.com/lsacbucuresti/?hl=en"
  },
  {
    name: "Facebook",
    image: facebookImage,
    href: "https://www.facebook.com/LsacBucuresti/"
  },
  {
    name: "YouTube",
    image: youtubeImage,
    href: "https://www.youtube.com/user/LSACBucuresti"
  },
  {
    name: "Twitch",
    image: twitchImage,
    href: "https://www.twitch.tv/lsac_bucuresti"
  }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <nav className="footer-social-links" aria-label="Rețelele sociale LSAC București">
        {socialLinks.map(link => (
          <a
            key={link.name}
            className="footer-social-link"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.name} LSAC București`}
          >
            <img src={link.image} alt="" />
          </a>
        ))}
      </nav>
    </footer>
  );
}
