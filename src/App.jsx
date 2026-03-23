import { useState, useEffect } from 'react'
import myPhoto from './assets/me.jpg'
import './App.css'

function App() {
  const [typedText, setTypedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const fullText = 'Full-Stack Developer'

  useEffect(() => {
    let i = 0
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(typing)
      }
    }, 80)
    return () => clearInterval(typing)
  }, [])

  useEffect(() => {
    const blink = setInterval(() => setShowCursor(c => !c), 530)
    return () => clearInterval(blink)
  }, [])

  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'HTML / CSS', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'Git', level: 85 },
  ]

  const projects = [
    {
      title: 'E-Commerce Platform',
      desc: 'Полноценный интернет-магазин с корзиной, фильтрацией и оплатой.',
      tags: ['React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'Task Manager App',
      desc: 'Канбан-доска для управления задачами с drag & drop.',
      tags: ['React', 'Firebase', 'CSS'],
    },
    {
      title: 'Portfolio Website',
      desc: 'Адаптивный сайт-портфолио в стиле кода.',
      tags: ['React', 'Vite', 'CSS'],
    },
    {
      title: 'Weather Dashboard',
      desc: 'Погодное приложение с геолокацией и 5-дневным прогнозом.',
      tags: ['JavaScript', 'API', 'Chart.js'],
    },
  ]

  return (
    <div className="portfolio">
      {/* Навигация */}
      <nav className="nav">
        <div className="nav-logo">
          <span className="accent">{'<'}</span>НК<span className="accent">{'/>'}</span>
        </div>
        <ul className="nav-links">
          <li><a href="#hero">Главная</a></li>
          <li><a href="#about">Обо мне</a></li>
          <li><a href="#skills">Навыки</a></li>
          <li><a href="#projects">Проекты</a></li>
          <li><a href="#contact">Контакты</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <p className="hero-greeting">
            <span className="line-number">01</span>
            <span className="comment">{'// Привет, меня зовут'}</span>
          </p>
          <h1 className="hero-name">
            Кадырбеков<br />
            <span className="accent">Нурэмир</span>
          </h1>
          <p className="hero-role">
            <span className="keyword">const</span>{' '}
            <span className="variable">role</span>{' '}
            <span className="operator">=</span>{' '}
            <span className="string">"{typedText}{showCursor ? '|' : ''}"</span>
          </p>
          <p className="hero-age">
            <span className="keyword">let</span>{' '}
            <span className="variable">age</span>{' '}
            <span className="operator">=</span>{' '}
            <span className="number">19</span>;
          </p>
          <a href="#contact" className="btn-primary">
            {'>> '} Связаться со мной
          </a>
        </div>
        <div className="hero-image">
          <div className="image-frame">
            <img src={myPhoto} alt="Нурэмир Кадырбеков" />
            <div className="image-border" />
          </div>
        </div>
      </section>

      {/* О себе */}
      <section id="about" className="section about-section">
        <h2 className="section-title">
          <span className="accent">{'function'}</span> aboutMe() {'{'}
        </h2>
        <div className="about-content">
          <div className="code-block">
            <div className="code-header">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="code-filename">about.js</span>
            </div>
            <pre className="code-body">
{`const developer = {
  name: "Кадырбеков Нурэмир",
  age: 19,
  location: "Кыргызстан",
  education: "Студент",
  passion: "Создание красивых и 
    функциональных веб-приложений",
  hobbies: [
    "Программирование",
    "Изучение новых технологий",
    "Решение алгоритмов"
  ]
};`}
            </pre>
          </div>
          <div className="about-text">
            <p>
              Привет! Я <strong>Нурэмир</strong> — молодой и амбициозный
              разработчик. Мне 19 лет и я увлечён созданием современных
              веб-приложений.
            </p>
            <p>
              Постоянно совершенствую свои навыки, изучаю новые технологии
              и стремлюсь писать чистый, поддерживаемый код.
            </p>
          </div>
        </div>
        <p className="section-close">{'}'}</p>
      </section>

      {/* Навыки */}
      <section id="skills" className="section skills-section">
        <h2 className="section-title">
          <span className="accent">{'const'}</span> skills <span className="operator">=</span> [
        </h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill.name} className="skill-card">
              <div className="skill-header">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-percent">{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="section-close">];</p>
      </section>

      {/* Проекты */}
      <section id="projects" className="section projects-section">
        <h2 className="section-title">
          <span className="accent">{'async function'}</span> getProjects() {'{'}
        </h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-header">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="section-close">{'}'}</p>
      </section>

      {/* Контакты */}
      <section id="contact" className="section contact-section">
        <h2 className="section-title">
          <span className="accent">{'export default'}</span> contact;
        </h2>
        <p className="contact-subtitle">
          <span className="comment">{'// Готов к сотрудничеству? Напишите мне!'}</span>
        </p>
        <div className="contact-cards">
          <div className="contact-card">
            <span className="contact-icon">📧</span>
            <span>nuremir@email.com</span>
          </div>
          <div className="contact-card">
            <span className="contact-icon">📱</span>
            <span>+996 XXX XXX XXX</span>
          </div>
          <div className="contact-card">
            <span className="contact-icon">💬</span>
            <span>Telegram: @nuremir</span>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="footer">
        <p>
          <span className="comment">
            {'/* '} © 2026 Кадырбеков Нурэмир. Все права защищены. {' */'}
          </span>
        </p>
      </footer>
    </div>
  )
}

export default App
