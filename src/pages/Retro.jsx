import { useEffect } from "react";

export default function Retro() {
  useEffect(() => {
    document.body.classList.add("retro-mode");
    return () => document.body.classList.remove("retro-mode");
  }, []);

  return (
    <>
      <audio src="/sounds/construction.mp3" autoPlay loop preload="auto" />

      <section className="retrozone">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12">
              <div className="retrozonesec">
                <img
                  src="/images/joystick.png"
                  className="retroicon joystick"
                  alt=""
                />
                <img
                  src="/images/game.png"
                  className="retroicon console"
                  alt=""
                />
                <img
                  src="/images/gamer.png"
                  className="retroicon gamer"
                  alt=""
                />

                <div className="retroheader">
                  <h2 className="retrotitley">
                    <div className="bordery">
                      <span className="glitchy">RETRO</span>
                    </div>
                    <span className="pixel-text">ZONE</span>
                  </h2>
                  <p className="retro-subtitle">
                    // WHERE LEGENDS NEVER DIE // <br /> ◆ Est. 1980s ◆
                  </p>
                  <p id="t">
                    &gt; Discover legendary hardware from gaming&apos;s golden
                    age <br />
                    &gt; Buy, sell, and trade vintage computers and classic
                    consoles
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="dividersy" />

          <div className="under-construction">
            <img
              src="/images/construction.png"
              className="consicon"
              alt="Under construction"
            />
            <div className="constitle">⚠ SECTION UNDER CONSTRUCTION ⚠</div>
            <img
              className="consicony"
              src="/images/soon.png"
              alt="Coming soon"
            />
            <p className="conssub">
              &gt; Our retro inventory is being loaded into the system...
              <br />
              &gt; Check back soon, player.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
