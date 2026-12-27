import { Mark } from "./icons";
import { site } from "@/config/site";

/** CSS-driven, so it finishes even if JavaScript fails. Shown once per browser session. */
const skip = `try{if(sessionStorage.getItem('ll-seen'))document.documentElement.classList.add('seen');else sessionStorage.setItem('ll-seen','1')}catch(e){}`;

export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skip }} />
      <div className="preloader" aria-hidden="true">
        <Mark className="preloader-mark" />
        <span className="preloader-name"><span>{site.name}</span></span>
      </div>
    </>
  );
}
