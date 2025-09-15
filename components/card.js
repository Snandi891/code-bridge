export default function Home() {
  return (
    <section>
      <h2>
        leading companies
        <br />
        have trusted us
      </h2>
      <div className="container">
        <div className="card">
          <div className="card-inner" style={{ "--clr": "#fff" }}>
            <div className="box">
              <div className="imgBox">
                <img
                  src="https://images.unsplash.com/photo-1601049676869-702ea24cfd58?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Trust & Co."
                />
              </div>
              <div className="icon">
                <a href="#" className="iconBox">
                  <span className="material-symbols-outlined">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="content">
            <h3>trust &amp; co.</h3>
            <p>
              Fill out the form and the algorithm will offer the right team of
              experts
            </p>
            <ul>
              <li className="branding" style={{ "--clr-tag": "#d3b19a" }}>
                branding
              </li>
              <li className="packaging" style={{ "--clr-tag": "#70b3b1" }}>
                packaging
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-inner" style={{ "--clr": "#fff" }}>
            <div className="box">
              <div className="imgBox">
                <img
                  src="https://images.unsplash.com/photo-1613235788366-270e7ac489f3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Tonic"
                />
              </div>
              <div className="icon">
                <a href="#" className="iconBox">
                  <span className="material-symbols-outlined">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="content">
            <h3>tonic</h3>
            <p>
              Fill out the form and the algorithm will offer the right team of
              experts
            </p>
            <ul>
              <li className="branding" style={{ "--clr-tag": "#d3b19a" }}>
                branding
              </li>
              <li className="marketing" style={{ "--clr-tag": "#d05fa2" }}>
                marketing
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-inner" style={{ "--clr": "#fff" }}>
            <div className="box">
              <div className="imgBox">
                <img
                  src="https://images.unsplash.com/photo-1673847401561-fcd75a7888c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Shower Gel"
                />
              </div>
              <div className="icon">
                <a href="#" className="iconBox">
                  <span className="material-symbols-outlined">
                    arrow_outward
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="content">
            <h3>shower gel</h3>
            <p>
              Fill out the form and the algorithm will offer the right team of
              experts
            </p>
            <ul>
              <li className="branding" style={{ "--clr-tag": "#d3b19a" }}>
                branding
              </li>
              <li className="packaging" style={{ "--clr-tag": "#70b3b1" }}>
                packaging
              </li>
              <li className="marketing" style={{ "--clr-tag": "#d05fa2" }}>
                marketing
              </li>
            </ul>
          </div>
        </div>
      </div>

      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
      />

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap");

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: "Lato", sans-serif;
          font-weight: 400;
          font-style: normal;
          background: #fff;
        }

        section {
          padding-block: min(20vh, 2rem);
          width: calc(min(76.5rem, 90%));
          margin-inline: auto;
          color: #111;
        }

        section h2 {
          text-transform: capitalize;
          letter-spacing: 0.025em;
          font-size: clamp(2rem, 1.8125rem + 0.75vw, 2.6rem);
        }

        .container {
          margin-top: 5em;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
          gap: 2rem;
        }

        .card {
          display: flex;
          flex-direction: column;
        }

        .card-inner {
          position: relative;
          width: 100%;
          height: 18.75rem;
          background: var(--clr);
          border-radius: 1.25rem;
          border-bottom-right-radius: 0;
          overflow: hidden;
        }

        .box {
          width: 100%;
          height: 100%;
          background: #fff;
          border-radius: 1.25rem;
          overflow: hidden;
          position: relative;
        }

        .imgBox img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .icon {
          position: absolute;
          bottom: -0.375rem;
          right: -0.375rem;
          width: 6rem;
          height: 6rem;
          background: var(--clr);
          border-top-left-radius: 50%;
        }

        .iconBox {
          position: absolute;
          inset: 0.625rem;
          background: #282828;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.3s;
        }

        .iconBox span {
          color: #fff;
          font-size: 1.5rem;
        }

        .content {
          padding: 0.938rem 0.625rem;
        }

        .content h3 {
          text-transform: capitalize;
          font-size: clamp(1.5rem, 1.3909rem + 0.4364vw, 1.8rem);
        }

        .content p {
          margin: 0.625rem 0 1.25rem;
          color: #565656;
        }

        ul {
          list-style: none;
          display: flex;
          flex-wrap: wrap;
          gap: 0.625rem;
          padding: 0;
          margin: 0;
        }

        ul li {
          text-transform: uppercase;
          font-weight: 700;
          font-size: 0.8rem;
          padding: 0.375rem 0.625rem;
          border-radius: 0.188rem;
          color: #282828;
          background: var(--clr-tag);
        }

        .branding {
          color: #8c7160;
        }

        .packaging {
          color: #407272;
        }

        .marketing {
          color: #84305c;
        }
      `}</style>
    </section>
  );
}
