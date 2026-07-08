<template>
  <div class="site-shell">
    <header class="hero" aria-labelledby="hero-title">
      <nav class="topbar" aria-label="Instituciones">
        <a class="brand" href="#inicio" aria-label="Inicio CHAN-SE 2.0">
          <img src="/images/brand/logo-colegio.jpg" alt="Logo del colegio" />
          <span>CHAN-SE 2.0</span>
        </a>

        <div class="institution-logos">
          <img src="/images/brand/logo-minedu.png" alt="Ministerio de Educacion" />
          <img src="/images/brand/logo-ugel.png" alt="UGEL Casma" />
        </div>
      </nav>

      <section id="inicio" class="hero-content">
        <p class="eyebrow">
          <Sun class="icon" aria-hidden="true" />
          Patrimonio, juego e identidad
        </p>
        <h1 id="hero-title">CHAN-SE 2.0</h1>
        <p class="hero-copy">
          Chankillo y Sechin se vuelven una aventura para aprender, jugar y
          valorar la historia que vive cerca de nosotros.
        </p>

        <div class="hero-actions">
          <a class="button button-primary" href="#juegos">
            <Gamepad2 aria-hidden="true" />
            Explorar juegos
          </a>
          <a class="button button-secondary" href="#objetivos">
            <Compass aria-hidden="true" />
            Ver objetivo
          </a>
        </div>
      </section>
    </header>

    <main>
      <section class="intro-band" aria-labelledby="intro-title">
        <div class="section-inner intro-grid">
          <div>
            <p class="section-kicker">Una forma divertida de valorar lo nuestro</p>
            <h2 id="intro-title">El pasado tambien puede sentirse cercano.</h2>
          </div>
          <p>
            Muchos estudiantes conocen poco sobre Sechin y Chankillo porque la
            historia suele explicarse de manera tradicional. CHAN-SE 2.0 transforma
            ese aprendizaje en actividades ludicas, visuales y participativas.
          </p>
        </div>
      </section>

      <section id="objetivos" class="section-block objectives" aria-labelledby="objectives-title">
        <div class="section-inner">
          <div class="section-heading">
            <p class="section-kicker">Objetivo del proyecto</p>
            <h2 id="objectives-title">Aprender jugando para cuidar nuestra memoria.</h2>
          </div>

          <div class="objective-grid">
            <article
              v-for="objective in objectives"
              :key="objective.title"
              class="info-card"
            >
              <component :is="objective.icon" class="card-icon" aria-hidden="true" />
              <h3>{{ objective.title }}</h3>
              <p>{{ objective.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="juegos" class="section-block games" aria-labelledby="games-title">
        <div class="section-inner">
          <div class="section-heading games-heading">
            <div>
              <p class="section-kicker">Juegos CHAN-SE 2.0</p>
              <h2 id="games-title">Tres retos para mirar la historia con otros ojos.</h2>
            </div>
            <p>
              Cada juego acerca a los estudiantes a la historia, el arte y la
              ciencia presentes en Sechin y Chankillo.
            </p>
          </div>

          <div class="game-grid">
            <article v-for="game in games" :key="game.title" class="game-card">
              <img :src="game.image" :alt="game.alt" />
              <div class="game-body">
                <span>{{ game.tag }}</span>
                <h3>{{ game.title }}</h3>
                <p>{{ game.text }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section-block heritage" aria-labelledby="heritage-title">
        <div class="section-inner heritage-grid">
          <div class="heritage-copy">
            <p class="section-kicker">Sechin + Chankillo</p>
            <h2 id="heritage-title">Dos tesoros para entender quienes somos.</h2>
            <p>
              Sechin nos habla del arte y los mensajes tallados en piedra.
              Chankillo nos muestra como nuestros antepasados observaron el sol
              y organizaron su conocimiento del tiempo.
            </p>
          </div>
          <img
            class="heritage-image"
            src="/images/hero/chan-se-hero-2.png"
            alt="Composicion de Chankillo, Sechin y el logotipo CHAN-SE 2.0"
          />
        </div>
      </section>

      <section class="section-block team" aria-labelledby="team-title">
        <div class="section-inner">
          <div class="section-heading games-heading">
            <div>
              <p class="section-kicker">Fotos del equipo</p>
              <h2 id="team-title">El proyecto tambien se aprende haciendo.</h2>
            </div>
            <p>
              Los estudiantes prepararon materiales, presentaron juegos y
              compartieron una experiencia creativa para valorar lo nuestro.
            </p>
          </div>

          <div class="team-gallery">
            <figure v-for="photo in teamPhotos" :key="photo.src" class="team-photo">
              <img :src="photo.src" :alt="photo.alt" />
            </figure>
          </div>
        </div>
      </section>

      <section class="section-block authors" aria-labelledby="authors-title">
        <div class="section-inner">
          <div class="section-heading">
            <p class="section-kicker">Autores</p>
            <h2 id="authors-title">Equipo creativo del proyecto.</h2>
          </div>

          <div class="author-grid">
            <article v-for="author in authors" :key="author" class="author-card">
              <Star aria-hidden="true" />
              <span>{{ author }}</span>
            </article>
          </div>
        </div>
      </section>
    </main>

    <footer class="closing">
      <div class="section-inner closing-inner">
        <img src="/images/brand/logo-colegio.jpg" alt="Logo del colegio" />
        <p>
          CHAN-SE 2.0 invita a aprender con alegria, respetar nuestro legado y
          compartir la historia de Casma con orgullo.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import {
  Blocks,
  BookOpenCheck,
  Brain,
  Compass,
  Gamepad2,
  Landmark,
  Puzzle,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
} from 'lucide-vue-next'

const objectives = [
  {
    icon: Puzzle,
    title: 'Actividades ludicas',
    text: 'Juegos adaptados para primaria que convierten datos historicos en retos faciles de recordar.',
  },
  {
    icon: ShieldCheck,
    title: 'Identidad cultural',
    text: 'Los estudiantes reconocen el valor de conservar y respetar el patrimonio del Peru.',
  },
  {
    icon: Landmark,
    title: 'Contexto local',
    text: 'Sechin y Chankillo se presentan como espacios vivos de conocimiento para la comunidad.',
  },
]

const games = [
  {
    title: 'CHAN-SE 2.0 Blocks',
    tag: 'Construccion',
    image: '/images/games/game-blocks.jpg',
    alt: 'Portada del juego CHAN-SE 2.0 Blocks',
    text: 'Un reto para ordenar ideas, piezas y simbolos como si cada bloque guardara una parte de la historia.',
  },
  {
    title: 'CHAN-SE 2.0 Memory',
    tag: 'Memoria visual',
    image: '/images/games/game-memory.jpg',
    alt: 'Portada del juego CHAN-SE 2.0 Memory',
    text: 'Parejas, imagenes y pistas ayudan a recordar elementos importantes de los patrimonios arqueologicos.',
  },
  {
    title: 'CHAN-SE 2.0 Snake',
    tag: 'Aventura',
    image: '/images/games/game-snake.jpg',
    alt: 'Portada del juego CHAN-SE 2.0 Snake',
    text: 'Un camino de preguntas y avances para llegar a la meta con mas conocimiento y entusiasmo.',
  },
]

const authors = [
  'Alejandro Moran Ipanaque',
  'De la Cruz Mota Victorluis',
  'Leon Aranibar Mia',
  'Montes Acosta Liam Joshua',
  'Moreno Lopez Aynara Isabel',
  'Roldan Yanqui Emely',
]

const teamPhotos = [
  {
    src: '/images/team/equipo-01.jpeg',
    alt: 'Equipo CHAN-SE 2.0 junto al material de memoria',
  },
  {
    src: '/images/team/equipo-02.jpeg',
    alt: 'Estudiantes presentando el proyecto CHAN-SE 2.0',
  },
  {
    src: '/images/team/equipo-03.jpeg',
    alt: 'Material ludico del proyecto CHAN-SE 2.0',
  },
  {
    src: '/images/team/equipo-04.jpeg',
    alt: 'Participantes del equipo mostrando sus juegos',
  },
  {
    src: '/images/team/equipo-05.jpeg',
    alt: 'Exposicion escolar del proyecto CHAN-SE 2.0',
  },
]
</script>
