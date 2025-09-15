import React from "react";

const cards = [
  {
    date: "Feb 2, 2021",
    title: "Web Designing",
    subtitle: "Prototyping",
    progress: 90,
    avatars: [
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg",
    ],
    countdown: "2 days left",
  },
  {
    color: "orange",
    date: "Feb 05, 2021",
    title: "Mobile App",
    subtitle: "Shopping",
    progress: 30,
    avatars: [
      "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg",
      "https://images.pexels.com/photos/874158/pexels-photo-874158.jpeg",
    ],
    countdown: "3 weeks left",
  },
  {
    color: "red",
    date: "March 03, 2021",
    title: "Dashboard",
    subtitle: "Medical",
    progress: 50,
    avatars: [
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg",
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
    ],
    countdown: "3 weeks left",
  },
  {
    color: "blue",
    date: "March 08, 2021",
    title: "Web Designing",
    subtitle: "Wireframing",
    progress: 20,
    avatars: [
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg",
      "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg",
    ],
    countdown: "3 weeks left",
  },
];

export default function Cards() {
  return (
    <section>
      {cards.map((card, idx) => (
        <div className={`card ${card.color}`} key={idx}></div>
      ))}

      <style jsx>{`
        .card {
          position: relative;
          max-width: 20rem;
          min-height: 20rem;
          width: 90%;
          text-align: center;
          border-radius: 2.25rem;
          overflow: hidden;
          display: grid;
          place-content: center;
          box-shadow: 0.063em 0.75em 1.563em rgb(0 0 0 / 78%);
          color: #fff; /* White text */
        }

        /* Radial gradient backgrounds per color */
        .green {
          background: radial-gradient(
            ellipse at right top,
            #107667ed 0%,
            #ffffff 47%,
            #ffffff 100%
          );
          color: #fff;
        }
        .blue {
          background: radial-gradient(
            ellipse at right top,
            #00458f8f 0%,
            #ffffff 45%,
            #ffffff 100%
          );
        }
        .orange {
          background: radial-gradient(
            ellipse at right top,
            #ffb74194 0%,
            #ffffff 47%,
            #ffffff 100%
          );
        }
        .red {
          background: radial-gradient(
            ellipse at right top,
            #a63d2a82 0%,
            #ffffff 47%,
            #ffffff 100%
          );
        }
      `}</style>
    </section>
  );
}
