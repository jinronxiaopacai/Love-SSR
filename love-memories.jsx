import React, { useState, useEffect } from 'react';
import { Heart, Plus, Calendar, Image as ImageIcon, X, LogOut } from 'lucide-react';

export default function LoveMemories() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [memories, setMemories] = useState([]);
  const [showAddCard, setShowAddCard] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  // 新卡片表单数据
  const [newCard, setNewCard] = useState({
    title: '',
    date: '',
    description: '',
    image: '',
    type: 'anniversary' // anniversary 或 date
  });

  // 从存储加载数据
  useEffect(() => {
    loadMemories();
  }, [isLoggedIn]);

  const loadMemories = async () => {
    if (!isLoggedIn) return;
    try {
      const result = await window.storage.get('love-memories');
      if (result && result.value) {
        setMemories(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('首次使用，暂无记录');
    }
  };

  const saveMemories = async (updatedMemories) => {
    try {
      await window.storage.set('love-memories', JSON.stringify(updatedMemories));
      setMemories(updatedMemories);
    } catch (error) {
      console.error('保存失败:', error);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'wangbingjie' && password === 'xujiaying') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('账号或密码错误，请重试');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewCard({ ...newCard, image: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddMemory = () => {
    if (!newCard.title || !newCard.date) {
      alert('请填写标题和日期');
      return;
    }

    const memory = {
      id: Date.now(),
      ...newCard,
      createdAt: new Date().toISOString()
    };

    const updatedMemories = [memory, ...memories];
    saveMemories(updatedMemories);
    
    // 重置表单
    setNewCard({
      title: '',
      date: '',
      description: '',
      image: '',
      type: 'anniversary'
    });
    setShowAddCard(false);
  };

  const handleDeleteMemory = (id) => {
    if (window.confirm('确定要删除这条记录吗？')) {
      const updatedMemories = memories.filter(m => m.id !== id);
      saveMemories(updatedMemories);
    }
  };

  // 计算距离天数
  const getDaysUntil = (dateStr) => {
    const target = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{
        background: 'linear-gradient(135deg, #ffeef8 0%, #fff0f5 50%, #ffe8f0 100%)'
      }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Crimson Text', serif;
          }
          
          .floating-hearts {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
            z-index: 1;
          }
          
          .heart-float {
            position: absolute;
            opacity: 0.15;
            animation: float 15s infinite ease-in-out;
          }
          
          .heart-float:nth-child(1) { left: 10%; animation-delay: 0s; }
          .heart-float:nth-child(2) { left: 30%; animation-delay: 3s; }
          .heart-float:nth-child(3) { left: 50%; animation-delay: 6s; }
          .heart-float:nth-child(4) { left: 70%; animation-delay: 9s; }
          .heart-float:nth-child(5) { left: 90%; animation-delay: 12s; }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 0;
            }
            10%, 90% {
              opacity: 0.15;
            }
            50% {
              transform: translateY(-20vh) rotate(180deg);
            }
          }
          
          .login-card {
            animation: slideIn 0.6s ease-out;
          }
          
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .btn-primary {
            background: linear-gradient(135deg, #ff6b9d 0%, #ffa8c5 100%);
            transition: all 0.3s ease;
          }
          
          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(255, 107, 157, 0.3);
          }
          
          .memory-card {
            animation: cardAppear 0.5s ease-out;
            transition: all 0.3s ease;
          }
          
          .memory-card:hover {
            transform: translateY(-8px) rotate(0deg);
            box-shadow: 0 15px 40px rgba(255, 107, 157, 0.25);
          }
          
          @keyframes cardAppear {
            from {
              opacity: 0;
              transform: scale(0.9) translateY(20px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          .modal-backdrop {
            animation: fadeIn 0.3s ease;
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          .modal-content {
            animation: modalSlide 0.4s ease-out;
          }
          
          @keyframes modalSlide {
            from {
              opacity: 0;
              transform: translateY(-50px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}</style>

        <div className="floating-hearts">
          {[...Array(5)].map((_, i) => (
            <Heart key={i} className="heart-float" size={40} fill="#ffb3d9" color="#ffb3d9" />
          ))}
        </div>

        <div className="login-card bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md relative z-10">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full mb-4">
              <Heart size={48} className="text-pink-500" fill="#ec4899" />
            </div>
            <h1 className="text-4xl font-bold mb-2" style={{
              fontFamily: 'Playfair Display, serif',
              background: 'linear-gradient(135deg, #ff6b9d, #ffa8c5)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              我们的爱情日记
            </h1>
            <p className="text-gray-500 text-lg">记录每一个美好瞬间</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">账号</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-lg"
                placeholder="请输入账号"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2 text-lg">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-lg"
                placeholder="请输入密码"
              />
            </div>

            {loginError && (
              <div className="text-red-500 text-center text-sm bg-red-50 py-2 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full text-white font-bold py-4 rounded-xl text-lg shadow-lg"
            >
              进入我们的小世界
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" style={{
      background: 'linear-gradient(135deg, #ffeef8 0%, #fff5f8 50%, #ffe8f5 100%)'
    }}>
      <div className="floating-hearts">
        {[...Array(5)].map((_, i) => (
          <Heart key={i} className="heart-float" size={40} fill="#ffb3d9" color="#ffb3d9" />
        ))}
      </div>

      {/* 顶部导航 */}
      <div className="max-w-7xl mx-auto mb-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl">
              <Heart size={32} className="text-pink-500" fill="#ec4899" />
            </div>
            <div>
              <h1 className="text-3xl font-bold" style={{
                fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(135deg, #ff6b9d, #ffa8c5)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                我们的爱情时光
              </h1>
              <p className="text-gray-500">共有 {memories.length} 个珍贵回忆</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowAddCard(true)}
              className="btn-primary flex items-center space-x-2 px-6 py-3 rounded-xl text-white font-semibold shadow-lg"
            >
              <Plus size={20} />
              <span>添加回忆</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <LogOut size={20} />
              <span>退出</span>
            </button>
          </div>
        </div>
      </div>

      {/* 卡片展示区 */}
      <div className="max-w-7xl mx-auto relative z-10">
        {memories.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={80} className="mx-auto text-pink-300 mb-4" />
            <p className="text-2xl text-gray-400" style={{ fontFamily: 'Playfair Display, serif' }}>
              还没有记录，点击上方按钮开始记录你们的美好时光吧！
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memories.map((memory, index) => {
              const daysUntil = getDaysUntil(memory.date);
              return (
                <div
                  key={memory.id}
                  className="memory-card bg-white rounded-2xl shadow-xl overflow-hidden"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    transform: `rotate(${(index % 3 - 1) * 0.5}deg)`
                  }}
                >
                  {memory.image && (
                    <div className="h-56 overflow-hidden">
                      <img
                        src={memory.image}
                        alt={memory.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {memory.type === 'anniversary' ? (
                            <Calendar className="text-pink-500" size={20} />
                          ) : (
                            <Heart className="text-pink-500" size={20} fill="#ec4899" />
                          )}
                          <span className="text-xs font-semibold text-pink-500 uppercase">
                            {memory.type === 'anniversary' ? '纪念日' : '约会记录'}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                          {memory.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => handleDeleteMemory(memory.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-gray-600 font-semibold mb-1">
                        📅 {new Date(memory.date).toLocaleDateString('zh-CN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      {memory.type === 'anniversary' && (
                        <p className="text-sm text-pink-600 font-semibold">
                          {daysUntil > 0 ? `还有 ${daysUntil} 天` : daysUntil === 0 ? '就是今天！' : `已过去 ${Math.abs(daysUntil)} 天`}
                        </p>
                      )}
                    </div>
                    
                    {memory.description && (
                      <p className="text-gray-600 leading-relaxed">
                        {memory.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 添加卡片弹窗 */}
      {showAddCard && (
        <div className="modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="modal-content bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  添加新的回忆
                </h2>
                <button
                  onClick={() => setShowAddCard(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X size={28} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-lg">类型</label>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setNewCard({ ...newCard, type: 'anniversary' })}
                      className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                        newCard.type === 'anniversary'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Calendar className="inline mr-2" size={20} />
                      纪念日
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewCard({ ...newCard, type: 'date' })}
                      className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                        newCard.type === 'date'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className="inline mr-2" size={20} />
                      约会记录
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-lg">标题 *</label>
                  <input
                    type="text"
                    value={newCard.title}
                    onChange={(e) => setNewCard({ ...newCard, title: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-lg"
                    placeholder="例如：我们的第一次约会"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-lg">日期 *</label>
                  <input
                    type="date"
                    value={newCard.date}
                    onChange={(e) => setNewCard({ ...newCard, date: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-lg"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-lg">照片</label>
                  <div className="border-2 border-dashed border-pink-200 rounded-xl p-6 text-center hover:border-pink-400 transition-colors">
                    {newCard.image ? (
                      <div className="relative">
                        <img
                          src={newCard.image}
                          alt="预览"
                          className="max-h-64 mx-auto rounded-lg"
                        />
                        <button
                          onClick={() => setNewCard({ ...newCard, image: '' })}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <ImageIcon className="mx-auto text-pink-300 mb-2" size={48} />
                        <p className="text-gray-600 mb-2">点击上传照片</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-lg">文字记录</label>
                  <textarea
                    value={newCard.description}
                    onChange={(e) => setNewCard({ ...newCard, description: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none transition-colors text-lg resize-none"
                    rows="5"
                    placeholder="写下你想说的话..."
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    onClick={() => setShowAddCard(false)}
                    className="flex-1 py-4 px-6 bg-gray-100 hover:bg-gray-200 rounded-xl font-semibold transition-colors text-lg"
                  >
                    取消
                  </button>
                  <button
                    onClick={handleAddMemory}
                    className="btn-primary flex-1 py-4 px-6 text-white rounded-xl font-semibold shadow-lg text-lg"
                  >
                    保存回忆
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
