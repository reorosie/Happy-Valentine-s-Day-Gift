import { useState } from 'react';

// Floating Hearts Component (used on both screens)
function FloatingHearts() {
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`floating-heart-${i}`}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 30}px`,
              opacity: 0.2,
              color: '#93c5fd'
            }}
          >
            💙
          </div>
        ))}
      </div>

      <style>{`
        ${[...Array(15)].map((_, i) => {
          const duration = 8 + Math.random() * 4;
          const delay = Math.random() * 5;
          return `
            @keyframes float${i} {
              0% { 
                transform: translateY(100vh) translateX(0) rotate(0deg); 
              }
              25% {
                transform: translateY(75vh) translateX(30px) rotate(90deg);
              }
              50% {
                transform: translateY(50vh) translateX(-30px) rotate(180deg);
              }
              75% {
                transform: translateY(25vh) translateX(30px) rotate(270deg);
              }
              100% { 
                transform: translateY(-20vh) translateX(0) rotate(360deg); 
              }
            }
            .floating-heart-${i} {
              animation: float${i} ${duration}s linear ${delay}s infinite;
            }
          `;
        }).join('\n')}
      `}</style>
    </>
  );
}

export default function App() {
  const [answered, setAnswered] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [currentSweetIndex, setCurrentSweetIndex] = useState(0);

  const pleadingMessages = [
    "Will you be my Valentine? 💕",
    "Are you sure? 🥺",
    "Please? 💕",
    "Pretty please? 🥺💙",
    "But... I love you so much! 💕",
    "You know you want to say yes! 💙",
    "Come on, baby! 🥺💕",
    "I made this whole website for you babi pls! 💙"
  ];

  const sweetMessages = [
    "I love you so much my wifeyyy 💕",
    "You're my favorite person babiii 💙",
    "You make every day special babyyy 💕",
    "Can't imagine life without you loveyyy 💙",
    "You're the best wifeyyy ever 💕",
    "Forever yours 💙💕",
    "You're my beautiful beloved wifeyyy 💕",
    "My love for you is infinite 💙"
  ];

  const yesButtonScale = 1 + (noClickCount * 0.15);

  const moveNoButton = () => {
    // Move the button
    const maxX = 200;
    const maxY = 150;
    const newX = (Math.random() - 0.5) * maxX;
    const newY = (Math.random() - 0.5) * maxY;
    setNoButtonPosition({ x: newX, y: newY });
    
    // Increase count
    setNoClickCount(prev => prev + 1);
    
    // Randomly change messages every time!
    const newMessageIndex = Math.floor(Math.random() * pleadingMessages.length);
    const newSweetIndex = Math.floor(Math.random() * sweetMessages.length);
    
    setCurrentMessageIndex(newMessageIndex);
    setCurrentSweetIndex(newSweetIndex);
  };

  // Celebration Screen
  if (answered) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #dbeafe, #eff6ff, #ecfeff)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Keep floating hearts on celebration screen */}
        <FloatingHearts />

        {/* Confetti Effect */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 2 }}>
          {[...Array(50)].map((_, i) => {
            const colors = ['#93C5FD', '#FBCFE8', '#FED7AA', '#DBEAFE', '#FCE7F3'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const delay = Math.random() * 0.5;
            const duration = 2 + Math.random() * 2;
            
            return (
              <div
                key={i}
                className={`confetti-${i}`}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: '-5%',
                  width: '12px',
                  height: '12px',
                  backgroundColor: color,
                  borderRadius: '50%'
                }}
              />
            );
          })}
        </div>

        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          padding: '60px 40px',
          maxWidth: '520px',
          width: '100%',
          textAlign: 'center',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>💕</div>
          
          <h1 style={{
            fontSize: '56px',
            fontWeight: 'bold',
            background: 'linear-gradient(to right, #60a5fa, #f9a8d4, #fb923c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '20px'
          }}>
            Yatah! 🎉
          </h1>

          <p style={{ fontSize: '28px', fontWeight: '600', color: '#374151', marginBottom: '30px' }}>
            I love you so much babiii! 💙💕
          </p>

          <div style={{ fontSize: '18px', color: '#4b5563', lineHeight: '1.8' }}>
            <p style={{ marginBottom: '10px' }}>You make me the happiest person in the world! ✨</p>
            <p style={{ marginBottom: '10px' }}>Every moment with you is precious 💙</p>
            <p>Happy Valentine's Day, my wifeyyy! 🧡💕</p>
          </div>

          <div style={{ marginTop: '30px', fontSize: '40px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
            <span>💙</span>
            <span>💕</span>
            <span>🧡</span>
          </div>
        </div>

        <style>{`
          ${[...Array(50)].map((_, i) => {
            const delay = Math.random() * 0.5;
            const duration = 2 + Math.random() * 2;
            const rotation = Math.random() * 360;
            
            return `
              @keyframes confetti${i} {
                0% { 
                  transform: translateY(0) rotate(0deg);
                  opacity: 1;
                }
                50% {
                  opacity: 1;
                }
                100% { 
                  transform: translateY(110vh) rotate(${rotation}deg);
                  opacity: 0;
                }
              }
              .confetti-${i} {
                animation: confetti${i} ${duration}s ease-in ${delay}s infinite;
              }
            `;
          }).join('\n')}
        `}</style>
      </div>
    );
  }

  // Main Card
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #dbeafe, #eff6ff, #ecfeff)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Floating Hearts Background */}
      <FloatingHearts />

      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '24px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        padding: '60px 40px',
        maxWidth: '480px',
        width: '100%',
        textAlign: 'center',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Corner hearts */}
        <div style={{ position: 'absolute', top: '-16px', left: '-16px', fontSize: '36px' }}>💙</div>
        <div style={{ position: 'absolute', top: '-16px', right: '-16px', fontSize: '36px' }}>💕</div>
        <div style={{ position: 'absolute', bottom: '-16px', left: '-16px', fontSize: '36px' }}>💕</div>
        <div style={{ position: 'absolute', bottom: '-16px', right: '-16px', fontSize: '36px' }}>💙</div>

        <h1 style={{
          fontSize: '36px',
          fontWeight: 'bold',
          background: 'linear-gradient(to right, #60a5fa, #f9a8d4, #60a5fa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '20px'
        }}>
          {pleadingMessages[currentMessageIndex]}
        </h1>

        <p style={{ fontSize: '20px', color: '#4b5563', marginBottom: '40px' }}>
          {sweetMessages[currentSweetIndex]}
        </p>

        <div style={{ position: 'relative', minHeight: '180px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          {/* Yes Button */}
          <button
            onClick={() => setAnswered(true)}
            style={{
              padding: '16px 48px',
              background: 'linear-gradient(to right, #93c5fd, #fbcfe8, #93c5fd)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '24px',
              fontWeight: 'bold',
              cursor: 'pointer',
              width: '220px',
              transform: `scale(${yesButtonScale})`,
              transition: 'transform 0.2s',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = `scale(${yesButtonScale + 0.05})`}
            onMouseLeave={(e) => e.currentTarget.style.transform = `scale(${yesButtonScale})`}
          >
            Yes! 💕
          </button>

          {/* No Button - Works on BOTH hover (desktop) and touch (mobile) */}
          <button
            onMouseEnter={moveNoButton}
            onTouchStart={(e) => {
              e.preventDefault(); // Prevent double-firing
              moveNoButton();
            }}
            onClick={(e) => {
              e.preventDefault(); // Prevent click from triggering
              moveNoButton();
            }}
            style={{
              padding: '8px 32px',
              backgroundColor: '#d1d5db',
              color: '#4b5563',
              border: 'none',
              borderRadius: '50px',
              fontSize: '18px',
              cursor: 'pointer',
              width: '140px',
              position: 'relative',
              transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
              transition: 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              touchAction: 'manipulation' // Better touch handling
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}