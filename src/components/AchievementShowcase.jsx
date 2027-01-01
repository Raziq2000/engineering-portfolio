
import { useState, useEffect } from 'react';
import './AchievementShowcase.css';

const achievements = [
  {
    number: '01',
    title: "From Normal (Technical) to SUTD: My Educational Journey",
    category: 'Media Recognition',
    year: '2026',
    image: '/achievements/berita-harian.png',
    description: 'Featured in Berita Harian for my educational journey from the Normal (Technical) stream to ITE, polytechnic and eventually the Singapore University of Technology and Design (SUTD). The article highlights my perseverance in overcoming academic challenges, balancing part-time work with university studies, and pursuing my ambition to become an engineer and innovator. It also recognises the support from my family and AMP Singapore in helping me along the way.',
  },
  {
    number: '02',
    title: 'Defying the Odds: My Journey into Engineering',
    category: 'Media Recognition',
    year: '2020',
    image: '/achievements/tnp-paper.png',
    description: 'Featured in The New Paper for my journey from the Normal (Technical) stream into engineering, despite having no prior Physics background. The article highlights my determination to pursue engineering through ITE and Temasek Polytechnic, where I achieved a 3.9 GPA in my first semester and was awarded the Temasek Polytechnic Engineering Scholarship. It reflects my perseverance, commitment to learning and passion for engineering.',
  },
  {
    number: '03',
    title: 'Temasek Polytechnic Engineering Peer Mentor Award',
    category: 'Leadership & Recognition',
    year: '2022',
    image: '/achievements/epm-cert.jpeg',
    description: 'Recognised for my contributions as an Engineering Peer Mentor at Temasek Polytechnic. This award reflects my commitment to supporting fellow students, sharing my knowledge and experience, and contributing to a positive and collaborative learning environment within the engineering community.',
  },
  {
    number: '04',
    title: 'Edusave Certificate of Academic Achievement 2022',
    category: 'Academic Achievement & Good Conduct',
    year: '2022',
    image: '/achievements/cert-academic.jpg',
    description: 'Awarded the Edusave Certificate of Academic Achievement for my outstanding academic performance and good conduct in 2022. This recognition reflects my dedication to learning, perseverance in overcoming challenges, and commitment to maintaining high standards of behaviour and integrity.',
  },
  {
    number: '05',
    title: 'Academic Distinctions',
    category: 'Academic Achievement',
    year: '2018',
    image: '/achievements/academic-distinction.jpeg',
    description: 'Distinctions in Microcontroller, Digital Fundamentals 2 and Electronic Devices and Circuits.',
  },
  {
    number: '06',
    title: 'ACE Leadership Programme',
    category: 'Leadership',
    year: '2018',
    image: '/achievements/ace-leadership.jpeg',
    description: 'Completed the ACE Leadership Programme at ITE College Central.',
  },
];

function AchievementShowcase() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <section id="achievements">
      <div className="achievement-header">
        <span className="hero-label">MILESTONES & RECOGNITION</span>
        <h2>Achievements & Recognition.</h2>
        <p>
          A collection of milestones, achievements and experiences
          throughout my academic and engineering journey.
        </p>
      </div>

      <div className="achievement-gallery">
        {achievements.map((achievement) => (
          <div className="achievement-card" key={achievement.number}>
            <button
              className="achievement-image-button"
              onClick={() => setSelectedImage(achievement)}
              aria-label={`View ${achievement.title}`}
            >
              <img
                src={achievement.image}
                alt={achievement.title}
                loading="lazy"
              />
              <div className="achievement-image-overlay">
                <span>VIEW IMAGE ↗</span>
              </div>
            </button>

            <div className="achievement-card-info">
              <div className="achievement-card-top">
                <span>{achievement.category}</span>
                <span>{achievement.year}</span>
              </div>

              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="achievement-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="achievement-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className="achievement-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="achievement-lightbox-caption">
              <span>
                {selectedImage.category} · {selectedImage.year}
              </span>
              <h3>{selectedImage.title}</h3>
              <p>{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AchievementShowcase;
