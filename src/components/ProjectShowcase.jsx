
import { useState, useEffect } from 'react';
import './ProjectShowcase.css';

const projects = [
  {
    number: '01',
    title: 'M30-D48/Y Power Supply Control System',
    category: 'Embedded Systems',
    description: 'STM32-based power supply control and monitoring system.',
    image: '/projects/m30-project.png',

    images: [
      {
        src: '/projects/m30-1.jpg',
        caption: 'STM32 Control Board',
      },
      {
        src: '/projects/m30-2.png',
        caption: 'Circuit Design',
      },
      {
        src: '/projects/m30-3.jpg',
        caption: 'Dashboard Interface',
      },
    ],

    overview:
      'Development of a programmable power supply control system integrating embedded hardware with a custom desktop monitoring application.',

    contributions: [
      'Developed STM32-based control and communication firmware.',
      'Designed a C# WPF dashboard for voltage control and monitoring.',
      'Implemented voltage calibration and measurement functions.',
      'Redesigned the power supply control circuitry.',
      'Developed schematics and PCB layouts using KiCad.',
    ],

    technologies: ['STM32', 'C', 'C#', 'WPF', 'KiCad', 'UART'],
  },

  {
    number: '02',
    title: 'COBIS II Reverse Engineering',
    category: 'Reverse Engineering',
    description: 'Exploring communication protocols and operating logic.',
    image: '/projects/cobis-project.jpg',

    images: [
      {
        src: '/projects/cobis-1.jpg',
        caption: 'COBIS II Control Panel',
      },
      {
        src: '/projects/cobis-2.jpg',
        caption: 'Communication Interface',
      },
      {
        src: '/projects/cobis-3.jpg',
        caption: 'Dashboard Interface',
      },
    ],

    overview:
      'Investigating the communication protocols and operating principles of the COBIS II burn-in oven to understand its existing control architecture.',

    contributions: [
      'Investigated existing communication protocols.',
      'Analysed operating logic and system behaviour.',
      'Documented findings for future system development.',
      'Explored possibilities for recreating the system in a newer, more compact machine.',
    ],

    technologies: ['Reverse Engineering', 'Communication Protocols', 'System Analysis'],
  },

  {
    number: '03',
    title: 'Strideyard',
    category: 'Product Design & Prototyping',
    description: 'A wildlife re-attraction device with camera and sound activation for environmental restoration.',
    image: '/projects/strideyard-project.png',

    images: [
      {
        type: 'video',
        src: '/projects/stride-1.mp4',
        caption: 'Strideyard Device Prototype',
      },
      {
        src: '/projects/stride-2.png',
        caption: 'Strideyard Poster',
      },
    ],

    overview:
      'A wildlife re-attraction device designed to help restore animal activity in areas affected by construction. The system uses a camera to detect nearby wildlife and activates a speaker to play sound that attracts animals back into the surrounding environment.',

    contributions: [
      'Designed the device enclosure and physical components using Autodesk Fusion.',
      'Developed 3D models to accommodate the devices internal components.',
      'Fabricated and refined the physical prototype through 3D printing.',
      'Worked on translating the concept into a functional physical device.',
    ],

    technologies: ['Autodesk Fusion', '3D CAD Modelling', '3D Printing', 'Product Design', 'Prototyping'],
  },

  {
    number: '04',
    title: 'Li-ion Battery Management System',
    category: 'Hardware & Software Design',
    description: 'An Arduino-based Li-ion Battery Management System with a user interface developed using LabVIEW and MIT App Inventor to monitor key battery characteristics, including State of Charge (SOC), State of Health (SOH), and voltage.',
    image: '/projects/poly-fyp2.png',

    images: [
      {
        type: 'video',
        src: '/projects/poly-fyp.mp4',
        caption: 'Li-ion Battery Management System Process Making Video',
      }
    ],

    overview:
      'Developed a Li-ion Battery Management System (BMS) that allows users to monitor important battery characteristics in real time. The system integrates Arduino, LabVIEW and MIT App Inventor to collect, process and display battery data, including State of Charge (SOC), State of Health (SOH) and voltage, through a user-friendly interface.',

    contributions: [
      'Designed and assembled the electronic circuit for battery monitoring, ensuring proper connections between the battery, sensors and Arduino.',
      'Developed Arduino code to acquire, process and transmit battery data, including voltage and other relevant battery measurements.',
      'Designed the LabVIEW user interface to display battery characteristics such as State of Charge (SOC), State of Health (SOH) and voltage readings.',
      'Conducted testing and experiments to evaluate the systems measurement accuracy, monitor battery behaviour and verify the reliability of the data displayed.',
      'Integrated the Arduino hardware with LabVIEW to establish communication between the circuit and monitoring interface, enabling users to track battery performance.',
    ],

    technologies: ['Arduino', 'LabVIEW', 'MIT App Inventor', 'Schematic Design', 'Battery Monitoring & Testing'],
  },

  {
    number: '05',
    title: 'Enchic Trolley: A Smart Desk For The Professor',
    category: 'Hardware & Electrical Engineering',
    description: 'An adjustable smart desk designed to accommodate professors of different heights, combining ergonomic functionality with subtle integrated features for a more comfortable and convenient working experience.',
    image: '/projects/enchic-trolley.jpg',

    images: [
      {
        src: '/projects/enchic-trolley2.jpg',
        caption: 'Enchic Trolley Design',
      },
      {
        src: '/projects/enchic-trolley3.jpg',
        caption: 'Product Concept Sketches',
      },
    ],

    overview:
      'Enchic Trolley is an ergonomically designed adjustable desk developed with professors in mind. Its adjustable height allows users of different heights to customise their working position for improved comfort and accessibility. Beyond its primary function, the desk incorporates several subtle features that enhance everyday usability while maintaining a clean and practical design. The overall concept focuses on combining ergonomics, functionality and thoughtful product design into a versatile workstation.',

    contributions: [
      'Led the team throughout the design and development process, coordinating ideas and translating concepts into a functional desk design',
      'Handled electrical wiring and component integration to support the desks electronic features.',
      'Designed and 3D-printed custom components for the desk, ensuring proper fit and functionality.',
      'Operated wood-cutting machinery to fabricate the desks physical structure and components',
      'Participated in assembling the desk and testing its functionality, ensuring the different mechanical and electrical elements worked together.ski',
    ],

    technologies: ['Electrical Wiring & Circuit Integration', 'Autodesk Fusion', 'Woodworking & Machine Operation', 'Hardware Integration & Testing', 'Mechanical Assembly'],
  },
];


function ProjectShowcase() {
  const [expandedProject, setExpandedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const toggleProject = (projectNumber) => {
    setExpandedProject(
      expandedProject === projectNumber ? null : projectNumber
    );
  };

  // Close preview when pressing Escape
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
    <section id="engineering">
      <div className="project-header">
        <span className="hero-label">MY WORK & EXPLORATIONS</span>
        <h2>Engineering Projects.</h2>
        <p>
          A collection of engineering projects, technical
          explorations and hands-on development.
        </p>
      </div>

      <div className="project-gallery">
        {projects.map((project) => {
          const isExpanded = expandedProject === project.number;

          return (
            <div
              className={`project-card ${isExpanded ? 'expanded' : ''}`}
              key={project.number}
            >
              <div className="project-image">
                <button
                  className="photo-preview-button main-photo-preview"
                  onClick={() =>
                    setSelectedImage({
                      src: project.image,
                      caption: project.title,
                      type: 'image',
                    })
                  }
                  aria-label={`Enlarge ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    draggable="false"
                  />
                </button>

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <div className="project-card-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <button
                  className="project-expand"
                  onClick={() => toggleProject(project.number)}
                  aria-expanded={isExpanded}
                >
                  {isExpanded ? 'Close Project' : 'Explore Project'}
                  <span>{isExpanded ? '↙' : '↗'}</span>
                </button>
              </div>

              <div
                className={`project-details ${
                  isExpanded ? 'show' : ''
                }`}
              >
                <div className="project-details-inner">

                  {/* PROJECT PHOTO AND VIDEO GALLERY */}
                  <div className="project-details-section">
                    <span className="details-label">
                      PROJECT GALLERY
                    </span>

                    {project.images.length > 0 ? (
                      <div className="project-photo-gallery">
                        {project.images.map((photo, index) => (
                          <div className="project-photo" key={index}>
                            <button
                              className="photo-preview-button"
                              onClick={() => setSelectedImage(photo)}
                              aria-label={`Enlarge ${photo.caption}`}
                            >
                              {photo.type === 'video' ? (
                                <video
                                  src={photo.src}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="gallery-video"
                                />
                              ) : (
                                <img
                                  src={photo.src}
                                  alt={photo.caption}
                                  draggable="false"
                                />
                              )}
                            </button>

                            <span>{photo.caption}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p>Project photos coming soon.</p>
                    )}
                  </div>

                  {/* PROJECT OVERVIEW */}
                  <div className="project-details-section">
                    <span className="details-label">
                      PROJECT OVERVIEW
                    </span>

                    <p>{project.overview}</p>
                  </div>

                  {/* MY CONTRIBUTIONS */}
                  <div className="project-details-section">
                    <span className="details-label">
                      MY CONTRIBUTIONS
                    </span>

                    <ul>
                      {project.contributions.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* TECHNOLOGIES & TOOLS */}
                  <div className="project-details-section">
                    <span className="details-label">
                      TECHNOLOGIES & TOOLS
                    </span>

                    <div className="project-tech-stack">
                      {project.technologies.map((tech) => (
                        <span className="tech-tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* FULL-SCREEN IMAGE / VIDEO PREVIEW */}
      {selectedImage && (
        <div
          className="image-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="image-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label="Media preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
            >
              ✕
            </button>

            {selectedImage.type === 'video' ? (
              <video
                key={selectedImage.src}
                controls
                autoPlay
                playsInline
                className="lightbox-video"
              >
                <source
                  src={selectedImage.src}
                  type="video/mp4"
                />
                Your browser does not support this video.
              </video>
            ) : (
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
              />
            )}

            <p>{selectedImage.caption}</p>
          </div>
        </div>
      )}

      <div className="gallery-instruction">
        ← SCROLL TO EXPLORE MORE PROJECTS →
      </div>
    </section>
  );
}


export default ProjectShowcase;
