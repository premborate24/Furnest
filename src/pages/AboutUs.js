import React from 'react';
import { FiHeart, FiGlobe, FiTruck, FiAward } from 'react-icons/fi';
import styles from './AboutUs.module.css';

const AboutUs = () => {
  const values = [
    {
      icon: <FiHeart />,
      title: 'Craftsmanship',
      description: 'Every piece is carefully crafted by skilled artisans who take pride in their work.'
    },
    {
      icon: <FiGlobe />,
      title: 'Sustainability',
      description: 'We use responsibly sourced materials and eco-friendly production methods.'
    },
    {
      icon: <FiTruck />,
      title: 'Quality Service',
      description: 'From selection to delivery, we ensure a seamless customer experience.'
    },
    {
      icon: <FiAward />,
      title: 'Excellence',
      description: 'We strive for excellence in design, quality, and customer satisfaction.'
    }
  ];

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      bio: 'With over 15 years in furniture design, Sarah founded Artisan Furnishings to bring beautiful, sustainable furniture to every home.'
    },
    {
      name: 'David Chen',
      role: 'Head of Design',
      image: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg',
      bio: 'David leads our design team, creating innovative pieces that blend functionality with timeless aesthetics.'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Sustainability Director',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
      bio: 'Emma ensures all our products meet the highest environmental standards while maintaining exceptional quality.'
    }
  ];

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1>About Artisan Furnishings</h1>
              <p>
                We believe that furniture should be more than just functional – it should tell a story, 
                reflect your personality, and create spaces where memories are made. Since our founding, 
                we've been committed to crafting beautiful, sustainable furniture that transforms houses into homes.
              </p>
            </div>
            <div className={styles.heroImage}>
              <img 
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg" 
                alt="Artisan crafting furniture"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className={styles.story}>
        <div className="container">
          <div className={styles.storyContent}>
            <div className={styles.storyText}>
              <h2>Our Story</h2>
              <p>
                Founded in 2015, Artisan Furnishings began as a small workshop with a big dream: 
                to create furniture that combines traditional craftsmanship with modern design. 
                What started as a passion project has grown into a trusted brand that serves 
                customers across the country.
              </p>
              <p>
                Our journey has been guided by a simple philosophy – quality over quantity. 
                We believe in creating pieces that last generations, not seasons. Every item 
                in our collection is thoughtfully designed and meticulously crafted to meet 
                the highest standards of quality and sustainability.
              </p>
            </div>
            <div className={styles.storyImage}>
              <img 
                src="https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg" 
                alt="Our workshop"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className={styles.values}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <div className={styles.valueIcon}>
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team
      <section className={styles.team}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.memberImage}>
                  <img src={member.image} alt={member.name} />
                </div>
                <div className={styles.memberInfo}>
                  <h3>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberBio}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Mission Statement */}
      <section className={styles.mission}>
        <div className="container">
          <div className={styles.missionContent}>
            <h2>Our Mission</h2>
            <p>
              To create beautiful, sustainable furniture that enhances the way people live, 
              work, and connect in their spaces. We're committed to responsible manufacturing, 
              exceptional craftsmanship, and designs that stand the test of time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;