import React, { useState, useEffect } from 'react';
import { Send, Upload, Loader2, Bot, User, Settings, BarChart } from 'lucide-react';


const API_CONFIG = {
  baseUrl: 'http://localhost:8000/api',
  endpoints: {
    chat: '/chat',
    analyze: '/analyze',
    upload: '/upload',
    predict: '/predict',
    data: '/data'
  },
  headers: {
    'Content-Type': 'application/json',

  }
};

const apiClient = {
  // GET запрос
  get: async (endpoint, params = {}) => {
    const url = new URL(`${API_CONFIG.baseUrl}${endpoint}`);
    Object.keys(params).forEach(key => url.searchParams.append(key, params[key]));
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: API_CONFIG.headers,
      });
      return await response.json();
    } catch (error) {
      console.error('GET Error:', error);
      return { error: error.message, demo: true };
    }
  },

  // POST запрос
  post: async (endpoint, data) => {
    try {
      const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: API_CONFIG.headers,
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      console.error('POST Error:', error);
      return { error: error.message, demo: true };
    }
  },

  // Загрузка файлов
  uploadFile: async (endpoint, file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(`${API_CONFIG.baseUrl}${endpoint}`, {
        method: 'POST',
        body: formData,
      });
      return await response.json();
    } catch (error) {
      console.error('Upload Error:', error);
      return { error: error.message, demo: true };
    }
  }
};

// ====== СТИЛИ ======
const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    background: 'rgba(26, 26, 46, 0.8)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '20px 40px'
  },
  headerContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'white',
    margin: 0
  },
  settingsBtn: {
    background: 'none',
    border: 'none',
    color: '#999',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '8px',
    transition: 'all 0.3s'
  },
  tabs: {
    background: 'rgba(26, 26, 46, 0.5)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '0 40px'
  },
  tabsContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '4px'
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    background: 'none',
    border: 'none',
    color: '#999',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    transition: 'all 0.3s',
    borderBottom: '2px solid transparent'
  },
  tabActive: {
    color: '#60a5fa',
    borderBottomColor: '#60a5fa'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px'
  },
  chatContainer: {
    maxWidth: '900px',
    margin: '0 auto'
  },
  chatBox: {
    background: 'rgba(30, 30, 46, 0.8)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    height: '600px',
    display: 'flex',
    flexDirection: 'column'
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  emptyChat: {
    textAlign: 'center',
    color: '#666',
    marginTop: '100px'
  },
  messageWrapper: {
    display: 'flex',
    gap: '8px',
    maxWidth: '80%'
  },
  messageWrapperUser: {
    marginLeft: 'auto',
    flexDirection: 'row-reverse'
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  avatarUser: {
    background: '#2563eb'
  },
  avatarBot: {
    background: '#374151'
  },
  message: {
    padding: '12px 16px',
    borderRadius: '12px',
    lineHeight: '1.5'
  },
  messageUser: {
    background: '#2563eb',
    color: 'white'
  },
  messageBot: {
    background: '#374151',
    color: '#e5e7eb'
  },
  loadingMessage: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: '#374151',
    padding: '12px 16px',
    borderRadius: '12px',
    color: '#d1d5db'
  },
  inputArea: {
    padding: '16px',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
  },
  inputContainer: {
    display: 'flex',
    gap: '8px'
  },
  input: {
    flex: 1,
    background: '#374151',
    border: 'none',
    borderRadius: '12px',
    padding: '12px 16px',
    color: 'white',
    fontSize: '15px',
    outline: 'none'
  },
  sendBtn: {
    background: '#2563eb',
    border: 'none',
    borderRadius: '12px',
    padding: '12px 24px',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  uploadContainer: {
    maxWidth: '700px',
    margin: '0 auto'
  },
  uploadBox: {
    background: 'rgba(30, 30, 46, 0.8)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '40px'
  },
  uploadTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '24px'
  },
  dropZone: {
    border: '2px dashed rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '60px',
    textAlign: 'center',
    transition: 'all 0.3s',
    cursor: 'pointer'
  },
  uploadIcon: {
    margin: '0 auto 16px'
  },
  uploadText: {
    color: '#999',
    marginBottom: '16px'
  },
  uploadBtn: {
    background: '#2563eb',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '12px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500'
  },
  fileName: {
    color: '#10b981',
    marginTop: '16px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    marginBottom: '32px'
  },
  statCard: {
    background: 'rgba(30, 30, 46, 0.8)',
    borderRadius: '16px',
    padding: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  statLabel: {
    color: '#999',
    fontSize: '14px',
    marginBottom: '8px'
  },
  statValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: 'white'
  },
  footer: {
    position: 'fixed',
    bottom: '16px',
    right: '16px'
  },
  apiStatus: {
    background: 'rgba(30, 30, 46, 0.9)',
    borderRadius: '8px',
    padding: '8px 16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    fontSize: '12px'
  }
};

// ====== ГЛАВНЫЙ КОМПОНЕНТ ======
const AIProjectTemplate = () => {
  const [activeTab, setActiveTab] = useState('chat');
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);

  // Отправка сообщения в чат
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { role: 'user', content: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    const response = await apiClient.post(API_CONFIG.endpoints.chat, {
      message: inputText,
      history: messages
    });

    setLoading(false);

    if (response.demo) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Демо режим: подключите ваш бэкенд. API: ' + API_CONFIG.baseUrl
      }]);
    } else {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: response.reply || response.message
      }]);
    }
  };

  // Загрузка файла
  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setLoading(true);

    const response = await apiClient.uploadFile(API_CONFIG.endpoints.upload, uploadedFile);
    
    setLoading(false);
    
    if (response.demo) {
      alert('Демо режим: файл загружен локально. Подключите бэкенд для обработки.');
    } else {
      alert('Файл успешно загружен: ' + (response.filename || uploadedFile.name));
    }
  };

  // Получение аналитики
  const fetchAnalytics = async () => {
    setLoading(true);
    const data = await apiClient.get(API_CONFIG.endpoints.data);
    setLoading(false);
    
    if (data.demo) {
      setAnalyticsData({
        total_requests: 42,
        success_rate: 95.5,
        avg_response_time: '1.2s'
      });
    } else {
      setAnalyticsData(data);
    }
  };

  useEffect(() => {
    if (activeTab === 'analytics') {
      fetchAnalytics();
    }
  }, [activeTab]);

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContainer}>
          <div style={styles.logo}>
            <Bot size={32} color="#60a5fa" />
            <h1 style={styles.title}>AI Project</h1>
          </div>
          <button 
            style={styles.settingsBtn}
            onMouseOver={(e) => e.target.style.color = 'white'}
            onMouseOut={(e) => e.target.style.color = '#999'}
          >
            <Settings size={24} />
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div style={styles.tabs}>
        <div style={styles.tabsContainer}>
          {[
            { id: 'chat', label: 'Чат с ИИ', icon: Bot },
            { id: 'upload', label: 'Загрузка данных', icon: Upload },
            { id: 'analytics', label: 'Аналитика', icon: BarChart }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...styles.tab,
                ...(activeTab === tab.id ? styles.tabActive : {})
              }}
              onMouseOver={(e) => {
                if (activeTab !== tab.id) e.target.style.color = 'white';
              }}
              onMouseOut={(e) => {
                if (activeTab !== tab.id) e.target.style.color = '#999';
              }}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main style={styles.main}>
        {/* CHAT TAB */}
        {activeTab === 'chat' && (
          <div style={styles.chatContainer}>
            <div style={styles.chatBox}>
              <div style={styles.messages}>
                {messages.length === 0 && (
                  <div style={styles.emptyChat}>
                    <Bot size={64} color="#666" style={{ margin: '0 auto 16px' }} />
                    <p style={{ fontSize: '18px' }}>Начните диалог с ИИ</p>
                  </div>
                )}
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    style={{
                      ...styles.messageWrapper,
                      ...(msg.role === 'user' ? styles.messageWrapperUser : {})
                    }}
                  >
                    <div style={{
                      ...styles.avatar,
                      ...(msg.role === 'user' ? styles.avatarUser : styles.avatarBot)
                    }}>
                      {msg.role === 'user' ? (
                        <User size={20} color="white" />
                      ) : (
                        <Bot size={20} color="white" />
                      )}
                    </div>
                    <div style={{
                      ...styles.message,
                      ...(msg.role === 'user' ? styles.messageUser : styles.messageBot)
                    }}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div style={styles.loadingMessage}>
                      <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                      <span>Думаю...</span>
                    </div>
                  </div>
                )}
              </div>

              <div style={styles.inputArea}>
                <div style={styles.inputContainer}>
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Введите сообщение..."
                    style={styles.input}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={loading || !inputText.trim()}
                    style={{
                      ...styles.sendBtn,
                      opacity: (loading || !inputText.trim()) ? 0.5 : 1,
                      cursor: (loading || !inputText.trim()) ? 'not-allowed' : 'pointer'
                    }}
                    onMouseOver={(e) => {
                      if (!loading && inputText.trim()) {
                        e.target.style.background = '#1d4ed8';
                      }
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#2563eb';
                    }}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* UPLOAD TAB */}
        {activeTab === 'upload' && (
          <div style={styles.uploadContainer}>
            <div style={styles.uploadBox}>
              <h2 style={styles.uploadTitle}>Загрузка данных</h2>
              
              <div style={styles.dropZone}>
                <Upload size={64} color="#666" style={styles.uploadIcon} />
                <p style={styles.uploadText}>
                  Перетащите файл или нажмите для выбора
                </p>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <button
                    style={styles.uploadBtn}
                    onClick={() => document.getElementById('file-upload').click()}
                    onMouseOver={(e) => e.target.style.background = '#1d4ed8'}
                    onMouseOut={(e) => e.target.style.background = '#2563eb'}
                  >
                    Выбрать файл
                  </button>
                </label>
                {file && (
                  <p style={styles.fileName}>
                    Загружен: {file.name}
                  </p>
                )}
              </div>

              {loading && (
                <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa' }}>
                  <Loader2 size={24} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} />
                  <span>Обработка файла...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div>
            <div style={styles.statsGrid}>
              {[
                { label: 'Всего запросов', value: analyticsData?.total_requests || '-' },
                { label: 'Успешность', value: analyticsData?.success_rate ? `${analyticsData.success_rate}%` : '-' },
                { label: 'Среднее время', value: analyticsData?.avg_response_time || '-' }
              ].map((stat, idx) => (
                <div key={idx} style={styles.statCard}>
                  <p style={styles.statLabel}>{stat.label}</p>
                  <p style={styles.statValue}>{stat.value}</p>
                </div>
              ))}
            </div>

            {loading && (
              <div style={{ textAlign: 'center', color: '#999' }}>
                <Loader2 size={32} style={{ margin: '0 auto 8px', animation: 'spin 1s linear infinite' }} />
                <p>Загрузка данных...</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer - API Status */}
      <div style={styles.footer}>
        <div style={styles.apiStatus}>
          <span style={{ color: '#999' }}>API: </span>
          <span style={{ color: '#60a5fa' }}>{API_CONFIG.baseUrl}</span>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AIProjectTemplate;