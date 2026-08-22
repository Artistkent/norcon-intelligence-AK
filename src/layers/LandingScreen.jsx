import { useState, useEffect } from "react";

const C = {
  bg: "#0A1F14",
  surface: "#112B1C",
  surface2: "#1A3D28",
  border: "#23553A",
  accent: "#3A9D6E",
  accentL: "#4DB882",
  accentGlow: "rgba(58, 157, 110, 0.15)",
  sage: "#E8F3EC",
  sageDim: "#C5DECE",
  dim: "#8FB3A0",
  muted: "#5A7A66",
  risk: "#E05C5C",
  gradient: "linear-gradient(135deg, #0A1F14 0%, #1A3D28 100%)",
};

const inp = {
  width: "100%",
  background: C.surface2,
  border: `1px solid ${C.border}`,
  borderRadius: 8,
  color: C.sage,
  fontSize: 14,
  padding: "12px 16px",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
  textTransform: "uppercase",
  letterSpacing: ".05em",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
};

export default function LandingScreen({ onCreateNew, onLogin, lastLogin }) {
  const [mode, setMode] = useState(null);
  const [projectCode, setProjectCode] = useState('');
  const [memberCode, setMemberCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!lastLogin) return;
    if (lastLogin.projectCode) setProjectCode(lastLogin.projectCode.toUpperCase());
    if (lastLogin.memberCode) setMemberCode(lastLogin.memberCode.toUpperCase());
  }, [lastLogin]);

  const handleLogin = async () => {
    if (!projectCode.trim() || !memberCode.trim()) {
      setError('Please enter both your project code and team member code.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await onLogin(projectCode.trim(), memberCode.trim());
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const clearLastLogin = () => {
    setProjectCode('');
    setMemberCode('');
    try { localStorage.removeItem("norcon_last_login"); } catch(e) { /* ignore */ }
  };

  return (
    <div style={{
      background: C.gradient,
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: "absolute",
        top: "-50%",
        right: "-30%",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(58,157,110,0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-40%",
        left: "-20%",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(58,157,110,0.05) 0%, transparent 70%)",
        borderRadius: "50%",
        pointerEvents: "none",
      }} />

      {/* Logo + title */}
      <div style={{ 
        textAlign: "center", 
        marginTop: 48,
        marginBottom: 24,
        position: "relative",
        zIndex: 1,
      }}>
        <div style={{
          width: 80,
          height: 80,
          margin: "0 auto 48px",
          background: "linear-gradient(135deg, #3A9D6E, #3A9D6E)",
          borderRadius: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 20px 40px -12px rgba(0,0,0,0.5)",
          
        }}>
          <img src="/norcon-logo.png" alt="NorCon Projects"
          style={{ width:180, height:168, objectFit:"contain", background:"#fff",
            borderRadius:10, padding:8, margin:"0 auto 16px", display:"block",
            boxSizing:"border-box" }}/>
        </div>

        <p style={{
          fontSize: 14,
          color: C.muted,
          margin: 0,
          fontWeight: 400,
        }}>
          AI-driven project management for teams that deliver
        </p>
      </div>

      {/* Card */}
      <div style={{
        width: "100%",
        maxWidth: 440,
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 24px 48px -12px rgba(0,0,0,0.6)",
        position: "relative",
        zIndex: 1,
      }}>

        {mode === null && (
          <div style={{ padding: 32 }}>
            <div style={{
              fontSize: 13,
              fontWeight: 600,
              color: C.muted,
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              textAlign: "center",
              marginBottom: 4,
            }}>
              Welcome
            </div>
            <div style={{
              fontSize: 18,
              fontWeight: 600,
              color: C.sage,
              textAlign: "center",
              marginBottom: 28,
            }}>
              Get started with your project
            </div>

            <button
              onClick={onCreateNew}
              style={{
                width: "100%",
                border: `1px solid ${C.accent}`,
                borderRadius: 12,
                padding: "18px 20px",
                marginBottom: 12,
                cursor: "pointer",
                transition: "all 0.25s ease",
                background: C.accentGlow,
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(58,157,110,0.25)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(58,157,110,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = C.accentGlow;
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  background: "linear-gradient(135deg, #3A9D6E, #3A9D6E)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0,
                }}>
                  ✨
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: C.sage,
                    marginBottom: 2,
                  }}>
                    Create a new project
                  </div>
                  <div style={{
                    fontSize: 13,
                    color: C.muted,
                    lineHeight: 1.4,
                  }}>
                    Upload a document and let AI extract your project elements
                  </div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setMode('login')}
              style={{
                width: "100%",
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: "18px 20px",
                cursor: "pointer",
                transition: "all 0.25s ease",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = C.accentL;
                e.currentTarget.style.background = "rgba(58,157,110,0.06)";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = C.border;
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  background: C.surface2,
                  border: `1px solid ${C.border}`,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  flexShrink: 0,
                }}>
                  🔑
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: C.sage,
                    marginBottom: 2,
                  }}>
                    Login to existing project
                  </div>
                  <div style={{
                    fontSize: 13,
                    color: C.muted,
                    lineHeight: 1.4,
                  }}>
                    Enter your project code and team member code
                  </div>
                </div>
              </div>
            </button>
          </div>
        )}

        {mode === 'login' && (
          <div>
            <div style={{
              background: C.surface2,
              borderBottom: `1px solid ${C.border}`,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}>
              <button
                onClick={() => { setMode(null); setError(''); }}
                style={{
                  background: "none",
                  border: "none",
                  color: C.muted,
                  cursor: "pointer",
                  fontSize: 20,
                  padding: 0,
                  lineHeight: 1,
                  transition: "color 0.2s ease",
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 6,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = C.sage;
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = C.muted;
                  e.currentTarget.style.background = "transparent";
                }}>
                ←
              </button>
              <div style={{
                fontSize: 15,
                fontWeight: 600,
                color: C.sage,
              }}>
                Login to project
              </div>
            </div>

            {lastLogin?.memberName && (
              <div style={{
                background: C.accentGlow,
                borderBottom: `1px solid ${C.accent}33`,
                padding: "12px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}>
                <div>
                  <div style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.accentL,
                  }}>
                    👋 Welcome back, {lastLogin.memberName}
                  </div>
                  <div style={{
                    fontSize: 11,
                    color: C.muted,
                    marginTop: 2,
                  }}>
                    Fields pre-filled from your last session
                  </div>
                </div>
                <button
                  onClick={clearLastLogin}
                  style={{
                    fontSize: 11,
                    color: C.muted,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px 8px",
                    borderRadius: 4,
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = C.sage;
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = C.muted;
                    e.currentTarget.style.background = "transparent";
                  }}>
                  Not you?
                </button>
              </div>
            )}

            <div style={{
              padding: 24,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}>
              <div>
                <div style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: C.dim,
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  marginBottom: 6,
                }}>
                  Project Code
                </div>
                <input
                  style={{
                    ...inp,
                    borderColor: error ? C.risk : C.border,
                  }}
                  value={projectCode}
                  onChange={e => setProjectCode(e.target.value.toUpperCase())}
                  placeholder="e.g. WF"
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = C.accentL;
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${C.accentGlow}`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = error ? C.risk : C.border;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <div style={{
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 4,
                }}>
                  The short code for your project (given by your PM)
                </div>
              </div>

              <div>
                <div style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: C.dim,
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  marginBottom: 6,
                }}>
                  Your Team Member Code
                </div>
                <input
                  style={{
                    ...inp,
                    borderColor: error ? C.risk : C.border,
                  }}
                  value={memberCode}
                  onChange={e => setMemberCode(e.target.value.toUpperCase())}
                  placeholder="e.g. WF-4821"
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = C.accentL;
                    e.currentTarget.style.boxShadow = `0 0 0 3px ${C.accentGlow}`;
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = error ? C.risk : C.border;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <div style={{
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 4,
                }}>
                  Your personal login code (given by your PM)
                </div>
              </div>

              {error && (
                <div style={{
                  background: "rgba(224,92,92,0.12)",
                  border: `1px solid ${C.risk}44`,
                  borderRadius: 8,
                  padding: "12px 16px",
                  fontSize: 13,
                  color: "#ff9e9e",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}>
                  <span style={{ fontSize: 16 }}>⚠️</span>
                  {error}
                </div>
              )}

              <button
                onClick={handleLogin}
                disabled={loading}
                style={{
                  padding: "14px",
                  background: loading ? C.surface2 : "linear-gradient(135deg, #3A9D6E, #3A9D6E)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: loading ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  transition: "all 0.2s ease",
                  boxShadow: "0 4px 16px rgba(58,157,110,0.3)",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(58,157,110,0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 16px rgba(58,157,110,0.3)";
                  }
                }}>
                {loading ? (
                  <>
                    <div style={{
                      width: 16,
                      height: 16,
                      border: "2px solid rgba(255,255,255,0.3)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      animation: "spin .8s linear infinite",
                    }} />
                    Signing in...
                  </>
                ) : (
                  <>
                    Enter Project
                    <span style={{ fontSize: 18 }}>→</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <div style={{
        marginTop: 32,
        fontSize: 12,
        color: C.muted,
        textAlign: "center",
        position: "relative",
        zIndex: 1,
        letterSpacing: "0.3px",
      }}>
        Powered by NorCon Projects · APM-aligned project management
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}