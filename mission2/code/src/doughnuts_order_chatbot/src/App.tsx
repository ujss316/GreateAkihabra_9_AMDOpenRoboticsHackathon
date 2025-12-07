import React, { useState, useEffect } from 'react'
import './App.css'
import Logo from './components/Logo'
import RobotIcon from './components/RobotIcon'
import CompleteIcon from './components/CompleteIcon'
import chocolateImage from './img/Chocolate.png'
import strawberryImage from './img/strawberry.png'

type DonutType = 'chocolate' | 'strawberry'

interface Donut {
  id: DonutType
  name: string
  image: string
}

type AppState = 'menu' | 'loading' | 'complete'

interface DonutWithEnglish extends Donut {
  nameEn: string
}

const DONUTS: DonutWithEnglish[] = [
  { id: 'chocolate', name: 'チョコレートドーナッツ', nameEn: 'Chocolate Donut', image: chocolateImage },
  { id: 'strawberry', name: 'ストロベリードーナッツ', nameEn: 'Strawberry Donut', image: strawberryImage },
]

function App() {
  const [state, setState] = useState<AppState>('menu')
  const [selectedDonut, setSelectedDonut] = useState<DonutType | null>(null)

  const handleSelectDonut = (donutId: DonutType) => {
    setSelectedDonut(donutId)
  }

  const handleOrder = async () => {
    if (!selectedDonut) return
    
    const donutName = selectedDonut === 'chocolate' ? 'チョコレートドーナッツ' : 'ストロベリードーナッツ'
    
    console.log('========================================')
    console.log('ボタンが押されました:', donutName)
    console.log('送信するflavor:', selectedDonut)
    console.log('========================================')
    
    try {
      const response = await fetch('https://unsupervised-pyrochemically-graig.ngrok-free.dev/orders', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          flavor: selectedDonut
        })
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      
      // ターミナルに出力
      console.log('========================================')
      console.log('✅ APIリクエスト成功')
      console.log('ボタン:', donutName)
      console.log('リクエストID:', data.id || data.request_id || data.order_id || 'ID not found in response')
      console.log('レスポンス:', JSON.stringify(data, null, 2))
      console.log('========================================')
      
      setState('loading')
    } catch (error: any) {
      console.error('========================================')
      console.error('❌ APIエラーが発生しました')
      console.error('ボタン:', donutName)
      console.error('エラー内容:', error.message || error)
      
      if (error.message?.includes('CORS') || error.message?.includes('Failed to fetch')) {
        console.error('⚠️ CORSエラー: APIサーバー側でCORSヘッダーの設定が必要です')
        console.error('APIサーバー側で以下のヘッダーを設定してください:')
        console.error('  - Access-Control-Allow-Origin: *')
        console.error('  - Access-Control-Allow-Methods: POST, OPTIONS')
        console.error('  - Access-Control-Allow-Headers: Content-Type, accept')
      }
      console.error('========================================')
      
      // エラーが発生してもロード画面に進む（デモ用）
      setState('loading')
    }
  }

  useEffect(() => {
    if (state === 'loading') {
      const timer = setTimeout(() => {
        setState('complete')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [state])

  const handleReset = () => {
    setState('menu')
    setSelectedDonut(null)
  }

  const selectedDonutData = selectedDonut
    ? DONUTS.find((d) => d.id === selectedDonut)
    : null

  return (
    <div className="app">
      {/* ヘッダー */}
      <header className="header">
        <div className="header-content">
          <Logo />
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="main-content">
        {state === 'menu' && (
          <div className="menu-section">
            <div className="menu-description">
              <p className="description-text">
                Great Akihabara Donuts creates the world's craziest donuts.
                <br />
                Our cutting-edge robot arm packs the finest donuts for you.
                <span className="description-text-ja">
                  <br />
                  「Great Akihabara Donuts」は、世界一クレイジーなドーナツを生み出します。
                  <br />
                  最先端のロボットアームが、最高のドーナツを詰め込みます。
                </span>
              </p>
            </div>
            <h2 className="menu-title">
              Select Menu
              <span className="menu-title-ja">メニューを選んでください</span>
            </h2>
            <div className="menu-grid">
              {DONUTS.map((donut) => (
                <div
                  key={donut.id}
                  className={`menu-item ${
                    selectedDonut === donut.id ? 'selected' : ''
                  }`}
                  onClick={() => handleSelectDonut(donut.id)}
                >
                  <div className="menu-item-image-wrapper">
                    <img
                      src={donut.image}
                      alt={donut.name}
                      className="menu-item-image"
                    />
                    {selectedDonut === donut.id && (
                      <div className="selected-overlay"></div>
                    )}
                  </div>
                  <div className="menu-item-info">
                    <h3 className="menu-item-name">
                      {donut.nameEn}
                      <span className="menu-item-name-ja">{donut.name}</span>
                    </h3>
                  </div>
                  {selectedDonut === donut.id && (
                    <div className="selected-badge">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {state === 'loading' && (
          <div className="loading-screen">
            <RobotIcon />
            <h2 className="loading-text">
              Robot is packing
              <span className="loading-text-ja">ロボットが詰め込んでいます</span>
            </h2>
            <div className="loading-spinner"></div>
          </div>
        )}

        {state === 'complete' && (
          <div className="complete-screen">
            <CompleteIcon />
            <h2 className="complete-text">
              Complete!
              <span className="complete-text-ja">完了！</span>
            </h2>
            <p className="complete-message">
              Enjoy your donuts!
              <span className="complete-message-ja">おいしく食べてね</span>
            </p>
            <button className="reset-btn" onClick={handleReset}>
              Order Again
              <span className="reset-btn-ja">もう一度注文する</span>
            </button>
          </div>
        )}
      </main>

      {/* フッター */}
      {state === 'menu' && (
        <footer className="footer">
          <div className="footer-content">
            {selectedDonutData ? (
              <>
                <div className="order-info">
                  <div className="order-donut">
                    <img
                      src={selectedDonutData.image}
                      alt={selectedDonutData.name}
                      className="order-donut-image"
                    />
                    <div className="order-details">
                      <p className="order-name">
                        {selectedDonutData.nameEn}
                        <span className="order-name-ja">{selectedDonutData.name}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <button className="checkout-btn" onClick={handleOrder}>
                  Proceed to Checkout
                  <span className="checkout-btn-ja">レジに進む</span>
                </button>
              </>
            ) : (
              <p className="no-selection">
                Please select a menu
                <span className="no-selection-ja">メニューを選択してください</span>
              </p>
            )}
          </div>
        </footer>
      )}
    </div>
  )
}

export default App
