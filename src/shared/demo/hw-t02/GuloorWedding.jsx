import React from 'react'
import '../../../templates/hindu-wedding/template-02/styles/GurnoorWedding.scss';
import HeroSection from '../../../templates/hindu-wedding/template-02/components/HeroSection.jsx';
import config from '../../../templates/hindu-wedding/template-02/config.js';
import mainbg from '../../../templates/hindu-wedding/template-02/assets/main-bg.webp';
import CoupleSection from '../../../templates/hindu-wedding/template-02/components/CoupleSection.jsx';
import CelebrationSection from '../../../templates/hindu-wedding/template-02/components/CelebrationSection.jsx';
import ScrollReveal from "../.././../shared/components/ScrollReveal/ScrollReveal.jsx";
import Countdown from "@shared/components/Countdown/Countdown.jsx";
import { useCountdown } from "@shared/hooks/useCountdown.js";
import PhotoGallery from "@shared/components/PhotoGallery/PhotoGallery.jsx";
import EndSection from '../../../templates/hindu-wedding/template-02/components/EndSection.jsx';

const GuloorWedding = ({features}) => {
  const countdown = useCountdown(config.eventDate ?? config.weddingDate);
  let countdownNote = config.countdownNote ?? "We cannot wait to celebrate with you.";
  if (!countdown.valid) {
    countdownNote = "Please set a valid date in config.";
  } else if (countdown.expired) {
    countdownNote = config.countdownExpiredNote ?? "Today is the day — see you soon!";
  }
  const countdownTitle = config.countdownTitle ?? "Counting down to forever";


//   gallery

 const showGallery =
    features?.gallerySection !== false && (config.gallery?.images?.length ?? 0) > 0;



  return (
    <main>  
        <img className="main-bg" src={mainbg} alt="" />
        <div className="hw-template-03">
            <HeroSection
              brideName={config.brideName}
              groomName={config.groomName}
              weddingDateLabel={config.weddingDateLabel}
              heroEyebrow={config?.heroEyebrow}
            />
             <CoupleSection
                      brideName={config.brideName}
                      groomName={config.groomName}
                      brideFamily={config.brideFamily}
                      groomFamily={config.groomFamily}
                      brideUncle={config.brideUncle}
                    />

             <CelebrationSection
                      brideName={config.brideName}
                      groomName={config.groomName}
                      brideFamily={config.brideFamily}
                      groomFamily={config.groomFamily}
                      brideUncle={config.brideUncle}
                    />


              <ScrollReveal as="section" className="section countdown-section">
                  <h2>{countdownTitle}</h2>
                  <Countdown
                      days={countdown.days}
                      hours={countdown.hours}
                      minutes={countdown.minutes}
                      seconds={countdown.seconds}
                      note={countdownNote}
                  />
              </ScrollReveal>

               {showGallery ? <PhotoGallery {...config.gallery} /> : null}


               <ScrollReveal as="section" className="section end-sectionmain">
                    <EndSection />
              </ScrollReveal>

            </div>
    </main>
  )
}

export default GuloorWedding
