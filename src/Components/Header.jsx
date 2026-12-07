import "@fontsource/inter/400.css";
import "../index.css";
import chefLogo from "../images/chef-claude-icon.png";

export default function Header() {
  return (
 

    <header> 
     <img src={chefLogo} alt="chef logo" />
      <h1>Chef Claude</h1>
    </header>

  );
}


