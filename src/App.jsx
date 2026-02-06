import { useState, useEffect } from 'react';
import allSections from './data';
import './App.css';

// Speaker color mapping
const speakerColors = {
  '加藤': '#4facfe',
  '高橋': '#f5576c',
  '表': '#38ef7d',
  '加藤・高橋': '#9d50bb',
  '司会/進行': '#f093fb',
  'default': '#667eea'
};

const getSpeakerColor = (speaker) => {
  for (const key of Object.keys(speakerColors)) {
    if (speaker.includes(key)) return speakerColors[key];
  }
  return speakerColors.default;
};

// Sidebar Navigation Component
function Sidebar({ sections, activeSection, onSectionClick }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">📚 目次</h2>
        <p className="sidebar-subtitle">セクションをクリックして移動</p>
      </div>
      <ul className="section-list">
        {sections.map((section, index) => (
          <li
            key={section.id}
            className={`section-item ${activeSection === index ? 'active' : ''}`}
            onClick={() => onSectionClick(index)}
          >
            <span className="section-icon">{section.icon}</span>
            <span className="section-name">{section.title}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Commentary Box Component
function CommentaryBox({ commentary, isExpanded, onToggle }) {
  if (!commentary) return null;

  return (
    <div className={`commentary-box ${isExpanded ? 'expanded' : ''}`}>
      <button className="commentary-toggle" onClick={onToggle}>
        <span className="toggle-icon">💡</span>
        <span className="toggle-title">セールスポイント解説：{commentary.title}</span>
        <span className="toggle-arrow">{isExpanded ? '▼' : '▶'}</span>
      </button>
      {isExpanded && (
        <div className="commentary-content">
          <p>{commentary.content}</p>
        </div>
      )}
    </div>
  );
}

// Dialogue Item Component
function DialogueItem({ dialogue, index }) {
  const color = getSpeakerColor(dialogue.speaker);

  return (
    <div
      className="dialogue-item"
      style={{ '--speaker-color': color }}
    >
      <div className="dialogue-header">
        <div className="speaker-badge" style={{ background: color }}>
          {dialogue.speaker}
        </div>
      </div>
      <div className="dialogue-text">
        {dialogue.text.split('\n').map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}

// Section Component
function Section({ section, isActive }) {
  const [commentaryExpanded, setCommentaryExpanded] = useState(true);

  return (
    <section
      className={`content-section ${isActive ? 'active' : ''}`}
      id={`section-${section.id}`}
    >
      <div className="section-header">
        <span className="section-header-icon">{section.icon}</span>
        <h2 className="section-header-title">{section.title}</h2>
      </div>

      <CommentaryBox
        commentary={section.commentary}
        isExpanded={commentaryExpanded}
        onToggle={() => setCommentaryExpanded(!commentaryExpanded)}
      />

      <div className="dialogues-container">
        {section.dialogues.map((dialogue, index) => (
          <DialogueItem
            key={index}
            dialogue={dialogue}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

// Progress Bar Component
function ProgressBar({ progress }) {
  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${progress}%` }} />
      <span className="progress-text">{Math.round(progress)}%</span>
    </div>
  );
}

// Main App Component
function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [progress, setProgress] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredSections, setFilteredSections] = useState(allSections);

  // Filter sections based on search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredSections(allSections);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = allSections.filter(section => {
      const titleMatch = section.title.toLowerCase().includes(query);
      const dialogueMatch = section.dialogues.some(d =>
        d.text.toLowerCase().includes(query) ||
        d.speaker.toLowerCase().includes(query)
      );
      const commentaryMatch = section.commentary?.content?.toLowerCase().includes(query);
      return titleMatch || dialogueMatch || commentaryMatch;
    });
    setFilteredSections(filtered);
  }, [searchQuery]);

  // Update progress on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = (scrollTop / docHeight) * 100;
      setProgress(Math.min(scrollProgress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (index) => {
    setActiveSection(index);
    const section = filteredSections[index];
    const element = document.getElementById(`section-${section.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className={`app ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <ProgressBar progress={progress} />

      <header className="main-header">
        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <div className="header-content">
          <h1 className="main-title">
            <span className="gradient-text">商談トークスクリプト</span>
            <span className="subtitle">【解説付き】インタラクティブ学習資料</span>
          </h1>
        </div>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 キーワード検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <Sidebar
        sections={filteredSections}
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />

      <main className="main-content">
        <div className="intro-card">
          <h2>📖 この資料について</h2>
          <p>
            この資料は、実際の商談動画の文字起こしに<strong>セールスポイント解説</strong>を加えた学習用教材です。
            各セクションの解説を参考にしながら、効果的な商談の進め方を学びましょう。
          </p>
          <div className="legend">
            <h3>話者凡例</h3>
            <div className="legend-items">
              {Object.entries(speakerColors).filter(([k]) => k !== 'default').map(([speaker, color]) => (
                <span key={speaker} className="legend-item" style={{ '--color': color }}>
                  <span className="legend-dot" style={{ background: color }}></span>
                  {speaker}
                </span>
              ))}
            </div>
          </div>
        </div>

        {filteredSections.map((section, index) => (
          <Section
            key={section.id}
            section={section}
            isActive={activeSection === index}
          />
        ))}

        <footer className="main-footer">
          <p>愛染興業株式会社様 × 株式会社ARON様 商談 | 商談スキル学習用資料</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
