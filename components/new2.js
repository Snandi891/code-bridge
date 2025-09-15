export default function Home() {
  return (
    <div>
      <div className="wave"></div>
      <div className="wave"></div>
      <div className="wave"></div>

      <style jsx global>{`
        body {
          margin: 0;
          min-height: 100vh;
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(135deg, white, #d8b4fe, #87cefa);
          background-attachment: fixed;
          background-size: 400% 400%;
          animation: gradient 15s ease infinite;
        }

        @keyframes gradient {
          0% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 100% 100%;
          }
          100% {
            background-position: 0% 0%;
          }
        }

        .wave {
          background: rgb(255 255 255 / 25%);
          border-radius: 1000% 1000% 0 0;
          position: fixed;
          width: 200%;
          height: 12em;
          animation: wave 12s ease-in-out infinite;
          transform: translate3d(0, 0, 0);
          opacity: 0.7;
          bottom: 0;
          left: 0;
          z-index: -1;
        }

        .wave:nth-of-type(2) {
          bottom: -1.25em;
          animation: wave 18s ease-in-out infinite;
          opacity: 0.6;
        }

        .wave:nth-of-type(3) {
          bottom: -2.5em;
          animation: wave 25s ease-in-out infinite;
          opacity: 0.5;
        }

        @keyframes wave {
          0% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-25%);
          }
          50% {
            transform: translateX(-50%);
          }
          75% {
            transform: translateX(-25%);
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
