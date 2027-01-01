import SimpleInviteView from "@shared/demo/simple-invite/SimpleInviteView.jsx";
import config from "./config.js";
import meta from "./meta.js";
import musicSrc from "./assets/music.mp3";

export default function BirthdayTemplate01() {
  return <SimpleInviteView themeClass="birthday-t01" config={config} meta={meta} musicSrc={musicSrc}/>;
}