import { Container,Youtube,Facebook,Twitter } from "lucide-react";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-10">
        <nav>
          <div className="grid grid-flow-col gap-4">
           <a href="https://twitter.com" target="blank" rel="noopener noreferrer">
           <Twitter className="w-6 h-6 text-current"/></a>
                    <a href="https://youtube.com" target="blank" rel="noopener noreferrer">
                    <Youtube className="w-6 h-6 text-current"/></a>
                             <a href="https://facebook.com" target="blank" rel="noopener noreferrer">
                             <Facebook className="w-6 h-6 text-current"/></a>
          </div>
        </nav>
        <aside>
          <Container className="w-10 h-10" />
          <p className="flex items-center font-bold text-3xl md:text-xl">
            AB
            <span className="text-success font-bold">DEV</span>
          </p>
          <p>
            Copyright © {new Date().getFullYear()} - Tous les droits sont reservés
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
