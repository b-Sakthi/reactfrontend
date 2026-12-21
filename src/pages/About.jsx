import React from "react";
import { Grid, Card, CardContent } from "@mui/material";
import PageLoader from "../components/PageLoader";
import "../Assets/Css/about.css";

const INSTRUCTORS = [
  {
    name: "Elena Rostova \u2014 Classical Ballet & Jazz Director",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Kelli_Wilkerson-Chastain_at_California_Dance_Festival_2025_02.jpg/1280px-Kelli_Wilkerson-Chastain_at_California_Dance_Festival_2025_02.jpg",
    alt: "Dance instructor Elena Rostova demonstrating classical ballet and jazz technique",
    bio: "With over 15 years of company experience, Elena leads Tandora's classical ballet and jazz programs. Her teaching emphasizes anatomical alignment, musical phrasing, and injury-free technique.",
  },
  {
    name: "Marcus Vance \u2014 Hip-Hop & Urban Styles Lead",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Arnel_Canalita_at_California_Dance_Festival_2025_01.jpg/1280px-Arnel_Canalita_at_California_Dance_Festival_2025_01.jpg",
    alt: "Dance instructor Marcus Vance leading a high-energy urban choreography session",
    bio: "A former touring choreographer, Marcus brings dynamic energy to Tandora's Hip-Hop curriculum. He mentors youth crews and coaches students in freestyle expression and stage confidence.",
  },
  {
    name: "Ananya Deshmukh \u2014 Bharatanatyam & Contemporary Choreographer",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Nav_Chaudhari_at_California_Dance_Festival_2025_02.jpg/1280px-Nav_Chaudhari_at_California_Dance_Festival_2025_02.jpg",
    alt: "Choreographer Ananya Deshmukh performing expressive classical and contemporary movement",
    bio: "Trained in classical Bharatanatyam and contemporary floor work, Ananya bridges traditional Indian repertoire with modern movement vocabulary, guiding students in both rhythm and expressive storytelling.",
  },
  {
    name: "Mateo Morales \u2014 Salsa & Latin Rhythm Instructor",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Arnel_Canalita_at_California_Dance_Festival_2025_02.jpg/1280px-Arnel_Canalita_at_California_Dance_Festival_2025_02.jpg",
    alt: "Instructor Mateo Morales guiding rhythm and partnerwork movement in the studio",
    bio: "Mateo specializes in partner connection, lead-and-follow dynamics, and Afro-Cuban body movement, making Salsa accessible and joyful for complete beginners and seasoned social dancers alike.",
  },
];

const MILESTONES = [
  {
    year: "2016",
    title: "The First Rehearsal Room",
    description:
      "Tandora opens its doors with a single sunlit studio, two instructors, and twelve founding students.",
  },
  {
    year: "2019",
    title: "Expanded Sprung-Floor Studios",
    description:
      "Added three dedicated rehearsal spaces with acoustic sound systems and launched the Youth & Teen Technique track.",
  },
  {
    year: "2022",
    title: "Tandora Performance Ensemble",
    description:
      "Formed our audition-based pre-professional ensemble, debuting at regional cultural festivals and the Annual Winter Gala.",
  },
  {
    year: "2026",
    title: "Six Disciplines Under One Roof",
    description:
      "Welcoming hundreds of dancers weekly across Ballet, Hip-Hop, Contemporary, Salsa, Jazz, and Bharatanatyam.",
  },
];

function About() {
  return (
    <PageLoader title="Tandora | About Us - Our Story & Instructors">
      <section id="story" className="section">
        <div className="tandora-container">
          <Grid container spacing={{ xs: 4, lg: 5 }} alignItems="center">
            <Grid size={{ xs: 12, lg: 6 }}>
              <span className="eyebrow">About Tandora</span>
              <h1>Every Dance Has a Story.</h1>
              <p className="lead">
                <strong>Tandora</strong> was established in 2016 as a modest
                neighborhood studio with a single rehearsal room and twelve
                enthusiastic students. Over the past decade, Tandora has grown
                into a vibrant center for dance education, welcoming hundreds of
                students each week across six distinct disciplines.
              </p>
              <p>
                The name <em>Tandora</em> is inspired by the resonant beat of a
                drum that calls communities together in celebration. Every class
                we teach honors both the heritage of traditional forms and the
                innovation of modern choreography.
              </p>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <div className="page-intro-media">
                <img
                  src="https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/KC_Ballet_Studio_2_%286214398309%29.jpg/1280px-KC_Ballet_Studio_2_%286214398309%29.jpg"
                  alt="Spacious dance studio interior with sprung hardwood floors, full-length mirrors, and natural light"
                  width="420"
                  height="279"
                />
              </div>
            </Grid>
          </Grid>
        </div>
      </section>

      <section id="mission-vision" className="section">
        <div className="tandora-container">
          <div className="feature-banner" style={{ marginBottom: "1.5rem" }}>
            <Grid container spacing={{ xs: 4, lg: 5 }} alignItems="center">
              <Grid size={{ xs: 12, lg: 6 }}>
                <span className="eyebrow">Mission &amp; Vision</span>
                <h2>A Community Built Around Rhythm &amp; Craft</h2>
                <p>
                  TANDORA brings together dedicated choreographers, seasoned
                  educators, and curious beginners in sunlit studios designed
                  for focus and joy. Whether you are stepping onto the sprung
                  oak floor for your very first class or refining stage-ready
                  repertoire, you belong here.
                </p>
              </Grid>
              <Grid size={{ xs: 12, lg: 6 }}>
                <div className="page-intro-media">
                  <img
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Barre_exercises_1.jpg/1280px-Barre_exercises_1.jpg"
                    alt="Dance students practising classical technique and alignment together at the studio barre"
                    width="420"
                    height="280"
                    loading="lazy"
                  />
                </div>
              </Grid>
            </Grid>
          </div>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card className="tandora-card" component="article">
                <CardContent>
                  <span className="eyebrow">Our Mission</span>
                  <h3>Nurture Every Mover</h3>
                  <p>
                    To provide accessible, high-caliber dance instruction that
                    builds physical confidence, creative discipline, and
                    cultural appreciation in a welcoming studio community.
                  </p>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card className="tandora-card" component="article">
                <CardContent>
                  <span className="eyebrow">Our Vision</span>
                  <h3>Where Passion Moves, Magic Happens</h3>
                  <p>
                    To be a leading cultural hub where diverse dance traditions
                    thrive side by side, empowering every student to discover
                    their authentic voice through movement.
                  </p>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </div>
      </section>

      <section id="instructors" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Faculty</span>
            <h2>Meet Our Instructors</h2>
            <p>
              Our faculty comprises dedicated educators, choreographers, and
              performing artists:
            </p>
          </div>

          <Grid container spacing={3}>
            {INSTRUCTORS.map((instructor) => (
              <Grid key={instructor.name} size={{ xs: 12, md: 6, lg: 3 }}>
                <Card className="tandora-card" component="article">
                  <CardContent>
                    <div className="card-media">
                      <img
                        src={instructor.image}
                        alt={instructor.alt}
                        width="270"
                        height="180"
                        loading="lazy"
                      />
                    </div>
                    <h3>{instructor.name}</h3>
                    <p>{instructor.bio}</p>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </div>
      </section>

      <section id="milestones" className="section">
        <div className="tandora-container">
          <div className="section-header">
            <span className="eyebrow">Our Journey</span>
            <h2>Studio Milestones</h2>
            <p>
              A decade of growth, artistic discipline, and community
              celebration:
            </p>
          </div>
          <div className="timeline">
            {MILESTONES.map((item) => (
              <article key={item.year} className="timeline-item">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageLoader>
  );
}

export default About;
